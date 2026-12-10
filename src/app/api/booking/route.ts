import crypto from "crypto";
import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { encryptMetadata } from "@/lib/security";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { sendTelegramAlert } from "@/lib/telegram";
import { bookingSchema } from "@/lib/validators";

const TIER_TOTALS: Record<string, number> = {
  kit: 1999,
  starter: 4999,
  growth: 9999,
  pro: 14999,
  custom: 19999,
};

export async function POST(req: Request) {
  const ip = getClientIp(req.headers);
  const limit = checkRateLimit(ip, "api:booking", 5, 60_000);

  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many booking attempts. Please wait 60 seconds." },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Validation failed" },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const orderCode = `UL-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  const totalInr = TIER_TOTALS[data.packageTier] ?? data.amountInr;
  const encryptedNotes = encryptMetadata({
    notes: data.notes || "",
    contactEmail: data.contactEmail || null,
    utr: data.utrReference,
  });

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data: orderRow, error: orderErr } = await supabase
      .from("labs_project_orders")
      .insert({
        order_code: orderCode,
        business_name: data.businessName,
        contact_phone: data.contactPhone,
        contact_email: data.contactEmail || null,
        package_tier: data.packageTier,
        total_inr: totalInr,
        advance_inr: data.amountInr,
        status: "pending_advance",
        encrypted_notes: encryptedNotes,
      })
      .select("id")
      .single();

    if (orderErr || !orderRow) {
      return NextResponse.json(
        { ok: false, error: "Could not create project booking." },
        { status: 500 }
      );
    }

    const { error: payErr } = await supabase.from("labs_payments").insert({
      order_id: orderRow.id,
      amount_inr: data.amountInr,
      milestone: data.milestone,
      utr_reference: data.utrReference,
      encrypted_metadata: encryptedNotes,
      verification_status: "pending",
    });

    if (payErr) {
      return NextResponse.json(
        { ok: false, error: "Order created, but payment reference logging failed." },
        { status: 500 }
      );
    }
  }

  await sendTelegramAlert(
    [
      `<b>New Payment / UTR Submitted — UIKEY LABS</b>`,
      `• <b>Order:</b> ${orderCode}`,
      `• <b>Business:</b> ${data.businessName}`,
      `• <b>Phone:</b> ${data.contactPhone}`,
      `• <b>Tier:</b> ${data.packageTier} (${data.milestone})`,
      `• <b>Amount:</b> ₹${data.amountInr}`,
      `• <b>UTR:</b> <code>${data.utrReference}</code>`,
      ``,
      `• Verify in Admin: https://uikeylabs.com/admin`,
      `• Checkout Link: https://uikeylabs.com/payment`,
    ].join("\n")
  );

  return NextResponse.json(
    {
      ok: true,
      orderCode,
      message: "Booking & UTR reference submitted for verification.",
      persisted: Boolean(supabase),
    },
    { status: 201 }
  );
}
