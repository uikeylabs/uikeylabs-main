import { createClient, type SupabaseClient } from "@supabase/supabase-js";

if (typeof window !== "undefined") {
  throw new Error("SECURITY VIOLATION: supabase-admin must NEVER be imported on the client.");
}

let cachedClient: SupabaseClient | null = null;

/**
 * Server-only Supabase client using SUPABASE_SERVICE_ROLE_KEY.
 * Never exposed to the browser or bundled into client components.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  if (cachedClient) return cachedClient;

  const rawUrl = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    ""
  ).trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!rawUrl || !serviceRoleKey) {
    return null;
  }

  let url = rawUrl;
  try {
    url = new URL(rawUrl).origin;
  } catch {
    return null;
  }

  cachedClient = createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

  return cachedClient;
}
