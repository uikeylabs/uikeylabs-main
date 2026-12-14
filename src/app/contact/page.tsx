"use client";

import React, { useState } from "react";
import { TurnstileWidget } from "@/components/TurnstileWidget";
import { BUSINESS_INFO } from "@/lib/business-info";
import { DISPOSABLE_EMAIL_ERROR, isDisposableEmail } from "@/lib/security/emailValidator";
import { isValidRealName, isValidRealPhone } from "@/lib/security/inputGuards";

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formStartedAt] = useState(() => Date.now());
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string; waUrl?: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    if (!isValidRealName(fullName)) {
      setStatus({ ok: false, text: "Please enter your real full name (at least 3 letters)." });
      return;
    }
    if (email.trim() && isDisposableEmail(email)) {
      setStatus({ ok: false, text: DISPOSABLE_EMAIL_ERROR });
      return;
    }
    if (!isValidRealPhone(phone)) {
      setStatus({
        ok: false,
        text: "Please enter a valid 10-digit Indian mobile (starting 6–9) or E.164 international number.",
      });
      return;
    }
    setLoading(true);
    setStatus(null);
    const waText = `Hello UIKEY LABS!%0AName: ${encodeURIComponent(fullName)}%0APhone: ${encodeURIComponent(phone)}${email ? `%0AEmail: ${encodeURIComponent(email)}` : ""}${message ? `%0AMessage: ${encodeURIComponent(message)}` : ""}`;
    const waUrl = `https://wa.me/918770912734?text=${waText}`;
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          message,
          companyWebsite: honeypot,
          formStartedAt,
          turnstileToken,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ ok: false, text: data.error || "Unable to send inquiry." });
      } else {
        setStatus({ ok: true, text: data.message, waUrl });
        setFullName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setStatus({
        ok: false,
        text: `Network error. Please email ${BUSINESS_INFO.email} or chat on WhatsApp.`,
        waUrl,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        Contact Us
      </h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">
        Official support &amp; compliance desk for {BUSINESS_INFO.legalName}. All support requests are answered within 24–48 business hours.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Official Registered Details
          </h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Legal Entity Name
              </dt>
              <dd className="mt-1 font-semibold text-[var(--text-primary)]">
                {BUSINESS_INFO.legalName} ({BUSINESS_INFO.entityType})
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Udyam Registration Number
              </dt>
              <dd className="mt-1 font-mono font-semibold text-[var(--text-primary)]">
                {BUSINESS_INFO.udyamNumber}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Mobile
              </dt>
              <dd className="mt-1">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Support Email
              </dt>
              <dd className="mt-1">
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  {BUSINESS_INFO.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Location
              </dt>
              <dd className="mt-1 leading-relaxed text-[var(--text-muted)]">
                Betul, Madhya Pradesh, India (Full registered address in footer)
              </dd>
            </div>
          </dl>
          <div className="mt-6">
            <a
              href="https://wa.me/918770912734?text=Hello%20UIKEY%20LABS!%20I%20would%20like%20to%20connect."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-lg bg-emerald-600 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              Chat on WhatsApp (+91 8770912734) →
            </a>
          </div>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Support Inquiry Form
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            All support requests are answered within 24–48 business hours.
          </p>
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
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
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Mobile / Phone *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9876543210"
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Message
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>

            {status && (
              <div
                className={`space-y-2 rounded-lg px-3 py-2 text-xs font-medium ${
                  status.ok
                    ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
                }`}
              >
                <div>{status.text}</div>
                {status.waUrl && (
                  <a
                    href={status.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
                  >
                    Chat on WhatsApp Now →
                  </a>
                )}
              </div>
            )}

            <TurnstileWidget onToken={setTurnstileToken} />
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[var(--accent-primary)] py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Sending..." : "Submit Support Request"}
            </button>
          </form>
        </section>
      </div>
      {status && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border px-4 py-3 text-xs font-semibold shadow-xl ${
            status.ok
              ? "border-emerald-500/40 bg-emerald-950/95 text-emerald-200"
              : "border-red-500/40 bg-red-950/95 text-red-200"
          }`}
        >
          {status.text}
        </div>
      )}
    </main>
  );
}
