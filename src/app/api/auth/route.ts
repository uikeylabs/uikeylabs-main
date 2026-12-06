import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  createSessionToken,
  encryptMetadata,
  hashPassword,
  verifyPassword,
  verifySessionToken,
} from "@/lib/security";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { authSchema } from "@/lib/validators";

const COOKIE_NAME = "uikey_session";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  const session = verifySessionToken(token);

  if (!session) {
    return NextResponse.json({ authenticated: false, user: null });
  }

  return NextResponse.json({
    authenticated: true,
    user: {
      id: session.sub,
      email: session.email,
      name: session.name,
      role: session.role,
    },
  });
}

export async function POST(req: Request) {
  const ip = getClientIp(req.headers);
  const limit = checkRateLimit(ip, "api:auth", 5, 60_000);

  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many auth attempts. Please wait 60 seconds." },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = authSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid credentials format" },
      { status: 400 }
    );
  }

  const { mode, email, password, fullName, businessName, phone } = parsed.data;
  const normalizedEmail = email.toLowerCase();
  const supabase = getSupabaseAdmin();

  let userId = "local-preview";
  let userName = fullName || normalizedEmail.split("@")[0] || "Client";
  let userRole: "client" | "admin" = "client";

  if (supabase) {
    if (mode === "register") {
      const { data: existing } = await supabase
        .from("labs_clients")
        .select("id")
        .eq("email", normalizedEmail)
        .maybeSingle();

      if (existing) {
        return NextResponse.json(
          { ok: false, error: "An account with this email already exists." },
          { status: 409 }
        );
      }

      const passwordHash = hashPassword(password);
      const encryptedMeta = encryptMetadata({
        businessName: businessName || null,
        phone: phone || null,
      });

      const { data: inserted, error: insertErr } = await supabase
        .from("labs_clients")
        .insert({
          email: normalizedEmail,
          full_name: userName,
          business_name: businessName || null,
          phone: phone || null,
          password_hash: passwordHash,
          encrypted_metadata: encryptedMeta,
          role: "client",
        })
        .select("id, full_name, role")
        .single();

      if (insertErr || !inserted) {
        return NextResponse.json(
          { ok: false, error: "Registration failed. Please try again." },
          { status: 500 }
        );
      }
      userId = inserted.id;
      userName = inserted.full_name;
      userRole = inserted.role === "admin" ? "admin" : "client";
    } else {
      const { data: clientRow } = await supabase
        .from("labs_clients")
        .select("id, full_name, password_hash, role")
        .eq("email", normalizedEmail)
        .maybeSingle();

      if (!clientRow || !verifyPassword(password, clientRow.password_hash)) {
        return NextResponse.json(
          { ok: false, error: "Invalid email or password." },
          { status: 401 }
        );
      }

      userId = clientRow.id;
      userName = clientRow.full_name;
      userRole = clientRow.role === "admin" ? "admin" : "client";
    }
  } else {
    return NextResponse.json(
      {
        ok: false,
        error: "Server authentication is not configured yet (missing SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).",
      },
      { status: 503 }
    );
  }

  const token = createSessionToken({
    sub: userId,
    email: normalizedEmail,
    name: userName,
    role: userRole,
  });

  const res = NextResponse.json({
    ok: true,
    user: { id: userId, email: normalizedEmail, name: userName, role: userRole },
  });

  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
