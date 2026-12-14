"use client";

import React, { useState } from "react";
import { Printer } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business-info";

const PACKAGES = {
  kit: {
    title: "Digital Starter Kit",
    price: 1999,
    advance: 1999,
    usd: 49,
    advanceUsd: 49,
    desc: "Google Business Map Pin + Hosted Mini Digital Card + Printable QR Standee PDF",
  },
  starter: {
    title: "Starter Website Package",
    price: 4999,
    advance: 2499,
    usd: 149,
    advanceUsd: 75,
    desc: "1-Page Mobile-First Website + Direct WhatsApp Funnel + 1-Year Hosting",
  },
  growth: {
    title: "Growth Website Package (Recommended)",
    price: 9999,
    advance: 4999,
    usd: 299,
    advanceUsd: 150,
    desc: "5-Page Custom Site + Google Business Setup + Digital QR Standee",
  },
  pro: {
    title: "Pro + Local SEO Package",
    price: 14999,
    advance: 7499,
    usd: 499,
    advanceUsd: 250,
    desc: "5–8 Pages + JSON-LD Local SEO + 3-Month Performance Reports",
  },
};

export default function QuotePage() {
  const [clientName, setClientName] = useState("Valued Business Partner");
  const [pkgKey, setPkgKey] = useState<keyof typeof PACKAGES>("growth");
  const [currency, setCurrency] = useState<"inr" | "usd">("inr");
  const [notes, setNotes] = useState("");

  const pkg = PACKAGES[pkgKey];
  const upiUri = `upi://pay?pa=${encodeURIComponent(BUSINESS_INFO.upiId)}&pn=${encodeURIComponent(
    BUSINESS_INFO.legalName
  )}&am=${pkg.advance.toFixed(2)}&cu=INR&tn=${encodeURIComponent(pkg.title)}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="no-print mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Official Quotation PDF Tool
        </h1>
        <p className="mt-1.5 text-sm text-[var(--text-muted)]">
          Generate a clean A4 quotation with an embedded 50% booking advance UPI QR code.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
        <section className="corporate-card no-print space-y-4 rounded-2xl p-6 md:col-span-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Currency / Region
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCurrency("inr")}
                className={`rounded-lg py-2 text-xs font-semibold ${
                  currency === "inr"
                    ? "bg-[var(--accent-primary)] text-white"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)]"
                }`}
              >
                India (INR ₹)
              </button>
              <button
                type="button"
                onClick={() => setCurrency("usd")}
                className={`rounded-lg py-2 text-xs font-semibold ${
                  currency === "usd"
                    ? "bg-[var(--accent-primary)] text-white"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)]"
                }`}
              >
                Global (USD $)
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Client / Business Name
            </label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Select Package
            </label>
            <select
              value={pkgKey}
              onChange={(e) => setPkgKey(e.target.value as keyof typeof PACKAGES)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)]"
            >
              <option value="kit">
                Digital Starter Kit — {currency === "inr" ? "₹1,999" : "$49 USD"}
              </option>
              <option value="starter">
                Starter — {currency === "inr" ? "₹4,999" : "$149 USD"}
              </option>
              <option value="growth">
                Growth (Recommended) — {currency === "inr" ? "₹9,999" : "$299 USD"}
              </option>
              <option value="pro">
                Pro + Local SEO — {currency === "inr" ? "₹14,999" : "$499 USD"}
              </option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Custom Notes
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional deliverables or timeline notes..."
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] py-2.5 text-xs font-semibold text-white"
          >
            <Printer className="h-4 w-4" />
            Print / Save Quotation PDF
          </button>
        </section>

        <section className="rounded-2xl border border-slate-300 bg-white p-8 text-slate-900 md:col-span-3">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                {BUSINESS_INFO.legalName}
              </h2>
              <p className="text-xs text-slate-500">
                Udyam Reg: {BUSINESS_INFO.udyamNumber} • {BUSINESS_INFO.email} •{" "}
                {BUSINESS_INFO.phoneDisplay}
              </p>
            </div>
            <span className="shrink-0 rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700">
              {new Date().toLocaleDateString("en-IN")}
            </span>
          </div>

          <div className="mt-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Prepared For
            </div>
            <div className="mt-1 text-lg font-bold text-slate-900">{clientName}</div>
          </div>

          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-baseline justify-between gap-4">
              <div className="text-sm font-bold text-slate-900">{pkg.title}</div>
              <div className="shrink-0 whitespace-nowrap text-xl font-extrabold text-blue-600">
                {currency === "inr"
                  ? `₹${pkg.price.toLocaleString("en-IN")}`
                  : `$${pkg.usd} USD`}
              </div>
            </div>
            <p className="mt-1 text-xs text-slate-600">{pkg.desc}</p>
            {notes && (
              <p className="mt-2 border-t border-slate-200 pt-2 text-xs text-slate-700">
                {notes}
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-col items-center text-center">
            <img src={qrUrl} alt="Official Quotation UPI QR" width={170} height={170} />
            <p className="mt-2 font-mono text-xs font-semibold text-slate-700">
              50% Booking Advance (
              {currency === "inr"
                ? `₹${pkg.advance.toLocaleString("en-IN")}`
                : `$${pkg.advanceUsd} USD`}
              ) • UPI: {BUSINESS_INFO.upiId}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
