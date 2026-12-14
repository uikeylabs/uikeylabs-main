"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

function AuthCallbackInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setUser } = useApp();
  const [message, setMessage] = useState("Completing Google sign-in...");

  useEffect(() => {
    const rawNext = searchParams.get("next") || "/portal";
    const nextPath =
      rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/portal";

    async function completeAuth() {
      const errorDesc =
        searchParams.get("error_description") || searchParams.get("error");
      if (errorDesc) {
        router.replace(`${nextPath}${nextPath.includes("?") ? "&" : "?"}auth_error=${encodeURIComponent(errorDesc)}`);
        return;
      }

      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        router.replace(
          `${nextPath}${nextPath.includes("?") ? "&" : "?"}auth_error=${encodeURIComponent(
            "Supabase browser credentials are not configured."
          )}`
        );
        return;
      }

      const code = searchParams.get("code");
      let accessToken: string | undefined;

      if (code) {
        const { data, error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) {
          router.replace(
            `${nextPath}${nextPath.includes("?") ? "&" : "?"}auth_error=${encodeURIComponent(
              error.message
            )}`
          );
          return;
        }
        accessToken = data.session?.access_token;
      } else {
        const { data } = await supabase.auth.getSession();
        accessToken = data.session?.access_token;
      }

      if (!accessToken) {
        setMessage("Unable to complete sign-in. Redirecting...");
        router.replace(
          `${nextPath}${nextPath.includes("?") ? "&" : "?"}auth_error=${encodeURIComponent(
            "No session returned from Google sign-in."
          )}`
        );
        return;
      }

      const res = await fetch("/api/auth/supabase-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ access_token: accessToken }),
      });

      const sessionData = await res.json();
      if (res.ok && sessionData?.user) {
        setUser(sessionData.user);
        router.replace(nextPath);
      } else {
        router.replace(
          `${nextPath}${nextPath.includes("?") ? "&" : "?"}auth_error=${encodeURIComponent(
            sessionData?.error || "Failed to establish server session."
          )}`
        );
      }
    }

    completeAuth();
  }, [router, searchParams, setUser]);

  return (
    <main className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="text-sm font-medium text-[var(--text-muted)]">{message}</p>
    </main>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-md px-4 py-24 text-center">
          <p className="text-sm font-medium text-[var(--text-muted)]">
            Completing Google sign-in...
          </p>
        </main>
      }
    >
      <AuthCallbackInner />
    </Suspense>
  );
}
