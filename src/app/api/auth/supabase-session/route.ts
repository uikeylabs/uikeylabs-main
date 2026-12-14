import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createSessionToken } from "@/lib/security";

export async function POST(req: Request) {
  let accessToken = "";
  try {
    const body = (await req.json()) as { access_token?: string };
    accessToken = typeof body?.access_token === "string" ? body.access_token.trim() : "";
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
  }

  if (!accessToken) {
    return NextResponse.json({ ok: false, error: "Missing Supabase access token" }, { status: 400 });
  }

  const supabaseUrl = (
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    ""
  )
    .trim()
    .replace(/\/+$/, "");
  const supabaseAnonKey = (
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    ""
  ).trim();

  if (!supabaseUrl || !supabaseAnonKey) {
    return NextResponse.json(
      { ok: false, error: "Supabase URL or Anon Key is not configured." },
      { status: 500 }
    );
  }

  try {
    const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
      method: "GET",
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const user = await userRes.json();
    if (!userRes.ok || !user?.id || !user?.email) {
      return NextResponse.json(
        { ok: false, error: "Unable to verify Supabase user session." },
        { status: 401 }
      );
    }

    const fullName =
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      String(user.email).split("@")[0] ||
      "Client";

    const sessionToken = createSessionToken({
      sub: user.id,
      email: String(user.email).toLowerCase(),
      name: String(fullName),
      role: "client",
    });

    const cookieStore = await cookies();
    cookieStore.set("uikey_session", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return NextResponse.json({
      ok: true,
      user: {
        id: user.id,
        email: String(user.email).toLowerCase(),
        name: String(fullName),
        role: "client",
      },
    });
  } catch (err) {
    console.error("[auth/supabase-session] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Network error verifying Supabase session." },
      { status: 502 }
    );
  }
}
