import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { encryptMetadata, hashIp } from "@/lib/security";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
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

  return NextResponse.json(
    {
      ok: true,
      message: "Inquiry received securely. Our team will contact you shortly.",
      persisted: Boolean(supabase),
    },
    { status: 201 }
  );
}
