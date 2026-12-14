if (typeof window !== "undefined") {
  throw new Error("SECURITY VIOLATION: turnstile server verifier must never run on the client.");
}

/**
 * Verifies Cloudflare Turnstile token when TURNSTILE_SECRET_KEY is configured.
 * Cleanly falls back to true (relying on Honeypot + Rate Limiting) when unconfigured.
 */
export async function verifyTurnstileToken(
  token: string | undefined | null,
  ip: string
): Promise<{ ok: boolean; error?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    return { ok: true };
  }

  const cleanToken = typeof token === "string" ? token.trim() : "";
  if (!cleanToken) {
    return { ok: false, error: "Please complete the human verification challenge." };
  }

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret,
        response: cleanToken,
        remoteip: ip,
      }),
    });

    const data = (await res.json()) as { success?: boolean };
    if (!res.ok || !data?.success) {
      return { ok: false, error: "Verification failed. Please refresh and try again." };
    }
    return { ok: true };
  } catch (err) {
    console.error("[turnstile] Verification request error:", err);
    return { ok: false, error: "Unable to verify security challenge. Please retry." };
  }
}
