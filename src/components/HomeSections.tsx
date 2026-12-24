"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  FileText,
  Lock,
  MessageCircle,
  MessageSquare,
  Mic,
  Music,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SHOW_STARTER_KIT } from "@/config/plans";
import { TRANSLATIONS } from "@/lib/i18n";
import { PRICING_CONFIG } from "@/lib/pricing-config";
import { trackEvent } from "@/lib/analytics";
import {
  DEMO_CATEGORIES,
  ECOSYSTEM_PRODUCTS,
  FEATURE_COMPARISON,
  INDUSTRY_DEMOS,
  PRICING_TIERS,
  SOFTWARE_PLANS,
  STARTER_KIT_OFFER,
  type DemoCategory,
  type ProductItem,
} from "@/data/site-data";

function ProductIcon({ kind }: { kind: ProductItem["icon"] }) {
  const cls = "h-5 w-5 text-[var(--accent-primary)]";
  switch (kind) {
    case "users":
      return <Users className={cls} />;
    case "message":
      return <MessageSquare className={cls} />;
    case "zap":
      return <Zap className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "file":
      return <FileText className={cls} />;
    case "mic":
      return <Mic className={cls} />;
    case "music":
      return <Music className={cls} />;
    case "shield":
      return <Lock className={cls} />;
  }
}

export function HomeSections() {
  const { lang, currency: pricingRegion, setCurrency: setPricingRegion, openProjectModal } = useApp();
  const t = TRANSLATIONS[lang];
  const [activeCategory, setActiveCategory] = useState<"All" | DemoCategory>("All");
  const [compareOpen, setCompareOpen] = useState(false);

  // Quick Home Enquiry Form state
  const enquiryStartedAtRef = useRef<number>(Date.now());
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqTier, setInqTier] = useState<"starter" | "growth" | "pro">("growth");
  const [inqNote, setInqNote] = useState("");
  const [inqSubmitting, setInqSubmitting] = useState(false);
  const [inqStatus, setInqStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const selectedTierPriceLabel =
    pricingRegion === "inr"
      ? `₹${PRICING_CONFIG[inqTier].totalInr.toLocaleString("en-IN")}`
      : `$${PRICING_CONFIG[inqTier].totalUsd} USD`;

  const quickInqPkgText = `${PRICING_CONFIG[inqTier].name} (${selectedTierPriceLabel})`;

  useEffect(() => {
    setInqStatus(null);
  }, [pricingRegion]);

  async function handleQuickEnquiry(e: React.FormEvent) {
    e.preventDefault();
    if (inqSubmitting) return;
    setInqSubmitting(true);
    setInqStatus(null);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: inqName.trim(),
          phone: inqPhone.trim(),
          packageInterest: quickInqPkgText,
          message: inqNote.trim(),
          formStartedAt: enquiryStartedAtRef.current,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setInqStatus({ type: "err", text: json.error || "Enquiry submit nahi ho paayi. Dobara try karein." });
      } else {
        setInqStatus({ type: "ok", text: "Shukriya! Aapki enquiry mil gayi hai — hum jald WhatsApp/Call par contact karenge." });
        setInqName("");
        setInqPhone("");
        setInqNote("");
      }
    } catch {
      setInqStatus({ type: "err", text: "Network error. Aap seedha WhatsApp button se bhi message kar sakte hain." });
    } finally {
      setInqSubmitting(false);
    }
  }

  const visibleDemos =
    activeCategory === "All"
      ? INDUSTRY_DEMOS
      : INDUSTRY_DEMOS.filter((d) => d.category === activeCategory);

  return (
    <main>
      {/* 1. HERO SECTION */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1 text-xs font-medium text-[var(--text-muted)]">
            {t.heroBadge}
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            {t.heroTitle}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {t.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={ECOSYSTEM_PRODUCTS.length > 0 ? "#products" : "#demos"}
              onClick={() => trackEvent("cta_explore_products")}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <span>{ECOSYSTEM_PRODUCTS.length > 0 ? "Explore Products" : t.heroExploreDemos}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/pricing"
              onClick={() => trackEvent("cta_view_packages")}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
            >
              {t.heroViewPackages}
            </Link>
            <a
              href={`https://wa.me/918770912734?text=${encodeURIComponent(
                pricingRegion === "inr"
                  ? "Hello UIKEY LABS! Mujhe apne business ke liye website banwani hai (India INR)."
                  : "Hello UIKEY LABS! I would like to get a website built for my business (International USD)."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("cta_whatsapp_hero")}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-[var(--border-subtle)] pt-8 text-xs font-medium text-[var(--text-muted)]">
            <span>{t.trust1}</span>
            <span>{t.trust2}</span>
            <span>{t.trust3}</span>
          </div>
        </div>
      </section>

      {/* 2. UIKEY LABS PRODUCT ECOSYSTEM (Rendered only for ready products) */}
      {ECOSYSTEM_PRODUCTS.length > 0 && (
        <section id="products" className="scroll-mt-20 border-t border-[var(--border-subtle)] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Product Ecosystem
              </h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Focused SaaS products and zero-upload browser utilities engineered by UIKEY LABS.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ECOSYSTEM_PRODUCTS.map((product) => (
                <article
                  key={product.id}
                  className="corporate-card flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
                        <ProductIcon kind={product.icon} />
                      </div>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-muted)]">{product.description}</p>
                  </div>
                  <Link
                    href={product.href}
                    onClick={() => trackEvent("product_request_access", product.id)}
                    className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    View Details <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. INTERACTIVE 9 INDUSTRY DEMOS (Tabbed Filter — No Long Scroll) */}
      <section id="demos" className="scroll-mt-20 border-t border-[var(--border-subtle)] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {t.demosHeading}
              </h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                {t.demosSubheading}
              </p>
            </div>
            <div
              className="inline-flex self-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 sm:self-auto"
              role="group"
              aria-label="Select Demo Currency"
            >
              <button
                type="button"
                onClick={() => setPricingRegion("inr")}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  pricingRegion === "inr"
                    ? "bg-[var(--accent-primary)] text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                India (INR ₹)
              </button>
              <button
                type="button"
                onClick={() => setPricingRegion("usd")}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  pricingRegion === "usd"
                    ? "bg-[var(--accent-primary)] text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                International (USD $)
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Industry Categories">
            {(["All", ...DEMO_CATEGORIES] as const).map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[var(--accent-primary)] text-white"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {category === "All" ? `All (${INDUSTRY_DEMOS.length})` : category}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleDemos.map((demo) => {
              const tierCfg = PRICING_CONFIG[demo.packageHint];
              const displayPrice =
                pricingRegion === "inr"
                  ? `₹${tierCfg.totalInr.toLocaleString("en-IN")}`
                  : `$${tierCfg.totalUsd} USD`;
              return (
              <article
                key={demo.id}
                className="corporate-card flex flex-col justify-between overflow-hidden rounded-2xl"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-slate-100 dark:bg-slate-900">
                    <img
                      src={demo.image}
                      alt={demo.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                        {demo.category}
                      </span>
                      <span className="rounded-md bg-[var(--bg-surface)] px-2 py-0.5 text-xs font-bold text-[var(--text-primary)]">
                        {displayPrice}
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-bold text-[var(--text-primary)]">
                      {demo.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-muted)]">{demo.subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 border-t border-[var(--border-subtle)] px-5 py-3.5">
                  <a
                    href={demo.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    href={`/payment?tier=${demo.packageHint}&currency=${pricingRegion}`}
                    className="inline-flex flex-1 items-center justify-center rounded-lg bg-[var(--accent-primary)] px-3 py-2 text-xs font-semibold text-white hover:opacity-90"
                  >
                    Book ({displayPrice})
                  </Link>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SOFTWARE SUBSCRIPTION PLANS & WEBSITE PACKAGES */}
      <section id="pricing" className="scroll-mt-20 border-t border-[var(--border-subtle)] py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {SOFTWARE_PLANS.length > 0 && (
            <div className="mb-20">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  Software Subscription Plans ({pricingRegion === "inr" ? "India INR" : "International USD"})
                </h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  Transparent monthly {pricingRegion === "inr" ? "INR" : "USD"} subscriptions for UIKEY LABS AI &amp; browser software utilities.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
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
                            Popular
                          </span>
                        )}
                      </div>
                      <div className="mt-4 flex items-baseline gap-1.5">
                        <span className="text-3xl font-extrabold text-[var(--text-primary)]">
                          {pricingRegion === "inr" ? plan.priceInr : `${plan.usdPrice} USD`}
                        </span>
                        <span className="text-sm font-medium text-[var(--text-muted)]">
                          {plan.period}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">{plan.summary}</p>
                      <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-muted)]">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href={`/payment?plan=${plan.id}&currency=${pricingRegion}`}
                      className={`mt-6 inline-flex w-full items-center justify-center rounded-lg py-2.5 text-xs font-semibold transition-opacity hover:opacity-90 ${
                        plan.recommended
                          ? "bg-[var(--accent-primary)] text-white"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
                      }`}
                    >
                      Get Started
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          )}

          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Transparent Website Packages ({pricingRegion === "inr" ? "India INR" : "International USD"})
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Transparent regional pricing for India (INR) &amp; International clients (USD). Start with a 50% booking advance.
            </p>
            <div
              className="mt-5 inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
              role="group"
              aria-label="Select Region Currency"
            >
              <button
                type="button"
                onClick={() => setPricingRegion("inr")}
                className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                  pricingRegion === "inr"
                    ? "bg-[var(--accent-primary)] text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                India (INR ₹)
              </button>
              <button
                type="button"
                onClick={() => setPricingRegion("usd")}
                className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                  pricingRegion === "usd"
                    ? "bg-[var(--accent-primary)] text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                International (USD $)
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRICING_TIERS.map((tier) => {
              const cfg = PRICING_CONFIG[tier.id];
              const balanceInr = cfg.totalInr - cfg.advanceInr;
              const balanceUsd = cfg.totalUsd - cfg.advanceUsd;
              return (
              <article
                key={tier.id}
                className={`corporate-card flex flex-col justify-between rounded-2xl p-6 ${
                  tier.recommended
                    ? "ring-2 ring-[var(--accent-primary)]"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">{tier.name}</h3>
                    {tier.badge && (
                      <span className="rounded-full bg-[var(--accent-primary)]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-primary)]">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline gap-2">
                    <span className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                      {pricingRegion === "inr" ? tier.priceInr : `${tier.usdPrice} USD`}
                    </span>
                    {(pricingRegion === "inr" ? tier.originalInr : tier.originalUsd) && (
                      <span className="text-base font-medium text-[var(--text-muted)] line-through">
                        {pricingRegion === "inr" ? tier.originalInr : tier.originalUsd}
                      </span>
                    )}
                    {tier.discountBadge && (
                      <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        {tier.discountBadge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                    {tier.summary}
                  </p>

                  {/* Separate Payment Breakdown */}
                  <div className="mt-4 space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-[var(--text-muted)]">{t.payNowLabel}</span>
                      <span className="font-bold text-[var(--accent-primary)]">
                        {pricingRegion === "inr" ? tier.advanceInr : `${tier.advanceUsd} USD`}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[var(--text-muted)]">{t.balanceLabel}</span>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {pricingRegion === "inr"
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

                  <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-5 text-sm text-[var(--text-muted)]">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => openProjectModal(tier.id)}
                    className={`w-full rounded-lg py-2.5 text-xs font-semibold transition-opacity hover:opacity-90 ${
                      tier.recommended
                        ? "bg-[var(--accent-primary)] text-white"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
                    }`}
                  >
                    Start {tier.name} Project
                  </button>
                  <Link
                    href={`/payment?tier=${tier.id}&currency=${pricingRegion}`}
                    className="text-center text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    Pay Advance via Checkout →
                  </Link>
                </div>
              </article>
              );
            })}
          </div>

          {/* Collapsible Feature Comparison Table */}
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setCompareOpen((v) => !v)}
              aria-expanded={compareOpen}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              <span>Compare All Features</span>
              {compareOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>

          {compareOpen && (
            <div className="mt-6 overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <table className="w-full min-w-[540px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                    <th className="px-4 py-3 font-semibold">Deliverable</th>
                    <th className="px-4 py-3 font-semibold">
                      Starter ({pricingRegion === "inr" ? "₹4,999" : "$149 USD"})
                    </th>
                    <th className="px-4 py-3 font-semibold">
                      Growth ({pricingRegion === "inr" ? "₹9,999" : "$299 USD"})
                    </th>
                    <th className="px-4 py-3 font-semibold">
                      Pro + SEO ({pricingRegion === "inr" ? "₹14,999" : "$499 USD"})
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-primary)]">
                  {FEATURE_COMPARISON.map((row) => (
                    <tr key={row.feature}>
                      <td className="px-4 py-3 font-medium">{row.feature}</td>
                      <td className="px-4 py-3 text-[var(--text-muted)]">{row.starter}</td>
                      <td className="px-4 py-3 font-semibold">{row.growth}</td>
                      <td className="px-4 py-3 text-[var(--text-muted)]">{row.pro}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Consistent Digital Starter Kit Bar */}
          {SHOW_STARTER_KIT && (
            <div className="corporate-card mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  {STARTER_KIT_OFFER.name} —{" "}
                  {pricingRegion === "inr" ? STARTER_KIT_OFFER.inrPrice : `${STARTER_KIT_OFFER.usdPrice} USD`}
                </span>
                <h3 className="mt-1 text-base font-bold text-[var(--text-primary)]">
                  {STARTER_KIT_OFFER.summary}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-muted)]">{STARTER_KIT_OFFER.note}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Link
                  href={`/payment?tier=kit&currency=${pricingRegion}`}
                  className="rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                >
                  Book {pricingRegion === "inr" ? STARTER_KIT_OFFER.inrPrice : STARTER_KIT_OFFER.usdPrice} Kit
                </Link>
                <Link
                  href="/merchant-qr"
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
                >
                  Free QR Tool
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. ABOUT US & REAL BROWSER TOOLS SCREENSHOTS */}
      <section id="about" className="scroll-mt-20 border-t border-[var(--border-subtle)] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {t.aboutHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {t.aboutSubheading}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/about"
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                Read About Us →
              </Link>
              <Link
                href="/contact"
                className="rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
              >
                Contact Support Desk
              </Link>
            </div>
          </div>

          <div className="mt-14">
            <div className="mb-8 text-center">
              <h3 className="text-xl font-bold text-[var(--text-primary)]">{t.toolsHeading}</h3>
              <p className="mt-1.5 text-xs text-[var(--text-muted)]">{t.toolsSubheading}</p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <article className="corporate-card overflow-hidden rounded-2xl">
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-slate-950">
                  <img
                    src="/tool-merchant-qr.png"
                    alt="Shop UPI QR Standee Maker screenshot"
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 p-5">
                  <div>
                    <h4 className="text-base font-bold text-[var(--text-primary)]">
                      Shop UPI QR Standee Maker
                    </h4>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      Free browser-based printable UPI QR counter standee generator.
                    </p>
                  </div>
                  <Link
                    href="/merchant-qr"
                    className="shrink-0 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
                  >
                    Open Tool →
                  </Link>
                </div>
              </article>

              <article className="corporate-card overflow-hidden rounded-2xl">
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-slate-950">
                  <img
                    src="/tool-quote.png"
                    alt="Official Quotation PDF Tool screenshot"
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 p-5">
                  <div>
                    <h4 className="text-base font-bold text-[var(--text-primary)]">
                      Official Quotation PDF Tool
                    </h4>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {pricingRegion === "inr"
                        ? "Generate printable A4 project quotes with INR UPI booking QR."
                        : "Generate printable A4 project quotes with USD PayPal checkout QR."}
                    </p>
                  </div>
                  <Link
                    href="/quote"
                    className="shrink-0 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
                  >
                    Open Tool →
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 5B. QUICK ENQUIRY FORM & DIRECT WHATSAPP */}
      <section id="quick-enquiry" className="scroll-mt-20 border-t border-[var(--border-subtle)] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="corporate-card rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-5 space-y-3">
                <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  Fast Callback • 15 Min Response
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  Quick Website Enquiry
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-muted)]">
                  Apna naam aur WhatsApp number chhodein — hum aapke business ke hisaab se demo link aur exact estimate bhej denge.
                </p>
                <a
                  href={`https://wa.me/918770912734?text=${encodeURIComponent(
                    pricingRegion === "inr"
                      ? `Hello UIKEY LABS! Mujhe ${quickInqPkgText} website package ki details chahiye.`
                      : `Hello UIKEY LABS! I would like details for the ${quickInqPkgText} package.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Direct WhatsApp Chat (+91 8770912734)</span>
                </a>
              </div>

              <form onSubmit={handleQuickEnquiry} className="md:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="homeInqName" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                    Aapka Naam *
                  </label>
                  <input
                    id="homeInqName"
                    type="text"
                    required
                    minLength={3}
                    value={inqName}
                    onChange={(e) => setInqName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="homeInqPhone" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                    Mobile / WhatsApp *
                  </label>
                  <input
                    id="homeInqPhone"
                    type="tel"
                    required
                    value={inqPhone}
                    onChange={(e) => setInqPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="homeInqPkg" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                    Website Package
                  </label>
                  <select
                    id="homeInqPkg"
                    value={inqTier}
                    onChange={(e) => setInqTier(e.target.value as "starter" | "growth" | "pro")}
                    className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  >
                    <option value="starter">
                      Starter (
                      {pricingRegion === "inr"
                        ? `₹${PRICING_CONFIG.starter.totalInr.toLocaleString("en-IN")}`
                        : `$${PRICING_CONFIG.starter.totalUsd} USD`}
                      )
                    </option>
                    <option value="growth">
                      Growth (
                      {pricingRegion === "inr"
                        ? `₹${PRICING_CONFIG.growth.totalInr.toLocaleString("en-IN")}`
                        : `$${PRICING_CONFIG.growth.totalUsd} USD`}
                      )
                    </option>
                    <option value="pro">
                      Pro + Local SEO (
                      {pricingRegion === "inr"
                        ? `₹${PRICING_CONFIG.pro.totalInr.toLocaleString("en-IN")}`
                        : `$${PRICING_CONFIG.pro.totalUsd} USD`}
                      )
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor="homeInqNote" className="mb-1 block text-xs font-semibold text-[var(--text-primary)]">
                    Business / City (Optional)
                  </label>
                  <input
                    id="homeInqNote"
                    type="text"
                    value={inqNote}
                    onChange={(e) => setInqNote(e.target.value)}
                    placeholder="e.g. Clinic in Bhopal"
                    className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2 pt-1">
                  <button
                    type="submit"
                    disabled={inqSubmitting}
                    className="w-full rounded-lg bg-[var(--accent-primary)] py-2.5 text-xs sm:text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    {inqSubmitting ? "Submitting..." : "Send Quick Enquiry →"}
                  </button>
                  {inqStatus && (
                    <p
                      className={`mt-2 text-xs font-medium ${
                        inqStatus.type === "ok"
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-rose-600 dark:text-rose-400"
                      }`}
                    >
                      {inqStatus.text}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS (Matches Homepage FAQPage JSON-LD) */}
      <section id="faq" className="border-t border-[var(--border-subtle)] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 space-y-4">
            <article className="corporate-card rounded-2xl p-5">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                What is UIKEY LABS and what services does it provide?
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                UIKEY LABS (UDYAM-MP-08-0052240) is an AI Software and Web Engineering Lab in India that builds high-speed business websites, AI automation workflows (UikeyLeads, DMFlow, UikeyPulse, Uikey Studio), and privacy-first browser utilities.
              </p>
            </article>
            <article className="corporate-card rounded-2xl p-5">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                Is Uikey PDF Suite free and safe for sensitive documents?
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                Yes. Uikey PDF Suite is privacy-first: PDF merging, splitting, compressing, and conversion run locally inside your browser with zero server uploads.
              </p>
            </article>
            <article className="corporate-card rounded-2xl p-5">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                What can I do with Uikey Voice AI?
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                Uikey Voice AI is a multi-language AI voice studio for generating natural-sounding voiceovers and audio narration across Indian and global languages.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
