import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createSessionToken } from "@/lib/security";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const errorDesc = url.searchParams.get("error_description") || url.searchParams.get("error");

  const cookieStore = await cookies();
  const rawNext = cookieStore.get("uikey_oauth_next")?.value || "/portal";
  const nextPath =
    rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/portal";
  const codeVerifier = cookieStore.get("uikey_pkce_verifier")?.value || "";

  // Clear temporary OAuth cookies
  cookieStore.delete("uikey_pkce_verifier");
  cookieStore.delete("uikey_oauth_next");

  if (errorDesc || !code) {
    const errUrl = new URL(nextPath, url.origin);
    errUrl.searchParams.set(
      "auth_error",
      errorDesc || "Google authentication was cancelled or did not return an auth code."
    );
    return NextResponse.redirect(errUrl);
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
    const errUrl = new URL(nextPath, url.origin);
    errUrl.searchParams.set("auth_error", "Supabase Auth environment variables are missing.");
    return NextResponse.redirect(errUrl);
  }

  try {
    const tokenRes = await fetch(`${supabaseUrl}/auth/v1/token?grant_type=pkce`, {
      method: "POST",
      headers: {
        apikey: supabaseAnonKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        auth_code: code,
        code_verifier: codeVerifier,
      }),
    });

    const tokenData = await tokenRes.json();
    const user = tokenData?.user;

    if (!tokenRes.ok || !user?.id || !user?.email) {
      const errUrl = new URL(nextPath, url.origin);
      errUrl.searchParams.set(
        "auth_error",
        tokenData?.error_description || tokenData?.msg || "Unable to complete Google sign-in."
      );
      return NextResponse.redirect(errUrl);
    }

    const fullName =
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.email.split("@")[0] ||
      "Client";

    const sessionToken = createSessionToken({
      sub: user.id,
      email: String(user.email).toLowerCase(),
      name: String(fullName),
      role: "client",
    });

    cookieStore.set("uikey_session", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return NextResponse.redirect(new URL(nextPath, url.origin));
  } catch (err) {
    console.error("[auth/callback] Google OAuth exchange error:", err);
    const errUrl = new URL(nextPath, url.origin);
    errUrl.searchParams.set("auth_error", "Network error verifying Google sign-in.");
    return NextResponse.redirect(errUrl);
  }
}
