import crypto from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

function safeRedirectPath(rawNext: string | null): string {
  if (!rawNext || !rawNext.startsWith("/") || rawNext.startsWith("//")) {
    return "/portal";
  }
  return rawNext;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const nextPath = safeRedirectPath(url.searchParams.get("next"));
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
    const fallbackUrl = new URL(nextPath, url.origin);
    fallbackUrl.searchParams.set(
      "auth_error",
      "Google login requires SUPABASE_URL and SUPABASE_ANON_KEY in environment variables."
    );
    return NextResponse.redirect(fallbackUrl);
  }

  // Generate PKCE code_verifier & SHA-256 code_challenge
  const codeVerifier = crypto.randomBytes(32).toString("base64url");
  const codeChallenge = crypto
    .createHash("sha256")
    .update(codeVerifier)
    .digest("base64url");

  const callbackUrl = `${url.origin}/api/auth/callback`;
  const authUrl = new URL(`${supabaseUrl}/auth/v1/authorize`);
  authUrl.searchParams.set("provider", "google");
  authUrl.searchParams.set("redirect_to", callbackUrl);
  authUrl.searchParams.set("code_challenge", codeChallenge);
  authUrl.searchParams.set("code_challenge_method", "s256");

  const cookieStore = await cookies();
  const isProd = process.env.NODE_ENV === "production";

  cookieStore.set("uikey_pkce_verifier", codeVerifier, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 10,
  });

  cookieStore.set("uikey_oauth_next", nextPath, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 10,
  });

  return NextResponse.redirect(authUrl.toString());
}
