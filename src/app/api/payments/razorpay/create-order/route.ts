import { NextResponse } from "next/server";
import { createOrderRecord, generateOrderCode } from "@/lib/orders";
import { checkoutCustomerSchema } from "@/lib/payment-validators";
import { getPayableAmount } from "@/lib/pricing-config";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { createRazorpayOrder, getRazorpayConfig } from "@/lib/razorpay";

export async function POST(req: Request) {
  const ip = getClientIp(req.headers);
  const limit = checkRateLimit(ip, "api:payments:rzp-create", 10, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many payment attempts. Please wait 60 seconds and try again." },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = checkoutCustomerSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Please check your details." },
      { status: 400 }
    );
  }

  const { keyId, configured } = getRazorpayConfig();
  if (!configured) {
    return NextResponse.json(
      {
        ok: false,
        code: "GATEWAY_NOT_CONFIGURED",
        error: "Razorpay is not configured yet on this environment. Please add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.",
      },
      { status: 503 }
    );
  }

  const data = parsed.data;
  const pricing = getPayableAmount(data.tier, "INR");
  const orderCode = generateOrderCode();

  try {
    const rzpOrder = await createRazorpayOrder({
      amountPaise: pricing.amountSubunits,
      receipt: orderCode,
      notes: {
        order_code: orderCode,
        tier: data.tier,
        business_name: data.businessName,
        customer_email: data.email,
      },
    });

    await createOrderRecord({
      orderCode,
      tier: data.tier,
      currency: "INR",
      amount: pricing.amount,
      gateway: "razorpay",
      gatewayOrderId: rzpOrder.id,
      customerName: data.name,
      customerEmail: data.email,
      customerPhone: data.phone,
      businessName: data.businessName,
      serviceDescription: pricing.description,
      note: data.note,
    });

    return NextResponse.json({
      ok: true,
      keyId,
      orderId: rzpOrder.id,
      orderCode,
      amountPaise: rzpOrder.amount,
      amountInr: pricing.amount,
      currency: "INR",
      description: pricing.description,
    });
  } catch (err) {
    console.error("[razorpay/create-order] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to initiate Razorpay payment. Please try again." },
      { status: 502 }
    );
  }
}
