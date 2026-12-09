"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { PRICING_TIERS, SAAS_PLANS } from "@/data/site-data";
import { BUSINESS_INFO } from "@/lib/business-info";

export function PricingView() {
  const [region, setRegion] = useState<"inr" | "usd">("inr");

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <div className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
          Operated by {BUSINESS_INFO.legalName} • {BUSINESS_INFO.udyamNumber}
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Pricing &amp; Subscription Plans (INR &amp; USD)
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          All plans under UIKEY LABS are digital SaaS subscriptions/credits delivered online immediately upon payment confirmation. No physical goods are shipped.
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

      {/* SaaS Subscription & Credit Plans */}
      <section className="mt-12">
        <h2 className="text-lg font-bold text-[var(--text-primary)]">
          SaaS Subscriptions &amp; AI Credit Packs ({region === "inr" ? "India INR" : "Global USD"})
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SAAS_PLANS.map((plan) => (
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
                      Most Popular
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-[var(--text-primary)]">
                    {region === "inr" ? `₹${plan.inrPrice.toLocaleString("en-IN")}` : `$${plan.usdPrice} USD`}
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-muted)]">
                    / {plan.billingCycle} (
                    {region === "inr" ? `$${plan.usdPrice} USD` : `₹${plan.inrPrice.toLocaleString("en-IN")}`})
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">{plan.summary}</p>

                <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-muted)]">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-col gap-2">
                <Link
                  href={`/payment?plan=${plan.id}&currency=${region}`}
                  className={`inline-flex w-full items-center justify-center rounded-lg py-2.5 text-xs font-semibold transition-opacity hover:opacity-90 ${
                    plan.recommended
                      ? "bg-[var(--accent-primary)] text-white"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
                  }`}
                >
                  Buy Now / Subscribe
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Custom Web Engineering Packages */}
      <section className="mt-16 border-t border-[var(--border-subtle)] pt-12">
        <h2 className="text-lg font-bold text-[var(--text-primary)]">
          Custom Business Website Engineering ({region === "inr" ? "India Domestic INR" : "International Global USD"})
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <article
              key={tier.id}
              className="corporate-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">{tier.name}</h3>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-[var(--text-primary)]">
                    {region === "inr" ? tier.priceInr : `${tier.usdPrice} USD`}
                  </span>
                  <span className="text-xs text-[var(--text-muted)] line-through">
                    {region === "inr" ? tier.originalInr : tier.originalUsd}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {tier.summary} • {region === "inr" ? tier.advanceInr : tier.advanceUsd} booking advance
                </p>
                <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={`/payment?tier=${tier.id}&currency=${region}`}
                className="mt-6 inline-flex w-full items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                Buy Now / Proceed to Checkout
              </Link>
            </article>
          ))}
        </div>
      </section>

      <div className="corporate-card mt-12 rounded-2xl p-5 text-xs text-[var(--text-muted)]">
        <strong className="text-[var(--text-primary)]">Digital Billing &amp; Delivery Notice:</strong>{" "}
        All plans under UIKEY LABS are digital SaaS subscriptions/credits or digital engineering services delivered online immediately upon payment confirmation. No physical goods are shipped. See our{" "}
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
