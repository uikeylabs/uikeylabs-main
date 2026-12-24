"use client";

import React, { useMemo, useState } from "react";
import { Printer } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SHOW_STARTER_KIT } from "@/config/plans";
import { BUSINESS_INFO } from "@/lib/business-info";
import { PaymentTierId, PRICING_CONFIG } from "@/lib/pricing-config";

const QUOTE_TIERS: PaymentTierId[] = SHOW_STARTER_KIT
  ? ["kit", "starter", "growth", "pro"]
  : ["starter", "growth", "pro"];

export default function QuotePage() {
  const { currency, setCurrency } = useApp();
  const [clientName, setClientName] = useState("Valued Business Partner");
  const [pkgKey, setPkgKey] = useState<PaymentTierId>("growth");
  const [notes, setNotes] = useState("");

  const pkg = PRICING_CONFIG[pkgKey];

  const paymentTarget = useMemo(() => {
    if (currency === "usd") {
      return `${BUSINESS_INFO.domain}/payment?tier=${pkg.id}&currency=usd`;
    }
    return `upi://pay?pa=${encodeURIComponent(BUSINESS_INFO.upiId)}&pn=${encodeURIComponent(
      BUSINESS_INFO.legalName
    )}&am=${pkg.advanceInr.toFixed(2)}&cu=INR&tn=${encodeURIComponent(pkg.name)}`;
  }, [currency, pkg]);

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
    paymentTarget
  )}`;

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="no-print mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Official Quotation PDF Tool
        </h1>
        <p className="mt-1.5 text-sm text-[var(--text-muted)]">
          Generate a clean A4 quotation with an embedded advance payment QR ({currency === "inr" ? "UPI INR" : "PayPal USD"}).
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
              onChange={(e) => setPkgKey(e.target.value as PaymentTierId)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs sm:text-sm text-[var(--text-primary)]"
            >
              {QUOTE_TIERS.map((id) => {
                const item = PRICING_CONFIG[id];
                const shortName =
                  id === "kit"
                    ? "Digital Starter Kit"
                    : id === "starter"
                    ? "Starter"
                    : id === "growth"
                    ? "Growth (Recommended)"
                    : "Pro + Local SEO";
                return (
                  <option key={id} value={id}>
                    {shortName} —{" "}
                    {currency === "inr"
                      ? `₹${item.totalInr.toLocaleString("en-IN")}`
                      : `$${item.totalUsd} USD`}
                  </option>
                );
              })}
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
              <div className="text-sm font-bold text-slate-900">{pkg.name}</div>
              <div className="shrink-0 whitespace-nowrap text-xl font-extrabold text-blue-600">
                {currency === "inr"
                  ? `₹${pkg.totalInr.toLocaleString("en-IN")}`
                  : `$${pkg.totalUsd} USD`}
              </div>
            </div>
            <p className="mt-1 text-xs text-slate-600">{pkg.features.join(" • ")}</p>
            {notes && (
              <p className="mt-2 border-t border-slate-200 pt-2 text-xs text-slate-700">
                {notes}
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-col items-center text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={paymentTarget}
              src={qrUrl}
              alt={currency === "inr" ? "Official Quotation UPI QR" : "PayPal Checkout QR"}
              width={170}
              height={170}
            />
            {currency === "inr" ? (
              <p className="mt-2 font-mono text-xs font-semibold text-slate-700">
                {pkg.billingType === "advance_50" ? "50% Booking Advance" : "Total Payable"} (₹
                {pkg.advanceInr.toLocaleString("en-IN")}) • UPI: {BUSINESS_INFO.upiId}
              </p>
            ) : (
              <div className="mt-2 space-y-1 text-xs text-slate-700">
                <p className="font-mono font-semibold">
                  {pkg.billingType === "advance_50" ? "50% Booking Advance" : "Total Payable"} ($
                  {pkg.advanceUsd} USD) • PayPal Checkout
                </p>
                <a
                  href={paymentTarget}
                  className="inline-block font-semibold text-blue-600 underline break-all"
                >
                  {paymentTarget}
                </a>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
