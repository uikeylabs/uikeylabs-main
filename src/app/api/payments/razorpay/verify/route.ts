import { NextResponse } from "next/server";
import { markOrderStatus } from "@/lib/orders";
import { razorpayVerifySchema } from "@/lib/payment-validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { verifyRazorpayPaymentSignature } from "@/lib/razorpay";

export async function POST(req: Request) {
  const ip = getClientIp(req.headers);
  const limit = checkRateLimit(ip, "api:payments:rzp-verify", 15, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many verification requests. Please wait a moment." },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid verification payload." }, { status: 400 });
  }

  const parsed = razorpayVerifySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Missing or invalid Razorpay payment signature fields." },
      { status: 400 }
    );
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = parsed.data;
  const isValid = verifyRazorpayPaymentSignature(
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature
  );

  if (!isValid) {
    console.warn("[razorpay/verify] Invalid HMAC signature for order:", razorpay_order_id);
    await markOrderStatus({
      gatewayOrderId: razorpay_order_id,
      status: "failed",
      gatewayPaymentId: razorpay_payment_id,
    });
    return NextResponse.json(
      { ok: false, error: "Payment signature verification failed." },
      { status: 400 }
    );
  }

  const { order } = await markOrderStatus({
    gatewayOrderId: razorpay_order_id,
    status: "paid",
    gatewayPaymentId: razorpay_payment_id,
  });

  if (!order) {
    return NextResponse.json(
      { ok: false, error: "Order record not found for verification." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    ok: true,
    orderCode: order.order_code,
    paymentId: razorpay_payment_id,
    redirectUrl: `/payment/success?order=${encodeURIComponent(order.order_code)}`,
  });
}
