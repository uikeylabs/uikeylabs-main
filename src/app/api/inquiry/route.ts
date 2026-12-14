import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { encryptMetadata, hashIp } from "@/lib/security";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { sendTelegramAlert } from "@/lib/telegram";
import { inquirySchema } from "@/lib/validators";

export async function POST(req: Request) {
  const ip = getClientIp(req.headers);
  const limit = checkRateLimit(ip, "api:inquiry", 5, 60_000);

  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait 60 seconds and try again." },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Validation failed",
      },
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

  const encryptedMeta = encryptMetadata({
    email: data.email || null,
    phone: data.phone,
    city: data.city || null,
    submittedAt: new Date().toISOString(),
  });

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error } = await supabase.from("labs_inquiries").insert({
      full_name: data.fullName,
      email: data.email || null,
      phone: data.phone,
      business_name: data.businessName || null,
      city: data.city || null,
      industry: data.industry || null,
      package_interest: data.packageInterest,
      message: data.message || null,
      encrypted_metadata: encryptedMeta,
      source_ip_hash: hashIp(ip),
      status: "new",
    });

    if (error) {
      return NextResponse.json(
        { ok: false, error: "Unable to record inquiry right now." },
        { status: 500 }
      );
    }
  }

  // Instant Telegram alert (when TELEGRAM_BOT_TOKEN & TELEGRAM_CHAT_ID are configured)
  const cleanDigits = data.phone.replace(/\D/g, "");
  const waPhone = cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;
  await sendTelegramAlert(
    [
      `<b>New Lead Inquiry — UIKEY LABS</b>`,
      `• <b>Name:</b> ${data.fullName}`,
      `• <b>Phone:</b> ${data.phone}`,
      `• <b>Email:</b> ${data.email || "—"}`,
      `• <b>Package:</b> ${data.packageInterest}`,
      `• <b>Message:</b> ${data.message || "—"}`,
      ``,
      `• WhatsApp Client: https://wa.me/${waPhone}`,
      `• Admin Inbox: https://uikeylabs.com/admin`,
    ].join("\n")
  );

  // Optional instant email alert via Resend API (when RESEND_API_KEY is configured)
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const toEmail = process.env.NOTIFY_EMAIL?.trim() || "support@uikeylabs.com";
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM?.trim() || "UIKEY LABS <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: data.email || undefined,
        subject: `[UIKEY LABS Inquiry] ${data.fullName} (${data.phone})`,
        text: `Name: ${data.fullName}\nPhone: ${data.phone}\nEmail: ${data.email || "—"}\nBusiness: ${data.businessName || "—"}\nCity: ${data.city || "—"}\nPackage: ${data.packageInterest}\n\nMessage:\n${data.message || "—"}`,
      }),
    }).catch(() => {});
  }

  return NextResponse.json(
    {
      ok: true,
      message: "Inquiry received securely. Our team will contact you shortly.",
      persisted: Boolean(supabase),
    },
    { status: 201 }
  );
}
