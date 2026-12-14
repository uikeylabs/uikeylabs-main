import crypto from "crypto";
import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { encryptMetadata, hashIp } from "@/lib/security";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { sendTelegramAlert } from "@/lib/telegram";
import { PRICING_CONFIG, resolveTier } from "@/lib/pricing-config";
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

  let rawBody: Record<string, unknown>;
  try {
    rawBody = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
  }

  const normalizedEmail =
    (typeof rawBody.contactEmail === "string" && rawBody.contactEmail.trim()) ||
    (typeof rawBody.email === "string" && rawBody.email.trim()) ||
    "";
  const rawPhone =
    (typeof rawBody.contactPhone === "string" && rawBody.contactPhone.trim()) ||
    (typeof rawBody.phone === "string" && rawBody.phone.trim()) ||
    "";
  const rawClientName =
    (typeof rawBody.clientName === "string" && rawBody.clientName.trim()) ||
    (typeof rawBody.fullName === "string" && rawBody.fullName.trim()) ||
    (typeof rawBody.name === "string" && rawBody.name.trim()) ||
    (normalizedEmail ? normalizedEmail.split("@")[0] : "") ||
    "Client";
  const rawUtr =
    (typeof rawBody.utrReference === "string" && rawBody.utrReference.trim()) ||
    (typeof rawBody.utr === "string" && rawBody.utr.trim()) ||
    "";
  const rawNotes =
    (typeof rawBody.notes === "string" && rawBody.notes.trim()) ||
    (typeof rawBody.projectNote === "string" && rawBody.projectNote.trim()) ||
    "";

  const parsed = bookingSchema.safeParse({
    ...rawBody,
    clientName: rawClientName,
    businessName:
      (typeof rawBody.businessName === "string" && rawBody.businessName.trim()) || "Individual",
    contactPhone: rawPhone,
    contactEmail: normalizedEmail,
    utrReference: rawUtr,
    notes: rawNotes,
  });
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Validation failed" },
      { status: 400 }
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

  const ipHash = hashIp(ip);
  const orderCode = `UL-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  const totalInr = TIER_TOTALS[data.packageTier] ?? data.amountInr;
  const rawTier =
    typeof rawBody.tier === "string" && rawBody.tier.trim()
      ? rawBody.tier.trim()
      : data.packageTier;
  const resolvedTierId = resolveTier(rawTier);
  const PACKAGE_NAME_CANDIDATES: Record<string, string[]> = {
    starter: ["Starter", "starter", "Starter Website Package"],
    growth: ["Growth", "growth", "Growth Website Package"],
    pro: ["Pro + Local SEO", "Pro", "Scale", "pro", "Pro + Local SEO Website Package"],
    kit: ["Digital Starter Kit", "kit", "Starter"],
    custom: ["Custom", "custom", "Growth"],
  };
  const packageNameCandidates =
    PACKAGE_NAME_CANDIDATES[data.packageTier] ||
    PACKAGE_NAME_CANDIDATES[resolvedTierId] || ["Growth", "growth"];
  let candidateIdx = 0;
  const packageName = packageNameCandidates[0];
  const encryptedNotes = encryptMetadata({
    notes: data.notes || "",
    contactEmail: data.contactEmail || null,
    utr: data.utrReference,
  });

  const supabase = getSupabaseAdmin();
  if (supabase) {
    // Prevent multi-ID / repeat spam: max 2 pending orders per 24h per email, phone, or IP
    const sinceIso = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const { data: recentEmailOrders } = await supabase
      .from("labs_project_orders")
      .select("id")
      .eq("contact_email", data.contactEmail)
      .in("status", ["pending_advance", "pending", "pending_verification"])
      .gte("created_at", sinceIso);
    const { data: recentPhoneOrders } = await supabase
      .from("labs_project_orders")
      .select("id")
      .eq("contact_phone", data.contactPhone)
      .in("status", ["pending_advance", "pending", "pending_verification"])
      .gte("created_at", sinceIso);
    const { data: recentIpOrders } = await supabase
      .from("labs_project_orders")
      .select("id")
      .eq("source_ip_hash", ipHash)
      .in("status", ["pending_advance", "pending", "pending_verification"])
      .gte("created_at", sinceIso);

    if (
      (recentEmailOrders?.length || 0) >= 2 ||
      (recentPhoneOrders?.length || 0) >= 2 ||
      (recentIpOrders?.length || 0) >= 2
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many pending orders from this email, phone, or network within 24 hours. Please verify your existing order first.",
        },
        { status: 429 }
      );
    }

    // Reject duplicate UTR submissions before creating a new order
    for (const col of ["utr_reference", "utr_number"] as const) {
      const { data: dupRow, error: dupErr } = await supabase
        .from("labs_payments")
        .select("id")
        .eq(col, data.utrReference)
        .limit(1)
        .maybeSingle();
      if (!dupErr && dupRow) {
        return NextResponse.json(
          { ok: false, error: "This UTR reference has already been submitted." },
          { status: 409 }
        );
      }
    }

    const insertPayload: Record<string, unknown> = {
      order_code: orderCode,
      client_name: data.clientName || "Client",
      client_email: data.contactEmail || "client@uikeylabs.com",
      client_phone: data.contactPhone || "Not Provided",
      business_name: data.businessName || "Individual",
      contact_phone: data.contactPhone || "Not Provided",
      contact_email: data.contactEmail || "client@uikeylabs.com",
      package_name: packageName,
      package_tier: data.packageTier,
      tier: rawTier,
      currency: "INR",
      amount: Number(data.amountInr) || 4999,
      total_amount: Number(totalInr) || 9999,
      advance_amount: Number(data.amountInr) || 4999,
      total_amount_inr: Number(totalInr) || 9999,
      advance_amount_inr: Number(data.amountInr) || 4999,
      total_amount_usd: PRICING_CONFIG[resolvedTierId]?.totalUsd || 0,
      advance_amount_usd: PRICING_CONFIG[resolvedTierId]?.advanceUsd || 0,
      total_inr: totalInr,
      advance_inr: data.amountInr,
      utr: data.utrReference || "",
      utr_number: data.utrReference || "",
      payment_reference: data.utrReference || "",
      payment_method: "UPI_DIRECT",
      gateway: "UPI_DIRECT",
      status: "pending_advance",
      payment_status: "pending",
      notes: data.notes || "",
      project_note: data.notes || "",
      source_ip_hash: ipHash,
      encrypted_notes: encryptedNotes,
    };

    let orderRow: { id: string } | null = null;
    let orderErr: { code?: string; message?: string } | null = null;

    for (let attempt = 0; attempt < 25; attempt++) {
      const res = await supabase
        .from("labs_project_orders")
        .insert(insertPayload)
        .select("id")
        .single();
      orderRow = res.data;
      orderErr = res.error;
      if (!orderErr) break;

      const missingMatch =
        orderErr.message?.match(/Could not find the '([^']+)' column/i) ||
        orderErr.message?.match(/column "([^"]+)" of relation/i);
      if (missingMatch?.[1] && missingMatch[1] in insertPayload) {
        delete insertPayload[missingMatch[1]];
        continue;
      }

      if (
        orderErr.message?.includes("labs_project_orders_package_name_check") &&
        candidateIdx + 1 < packageNameCandidates.length
      ) {
        candidateIdx += 1;
        insertPayload.package_name = packageNameCandidates[candidateIdx];
        continue;
      }
      break;
    }

    if (orderErr || !orderRow) {
      console.error("[api/booking] Supabase labs_project_orders insert error:", orderErr);
      const isMissingSchema =
        orderErr?.code === "42P01" ||
        orderErr?.code === "42703" ||
        /schema cache|does not exist/i.test(orderErr?.message || "");
      return NextResponse.json(
        {
          ok: false,
          error: isMissingSchema
            ? "Booking table or column is missing in Supabase. Please run the labs_project_orders & labs_payments SQL migration."
            : orderErr?.message || "Could not create project booking.",
        },
        { status: 500 }
      );
    }

    const paymentPayload: Record<string, unknown> = {
      order_id: orderRow.id,
      order_code: orderCode,
      package_selected:
        (typeof rawBody.packageName === "string" && rawBody.packageName.trim()) ||
        PRICING_CONFIG[resolvedTierId]?.name ||
        data.packageTier ||
        "Growth Website Package",
      business_name: data.businessName || "Individual",
      payer_name: data.clientName || "Client",
      payer_email: data.contactEmail || "client@uikeylabs.com",
      payer_phone: data.contactPhone || "Not Provided",
      utr_reference: data.utrReference || "",
      utr_number: data.utrReference || "",
      reference_id: data.utrReference || "",
      transaction_id: data.utrReference || "",
      amount: Number(data.amountInr) || 4999,
      amount_inr: Number(data.amountInr) || 4999,
      amount_usd: PRICING_CONFIG[resolvedTierId]?.advanceUsd || 0,
      currency: "INR",
      milestone: data.milestone,
      payment_method: "UPI_DIRECT",
      gateway: "UPI_DIRECT",
      status: "pending",
      verification_status: "pending",
      encrypted_metadata: encryptedNotes,
    };

    let payErr: { code?: string; message?: string } | null = null;
    for (let attempt = 0; attempt < 25; attempt++) {
      const res = await supabase.from("labs_payments").insert(paymentPayload);
      payErr = res.error;
      if (!payErr) break;

      const missingMatch =
        payErr.message?.match(/Could not find the '([^']+)' column/i) ||
        payErr.message?.match(/column "([^"]+)" of relation/i);
      if (missingMatch?.[1] && missingMatch[1] in paymentPayload) {
        delete paymentPayload[missingMatch[1]];
        continue;
      }
      break;
    }

    if (payErr) {
      console.error("[api/booking] Supabase labs_payments insert error:", payErr);
      const isMissingSchema =
        payErr.code === "42P01" ||
        payErr.code === "42703" ||
        /schema cache|does not exist/i.test(payErr.message || "");
      return NextResponse.json(
        {
          ok: false,
          error: isMissingSchema
            ? "Payments table or column is missing in Supabase. Please run the labs_payments SQL migration."
            : `Order created, but payment reference logging failed: ${payErr.message}`,
        },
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
