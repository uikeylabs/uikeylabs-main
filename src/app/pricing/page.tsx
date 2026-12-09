import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PRICING_TIERS, SAAS_PLANS } from "@/data/site-data";
import { BUSINESS_INFO } from "@/lib/business-info";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent INR (₹) and USD ($) SaaS subscription plans, credit packs, and web engineering packages by UIKEY LABS.",
  alternates: { canonical: "https://uikeylabs.com/pricing" },
};

export default function PricingPage() {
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
      </div>

      {/* SaaS Subscription & Credit Plans */}
      <section className="mt-12">
        <h2 className="text-lg font-bold text-[var(--text-primary)]">
          SaaS Subscriptions &amp; AI Credit Packs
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
                    ₹{plan.inrPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-sm font-semibold text-[var(--text-muted)]">
                    / ${plan.usdPrice} USD • {plan.billingCycle}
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
                  href={`/payment?plan=${plan.id}`}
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
          Custom Business Website Engineering Packages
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
                    {tier.priceInr}
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-muted)]">
                    / {tier.usdPrice} USD
                  </span>
                  <span className="text-xs text-[var(--text-muted)] line-through">
                    {tier.originalInr}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {tier.summary} • {tier.advanceInr} booking advance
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
                href={`/payment?tier=${tier.id}`}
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
