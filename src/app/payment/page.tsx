"use client";

import React, { useState } from "react";

const TIER_AMOUNTS: Record<string, { label: string; total: number; advance: number }> = {
  kit: { label: "Local Digital Starter Kit (₹1,999)", total: 1999, advance: 1999 },
  starter: { label: "Starter Website — 50% Advance (₹2,499)", total: 4999, advance: 2499 },
  growth: { label: "Growth Website — 50% Advance (₹4,999)", total: 9999, advance: 4999 },
  pro: { label: "Pro + Local SEO — 50% Advance (₹7,499)", total: 14999, advance: 7499 },
};

export default function PaymentPage() {
  const [tier, setTier] = useState("growth");
  const [businessName, setBusinessName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [utrReference, setUtrReference] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const selected = TIER_AMOUNTS[tier] || TIER_AMOUNTS.growth;
  const upiUri = `upi://pay?pa=uikeylabs@ybl&pn=${encodeURIComponent("UIKEY LABS")}&am=${selected.advance.toFixed(2)}&cu=INR`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          contactPhone,
          contactEmail,
          packageTier: tier,
          milestone: tier === "kit" ? "kit" : "advance_50",
          amountInr: selected.advance,
          utrReference,
          companyWebsite: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ ok: false, text: data.error || "Unable to submit UTR." });
      } else {
        setStatus({
          ok: true,
          text: `${data.message} Order Code: ${data.orderCode}`,
        });
        setUtrReference("");
      }
    } catch {
      setStatus({ ok: false, text: "Network error. Please retry." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Project Booking &amp; UPI Payment Desk
      </h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">
        Scan the locked-amount UPI QR and submit your UTR reference for server-verified order tracking.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="corporate-card flex flex-col items-center rounded-2xl p-6 text-center">
          <div className="w-full text-left">
            <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Select Milestone
            </label>
            <select
              value={tier}
              onChange={(e) => setTier(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)]"
            >
              {Object.entries(TIER_AMOUNTS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>

          <div className="my-6 rounded-xl border border-slate-200 bg-white p-4">
            <img src={qrUrl} alt="Locked UPI QR" width={200} height={200} />
          </div>

          <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
            Amount: ₹{selected.advance.toLocaleString("en-IN")} • UPI: uikeylabs@ybl
          </p>
          <a
            href={upiUri}
            className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] py-2.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            Open in UPI App
          </a>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Submit Payment UTR Reference
          </h2>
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
                Business Name *
              </label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                10-Digit Mobile *
              </label>
              <input
                type="tel"
                required
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Email (Optional)
              </label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                UPI UTR / Transaction ID *
              </label>
              <input
                type="text"
                required
                value={utrReference}
                onChange={(e) => setUtrReference(e.target.value)}
                placeholder="e.g. 429812345678"
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 font-mono text-sm text-[var(--text-primary)]"
              />
            </div>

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

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[var(--accent-primary)] py-2.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Submit UTR for Verification"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
