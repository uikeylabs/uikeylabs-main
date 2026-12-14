import { NextResponse } from "next/server";
import { markOrderStatus } from "@/lib/orders";
import { paypalCaptureSchema } from "@/lib/payment-validators";
import { capturePayPalOrder } from "@/lib/paypal";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const ip = getClientIp(req.headers);
  const limit = checkRateLimit(ip, "api:payments:paypal-capture", 15, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many capture requests. Please wait a moment." },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid capture payload." }, { status: 400 });
  }

  const parsed = paypalCaptureSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Missing or invalid PayPal order ID." },
      { status: 400 }
    );
  }

  const { paypalOrderId } = parsed.data;

  try {
    const capture = await capturePayPalOrder(paypalOrderId);
    if (capture.status !== "COMPLETED") {
      await markOrderStatus({
        gatewayOrderId: paypalOrderId,
        status: "failed",
        gatewayPaymentId: capture.captureId || undefined,
      });
      return NextResponse.json(
        { ok: false, error: `PayPal payment not completed (status: ${capture.status}).` },
        { status: 400 }
      );
    }

    const { order } = await markOrderStatus({
      gatewayOrderId: paypalOrderId,
      status: "paid",
      gatewayPaymentId: capture.captureId || paypalOrderId,
    });

    if (!order) {
      return NextResponse.json(
        { ok: false, error: "Order record not found after PayPal capture." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      orderCode: order.order_code,
      paymentId: capture.captureId || paypalOrderId,
      redirectUrl: `/payment/success?order=${encodeURIComponent(order.order_code)}`,
    });
  } catch (err) {
    console.error("[paypal/capture-order] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to capture PayPal payment. Please retry." },
      { status: 502 }
    );
  }
}
