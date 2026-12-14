import crypto from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { sanitizeString } from "@/lib/security";

const testCheckoutSchema = z.object({
  gateway: z.enum(["razorpay_test", "paypal_sandbox"]),
  tierKey: z.enum(["sub-starter", "sub-pro", "sub-business", "kit", "starter", "growth", "pro"]),
  currency: z.enum(["INR", "USD"]),
  businessName: z
    .string()
    .transform((v) => sanitizeString(v, 120))
    .refine((v) => v.length >= 2, "Business name is required"),
  contactEmail: z.string().trim().email("Valid email required").max(120),
});

const AMOUNTS: Record<string, { INR: number; USD: number }> = {
  "sub-starter": { INR: 199, USD: 3 },
  "sub-pro": { INR: 499, USD: 7 },
  "sub-business": { INR: 999, USD: 12 },
  kit: { INR: 1999, USD: 49 },
  starter: { INR: 2499, USD: 75 },
  growth: { INR: 4999, USD: 150 },
  pro: { INR: 7499, USD: 250 },
};

export async function POST(req: Request) {
  const ip = getClientIp(req.headers);
  const limit = checkRateLimit(ip, "api:checkout-test", 5, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Rate limit exceeded. Please wait 60 seconds." },
      { status: 429 }
    );
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = testCheckoutSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid checkout payload" },
      { status: 400 }
    );
  }

  const { gateway, tierKey, currency, businessName, contactEmail } = parsed.data;
  const amount = AMOUNTS[tierKey]?.[currency] ?? 4999;
  const token = crypto.randomBytes(5).toString("hex").toUpperCase();
  const sessionId =
    gateway === "razorpay_test" ? `order_rzp_test_${token}` : `PAYID_SANDBOX_${token}`;

  return NextResponse.json({
    ok: true,
    mode: "TEST_SANDBOX",
    gateway,
    sessionId,
    amount,
    currency,
    businessName,
    contactEmail,
    message: `Test-mode ${
      gateway === "razorpay_test" ? "Razorpay" : "PayPal Sandbox"
    } session created (${currency} ${amount}). Live gateway keys can be connected in .env.`,
  });
}
