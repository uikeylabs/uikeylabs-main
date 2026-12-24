"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SHOW_STARTER_KIT } from "@/config/plans";
import { PRICING_CONFIG } from "@/lib/pricing-config";
import { startGoogleOAuth } from "@/lib/supabase-browser";
import { TurnstileWidget } from "@/components/TurnstileWidget";

export function ProjectInquiryModal() {
  const { projectModalOpen, setProjectModalOpen, selectedPackage, currency } = useApp();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [city, setCity] = useState("");
  const [pkg, setPkg] = useState(selectedPackage || "growth");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formStartedAt] = useState(() => Date.now());
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  if (!projectModalOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          businessName,
          city,
          packageInterest: pkg,
          message,
          companyWebsite: honeypot,
          formStartedAt,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ ok: false, text: data.error || "Submission failed" });
      } else {
        setStatus({ ok: true, text: data.message });
        setFullName("");
        setPhone("");
        setEmail("");
        setBusinessName("");
        setCity("");
        setMessage("");
      }
    } catch {
      setStatus({ ok: false, text: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 id="project-modal-title" className="text-lg font-bold text-[var(--text-primary)]">
              Start a Project
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Server-encrypted inquiry • Response within 24 hours
            </p>
          </div>
          <button
            type="button"
            onClick={() => setProjectModalOpen(false)}
            aria-label="Close modal"
            className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          {/* Hidden Honeypot Field */}
          <input
            type="text"
            name="companyWebsite"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Rajesh Sharma"
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                10-Digit Mobile / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9876543210"
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Business Name
              </label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Apex Clinic"
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Package
              </label>
              <select
                value={pkg}
                onChange={(e) => setPkg(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              >
                {SHOW_STARTER_KIT && (
                  <option value="kit">
                    {PRICING_CONFIG.kit.name} —{" "}
                    {currency === "inr"
                      ? `₹${PRICING_CONFIG.kit.totalInr.toLocaleString("en-IN")}`
                      : `$${PRICING_CONFIG.kit.totalUsd} USD`}
                  </option>
                )}
                <option value="starter">
                  Starter —{" "}
                  {currency === "inr"
                    ? `₹${PRICING_CONFIG.starter.totalInr.toLocaleString("en-IN")}`
                    : `$${PRICING_CONFIG.starter.totalUsd} USD`}
                </option>
                <option value="growth">
                  Growth (Recommended) —{" "}
                  {currency === "inr"
                    ? `₹${PRICING_CONFIG.growth.totalInr.toLocaleString("en-IN")}`
                    : `$${PRICING_CONFIG.growth.totalUsd} USD`}
                </option>
                <option value="pro">
                  Pro + Local SEO —{" "}
                  {currency === "inr"
                    ? `₹${PRICING_CONFIG.pro.totalInr.toLocaleString("en-IN")}`
                    : `$${PRICING_CONFIG.pro.totalUsd} USD`}
                </option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Email (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Betul / Bhopal"
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Project Notes
            </label>
            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Brief overview of your website or automation goal..."
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          <TurnstileWidget onToken={setTurnstileToken} />

          {status && (
            <div
              className={`rounded-lg px-3 py-2 text-xs font-medium ${
                status.ok
                  ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
              }`}
            >
              {status.text}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setProjectModalOpen(false)}
              className="rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-muted)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              aria-busy={loading}
              className="rounded-lg bg-[var(--accent-primary)] px-5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit Request"}
            </button>
          </div>
        </form>
      </div>

      {status && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-[60] max-w-sm rounded-xl border px-4 py-3 text-xs font-semibold shadow-xl ${
            status.ok
              ? "border-emerald-500/40 bg-emerald-950/95 text-emerald-200"
              : "border-red-500/40 bg-red-950/95 text-red-200"
          }`}
        >
          {status.text}
        </div>
      )}
    </div>
  );
}

export function AuthModal() {
  const { authModalOpen, setAuthModalOpen, setUser } = useApp();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formStartedAt] = useState(() => Date.now());
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!authModalOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          email,
          password,
          fullName: mode === "register" ? fullName : undefined,
          companyWebsite: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Authentication failed");
      } else {
        setUser(data.user);
        setAuthModalOpen(false);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 id="auth-modal-title" className="text-lg font-bold text-[var(--text-primary)]">
              {mode === "login" ? "Client Portal Sign In" : "Create Client Account"}
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              HTTP-only session cookie • Zero browser DB keys
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAuthModalOpen(false)}
            aria-label="Close auth modal"
            className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-muted)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5">
          <button
            type="button"
            onClick={async () => {
              const err = await startGoogleOAuth("/portal");
              if (err) setError(err);
            }}
            className="flex w-full items-center justify-center gap-2.5 rounded-lg bg-[var(--accent-primary)] py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            <svg className="h-4 w-4 rounded-full bg-white p-0.5" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
              <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
            </svg>
            {mode === "register" ? "Sign up with Google" : "Continue with Google"}
          </button>
          <p className="mt-2 text-center text-[11px] text-[var(--text-muted)]">
            For instant access without email verification delays, continue with Google.
          </p>
          <div className="my-4 flex items-center gap-3 text-[11px] text-[var(--text-muted)]">
            <div className="h-px flex-1 bg-[var(--border-subtle)]" />
            <span>OR</span>
            <div className="h-px flex-1 bg-[var(--border-subtle)]" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <input
            type="text"
            name="companyWebsite"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {mode === "register" && (
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your Name"
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Email *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="client@company.com"
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Password *
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-600 dark:text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[var(--accent-primary)] py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Authenticating..." : mode === "login" ? "Sign In" : "Create Account"}
          </button>

          <div className="text-center text-xs text-[var(--text-muted)]">
            {mode === "login" ? (
              <button
                type="button"
                onClick={() => setMode("register")}
                className="font-medium text-[var(--accent-primary)] hover:underline"
              >
                New client? Create an account
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMode("login")}
                className="font-medium text-[var(--accent-primary)] hover:underline"
              >
                Already have an account? Sign In
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
