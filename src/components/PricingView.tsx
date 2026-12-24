"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SHOW_STARTER_KIT } from "@/config/plans";
import { PRICING_TIERS, SOFTWARE_PLANS, STARTER_KIT_OFFER } from "@/data/site-data";
import { BUSINESS_INFO } from "@/lib/business-info";
import { TRANSLATIONS } from "@/lib/i18n";
import { PRICING_CONFIG } from "@/lib/pricing-config";

export function PricingView() {
  const { lang } = useApp();
  const t = TRANSLATIONS[lang];
  const [region, setRegion] = useState<"inr" | "usd">("inr");

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <div className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
          Operated by {BUSINESS_INFO.legalName} • {BUSINESS_INFO.udyamNumber}
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Pricing &amp; Packages ({region === "inr" ? "India INR" : "International USD"})
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          All plans under UIKEY LABS are digital services delivered online upon payment confirmation. No physical goods are shipped and there are <strong>no hidden charges</strong> — final total and 50% booking advance are shown upfront.
        </p>

        {/* Region / Currency Toggle */}
        <div
          className="mt-6 inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
          role="group"
          aria-label="Select Billing Region and Currency"
        >
          <button
            type="button"
            onClick={() => setRegion("inr")}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              region === "inr"
                ? "bg-[var(--accent-primary)] text-white"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            India (INR ₹)
          </button>
          <button
            type="button"
            onClick={() => setRegion("usd")}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              region === "usd"
                ? "bg-[var(--accent-primary)] text-white"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            International (USD $)
          </button>
        </div>
      </div>

      {/* Software Subscription Plans (Rendered only when visible=true in config/plans.ts) */}
      {SOFTWARE_PLANS.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 text-lg font-bold text-[var(--text-primary)]">
            Software Subscription Plans ({region === "inr" ? "INR ₹" : "USD $"})
          </h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SOFTWARE_PLANS.map((plan) => (
              <article
                key={plan.id}
                className={`corporate-card flex flex-col justify-between rounded-2xl p-6 ${
                  plan.recommended ? "ring-2 ring-[var(--accent-primary)]" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">{plan.name}</h3>
                    {plan.recommended && (
                      <span className="rounded-full bg-[var(--accent-primary)]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-primary)]">
                        Recommended
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-3xl font-extrabold text-[var(--text-primary)]">
                      {region === "inr" ? plan.priceInr : `${plan.usdPrice} USD`}
                    </span>
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {plan.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{plan.summary}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-muted)]">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/payment?plan=${plan.id}&currency=${region}`}
                  className={`mt-7 inline-flex w-full items-center justify-center rounded-lg py-2.5 text-xs font-semibold transition-opacity hover:opacity-90 ${
                    plan.recommended
                      ? "bg-[var(--accent-primary)] text-white"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
                  }`}
                >
                  Subscribe / Get Started
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 3 Core Website Packages */}
      <section className="mt-14 border-t border-[var(--border-subtle)] pt-12">
        <h2 className="mb-5 text-lg font-bold text-[var(--text-primary)]">
          Website Engineering Packages
        </h2>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const cfg = PRICING_CONFIG[tier.id];
            const balanceInr = cfg.totalInr - cfg.advanceInr;
            const balanceUsd = cfg.totalUsd - cfg.advanceUsd;
            return (
            <article
              key={tier.id}
              className={`corporate-card flex flex-col justify-between rounded-2xl p-6 ${
                tier.recommended ? "ring-2 ring-[var(--accent-primary)]" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-[var(--text-primary)]">{tier.name}</h2>
                  {tier.badge && (
                    <span className="rounded-full bg-[var(--accent-primary)]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-primary)]">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-[var(--text-primary)]">
                    {region === "inr" ? tier.priceInr : `${tier.usdPrice} USD`}
                  </span>
                  {(region === "inr" ? tier.originalInr : tier.originalUsd) && (
                    <span className="text-base font-medium text-[var(--text-muted)] line-through">
                      {region === "inr" ? tier.originalInr : tier.originalUsd}
                    </span>
                  )}
                  {tier.discountBadge && (
                    <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      {tier.discountBadge}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {tier.summary}
                </p>

                <div className="mt-4 space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--text-muted)]">{t.payNowLabel}</span>
                    <span className="font-bold text-[var(--accent-primary)]">
                      {region === "inr" ? tier.advanceInr : `${tier.advanceUsd} USD`}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--text-muted)]">{t.balanceLabel}</span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {region === "inr"
                        ? `₹${balanceInr.toLocaleString("en-IN")}`
                        : `$${balanceUsd} USD`}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 border-t border-[var(--border-subtle)] pt-1.5">
                    <span className="text-[var(--text-muted)]">{t.deliveryLabel}</span>
                    <span className="font-medium text-[var(--text-primary)]">
                      {cfg.deliveryTimeline}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-muted)]">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/payment?tier=${tier.id}&currency=${region}`}
                className={`mt-7 inline-flex w-full items-center justify-center rounded-lg py-2.5 text-xs font-semibold transition-opacity hover:opacity-90 ${
                  tier.recommended
                    ? "bg-[var(--accent-primary)] text-white"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
                }`}
              >
                Buy Now / Proceed to Checkout
              </Link>
            </article>
            );
          })}
        </div>
      </section>

      {/* Digital Starter Kit Offer (Gated by STARTER_KIT_CONFIG.visible) */}
      {SHOW_STARTER_KIT && (
        <section className="corporate-card mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              {STARTER_KIT_OFFER.name} — {region === "inr" ? STARTER_KIT_OFFER.inrPrice : `${STARTER_KIT_OFFER.usdPrice} USD`}
            </span>
            <h2 className="mt-1 text-base font-bold text-[var(--text-primary)]">
              {STARTER_KIT_OFFER.summary}
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">{STARTER_KIT_OFFER.note}</p>
          </div>
          <Link
            href={`/payment?tier=kit&currency=${region}`}
            className="shrink-0 rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-white hover:opacity-90"
          >
            Book {region === "inr" ? STARTER_KIT_OFFER.inrPrice : STARTER_KIT_OFFER.usdPrice} Kit
          </Link>
        </section>
      )}

      <div className="corporate-card mt-8 rounded-2xl p-5 text-xs text-[var(--text-muted)]">
        <strong className="text-[var(--text-primary)]">Digital Billing &amp; Delivery Notice:</strong>{" "}
        All plans under UIKEY LABS are digital services delivered online upon payment confirmation. No physical goods are shipped. See our{" "}
        <Link href="/refund-policy" className="font-semibold text-[var(--accent-primary)] hover:underline">
          Refund &amp; Cancellation Policy
        </Link>{" "}
        or contact{" "}
        <a href={BUSINESS_INFO.emailHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
          {BUSINESS_INFO.email}
        </a>
        .
      </div>
    </main>
  );
}
