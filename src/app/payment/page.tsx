"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BUSINESS_INFO } from "@/lib/business-info";

const CHECKOUT_ITEMS: Record<
  string,
  { label: string; total: number; advance: number; usd: string; tierKey: "sub-starter" | "sub-pro" | "sub-business" | "kit" | "starter" | "growth" | "pro" }
> = {
  "sub-starter": {
    label: "Starter Plan — ₹199/mo ($3 USD)",
    total: 199,
    advance: 199,
    usd: "$3",
    tierKey: "sub-starter",
  },
  "sub-pro": {
    label: "Pro Plan — ₹499/mo ($7 USD)",
    total: 499,
    advance: 499,
    usd: "$7",
    tierKey: "sub-pro",
  },
  "sub-business": {
    label: "Business Suite — ₹999/mo ($12 USD)",
    total: 999,
    advance: 999,
    usd: "$12",
    tierKey: "sub-business",
  },
  kit: {
    label: "Digital Starter Kit — ₹1,999 ($49 USD)",
    total: 1999,
    advance: 1999,
    usd: "$49",
    tierKey: "kit",
  },
  starter: {
    label: "Starter — ₹4,999 (50% Advance: ₹2,499 / $75 USD)",
    total: 4999,
    advance: 2499,
    usd: "$75",
    tierKey: "starter",
  },
  growth: {
    label: "Growth (Recommended) — ₹9,999 (50% Advance: ₹4,999 / $150 USD)",
    total: 9999,
    advance: 4999,
    usd: "$150",
    tierKey: "growth",
  },
  pro: {
    label: "Pro + Local SEO — ₹14,999 (50% Advance: ₹7,499 / $250 USD)",
    total: 14999,
    advance: 7499,
    usd: "$250",
    tierKey: "pro",
  },
};

function PaymentCheckoutInner() {
  const searchParams = useSearchParams();
  const [selectedKey, setSelectedKey] = useState("growth");
  const [businessName, setBusinessName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [utrReference, setUtrReference] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [testGatewayStatus, setTestGatewayStatus] = useState<string | null>(null);

  async function triggerTestCheckout(gateway: "razorpay_test" | "paypal_sandbox") {
    setTestGatewayStatus("Creating test session...");
    try {
      const res = await fetch("/api/checkout/test-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gateway,
          tierKey: selected.tierKey,
          currency: gateway === "razorpay_test" ? "INR" : "USD",
          businessName: businessName || "Test Client Business",
          contactEmail: contactEmail || BUSINESS_INFO.email,
        }),
      });
      const data = await res.json();
      setTestGatewayStatus(
        res.ok
          ? `${data.message} Session ID: ${data.sessionId}`
          : data.error || "Test session failed"
      );
    } catch {
      setTestGatewayStatus("Network error creating test session.");
    }
  }

  useEffect(() => {
    const plan = searchParams.get("plan");
    const tier = searchParams.get("tier");
    if (plan && CHECKOUT_ITEMS[plan]) {
      setSelectedKey(plan);
    } else if (tier && CHECKOUT_ITEMS[tier]) {
      setSelectedKey(tier);
    }
  }, [searchParams]);

  const selected = CHECKOUT_ITEMS[selectedKey] || CHECKOUT_ITEMS.growth;
  const upiUri = `upi://pay?pa=${encodeURIComponent(BUSINESS_INFO.upiId)}&pn=${encodeURIComponent(
    BUSINESS_INFO.legalName
  )}&am=${selected.advance.toFixed(2)}&cu=INR`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
    upiUri
  )}`;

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
          packageTier: selected.tierKey.startsWith("sub-") ? "custom" : selected.tierKey,
          milestone: selected.tierKey.startsWith("sub-")
            ? "full"
            : selectedKey === "kit"
            ? "kit"
            : "advance_50",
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
      <div className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
        {BUSINESS_INFO.legalName} • {BUSINESS_INFO.udyamNumber}
      </div>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Checkout &amp; Payment Verification
      </h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">
        Digital SaaS subscriptions and web engineering plans delivered online (0–15 mins for SaaS activation). Support:{" "}
        <a href={BUSINESS_INFO.emailHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
          {BUSINESS_INFO.email}
        </a>
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="corporate-card flex flex-col items-center rounded-2xl p-6 text-center">
          <div className="w-full text-left">
            <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Selected Plan / Milestone
            </label>
            <select
              value={selectedKey}
              onChange={(e) => setSelectedKey(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)]"
            >
              {Object.entries(CHECKOUT_ITEMS).map(([k, v]) => (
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
            Payable: ₹{selected.advance.toLocaleString("en-IN")} ({selected.usd} USD) • UPI: {BUSINESS_INFO.upiId}
          </p>
          <a
            href={upiUri}
            className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] py-2.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            Open in UPI App (India)
          </a>

          <div className="mt-4 grid w-full grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => triggerTestCheckout("razorpay_test")}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              Razorpay (Test Mode)
            </button>
            <button
              type="button"
              onClick={() => triggerTestCheckout("paypal_sandbox")}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              PayPal (Sandbox)
            </button>
          </div>
          {testGatewayStatus && (
            <div className="mt-3 w-full rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-left text-[11px] text-blue-600 dark:text-blue-300">
              {testGatewayStatus}
            </div>
          )}
          <p className="mt-3 text-[11px] text-[var(--text-muted)]">
            International Clients ({selected.usd} USD): Pay via PayPal / International Cards — email{" "}
            <a href={BUSINESS_INFO.emailHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
              {BUSINESS_INFO.email}
            </a>{" "}
            for instant invoice link.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Confirm Order &amp; Payment Reference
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
                Business / Account Name *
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
                Email (For Invoice &amp; Activation)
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
                UPI UTR / Transaction Reference *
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
              {loading ? "Verifying..." : "Submit Payment Reference"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl px-4 py-16 text-sm">Loading checkout...</div>}>
      <PaymentCheckoutInner />
    </Suspense>
  );
}
