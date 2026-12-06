"use client";

import React, { useMemo, useState } from "react";
import { Printer } from "lucide-react";

export default function MerchantQrPage() {
  const [shopName, setShopName] = useState("MY LOCAL BUSINESS");
  const [category, setCategory] = useState("VERIFIED RETAIL STORE");
  const [upiId, setUpiId] = useState("uikeylabs@ybl");
  const [amount, setAmount] = useState("250");

  const upiUri = useMemo(() => {
    const cleanVpa = upiId.trim() || "uikeylabs@ybl";
    const cleanName = shopName.trim() || "MY LOCAL BUSINESS";
    const numAmt = parseFloat(amount);
    const amtPart = !isNaN(numAmt) && numAmt > 0 ? `&am=${numAmt.toFixed(2)}` : "";
    return `upi://pay?pa=${encodeURIComponent(cleanVpa)}&pn=${encodeURIComponent(cleanName)}${amtPart}&cu=INR`;
  }, [shopName, upiId, amount]);

  const qrImgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(upiUri)}`;

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="no-print mb-8">
        <div className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
          100% Free &amp; Privacy-First Browser Tool
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Shop UPI QR Standee Maker
        </h1>
        <p className="mt-1.5 text-sm text-[var(--text-muted)]">
          Generate printable counter UPI QR standees directly in your browser. Zero data is stored on any server.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <section className="corporate-card no-print space-y-4 rounded-2xl p-6">
          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Shop / Business Name
            </label>
            <input
              type="text"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Category Label
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Merchant UPI ID
            </label>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Fixed Amount in INR (Leave blank for open amount)
            </label>
            <input
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
            />
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] py-2.5 text-xs font-semibold text-white hover:opacity-90"
          >
            <Printer className="h-4 w-4" />
            Print / Save Standee PDF
          </button>
        </section>

        {/* Clean Light Print-Friendly Standee Card */}
        <section className="mx-auto w-full max-w-sm rounded-2xl border-2 border-slate-900 bg-white p-6 text-center text-slate-900 shadow-sm">
          <div className="mb-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left">
            <div className="flex items-center gap-2.5">
              <img
                src="/uikeylabs-logo.jpg"
                alt="UIKEY LABS Logo"
                width={32}
                height={32}
                className="rounded-md border border-blue-600 object-cover"
              />
              <div>
                <div className="text-xs font-extrabold tracking-tight text-slate-900">
                  UIKEY LABS
                </div>
                <div className="text-[10px] font-medium text-slate-500">uikeylabs.com</div>
              </div>
            </div>
            <span className="rounded-full border border-amber-400 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800">
              100% DIRECT UPI
            </span>
          </div>

          <span className="inline-block rounded-full bg-slate-900 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-400">
            {category || "VERIFIED MERCHANT"}
          </span>
          <h2 className="mt-2 text-xl font-extrabold text-slate-900">
            {shopName || "MY LOCAL BUSINESS"}
          </h2>
          <p className="mt-1 font-mono text-xs text-slate-600">UPI: {upiId || "uikeylabs@ybl"}</p>

          {parseFloat(amount) > 0 && (
            <div className="mt-3 inline-block rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
              Pay ₹{parseFloat(amount).toLocaleString("en-IN")}
            </div>
          )}

          <div className="mx-auto my-5 inline-block rounded-xl border-2 border-slate-900 p-3">
            <img
              src={qrImgUrl}
              alt="UPI Payment QR Code"
              width={210}
              height={210}
              className="mx-auto block"
            />
          </div>

          <p className="text-xs font-medium text-slate-600">
            Scan &amp; Pay via GPay, PhonePe, Paytm, BHIM
          </p>
        </section>
      </div>
    </main>
  );
}
