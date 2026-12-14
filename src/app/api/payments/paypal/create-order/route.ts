import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createOrderRecord, generateOrderCode } from "@/lib/orders";
import { checkoutCustomerSchema } from "@/lib/payment-validators";
import { createPayPalOrder, getPayPalConfig } from "@/lib/paypal";
import { getPayableAmount } from "@/lib/pricing-config";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { verifySessionToken } from "@/lib/security";
import { verifyTurnstileToken } from "@/lib/security/turnstile";

export async function POST(req: Request) {
  const ip = getClientIp(req.headers);
  const limit = checkRateLimit(ip, "api:payments:paypal-create", 10, 60_000);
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

  const { configured } = getPayPalConfig();
  if (!configured) {
    return NextResponse.json(
      {
        ok: false,
        code: "GATEWAY_NOT_CONFIGURED",
        error:
          "Online PayPal checkout is currently undergoing final activation. Please email support@uikeylabs.com for an instant international payment link.",
      },
      { status: 503 }
    );
  }

  const data = parsed.data;
  if (typeof data.formStartedAt === "number" && Date.now() - data.formStartedAt < 2000) {
    return NextResponse.json(
      { ok: false, error: "Submission was too fast. Please wait a moment and try again." },
      { status: 400 }
    );
  }

  const turnstileCheck = await verifyTurnstileToken(data.turnstileToken, ip);
  if (!turnstileCheck.ok) {
    return NextResponse.json(
      { ok: false, error: turnstileCheck.error || "Human verification failed." },
      { status: 400 }
    );
  }

  const pricing = getPayableAmount(data.tier, "USD");
  const orderCode = generateOrderCode();

  const cookieStore = await cookies();
  const session = verifySessionToken(cookieStore.get("uikey_session")?.value);
  const userId =
    session?.sub &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(session.sub)
      ? session.sub
      : null;

  try {
    const ppOrder = await createPayPalOrder({
      amountUsd: pricing.amount,
      orderCode,
      description: pricing.description,
      customerEmail: data.email,
    });

    await createOrderRecord({
      orderCode,
      userId,
      tier: data.tier,
      currency: "USD",
      amount: pricing.amount,
      gateway: "paypal",
      gatewayOrderId: ppOrder.id,
      customerName: data.name,
      customerEmail: data.email,
      customerPhone: data.phone,
      businessName: data.businessName,
      serviceDescription: pricing.description,
      note: data.note,
    });

    return NextResponse.json({
      ok: true,
      paypalOrderId: ppOrder.id,
      orderCode,
      amountUsd: pricing.amount,
      currency: "USD",
      description: pricing.description,
    });
  } catch (err) {
    console.error("[paypal/create-order] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to initiate PayPal checkout. Please try again." },
      { status: 502 }
    );
  }
}
