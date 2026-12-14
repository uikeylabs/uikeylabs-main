import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cachedBrowserClient: SupabaseClient | null = null;

export function getSupabaseBrowserClient(): SupabaseClient | null {
  if (typeof window === "undefined") return null;
  if (cachedBrowserClient) return cachedBrowserClient;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) {
    return null;
  }

  cachedBrowserClient = createClient(url, anonKey);
  return cachedBrowserClient;
}

export async function startGoogleOAuth(nextPath = "/portal"): Promise<string | null> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) {
    window.location.href = `/api/auth/google?next=${encodeURIComponent(nextPath)}`;
    return null;
  }

  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
    },
  });

  if (error) {
    return error.message || "Unable to start Google sign-in.";
  }

  return null;
}
