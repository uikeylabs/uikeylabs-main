export type PaymentTierId =
  | "starter"
  | "growth"
  | "pro"
  | "kit"
  | "sub-starter"
  | "sub-pro"
  | "sub-business";

export type PaymentCurrency = "INR" | "USD";

export interface PricingConfigItem {
  id: PaymentTierId;
  name: string;
  category: "website" | "kit" | "subscription";
  billingType: "advance_50" | "full_onetime" | "monthly_subscription";
  totalInr: number;
  originalInr?: number;
  advanceInr: number;
  totalUsd: number;
  originalUsd?: number;
  advanceUsd: number;
  deliveryTimeline: string;
  serviceDescriptionInr: string;
  serviceDescriptionUsd: string;
  features: string[];
}

/**
 * Single source of truth for server-side payment amount calculation.
 * Client-submitted amounts are NEVER trusted.
 */
export const PRICING_CONFIG: Record<PaymentTierId, PricingConfigItem> = {
  starter: {
    id: "starter",
    name: "Starter Website Package",
    category: "website",
    billingType: "advance_50",
    totalInr: 4999,
    originalInr: 9999,
    advanceInr: 2499,
    totalUsd: 149,
    originalUsd: 249,
    advanceUsd: 75,
    deliveryTimeline: "3–4 business days",
    serviceDescriptionInr: "Website Development – Starter Package, 50% advance",
    serviceDescriptionUsd: "Website Development – Starter Package, 50% advance",
    features: [
      "1-Page mobile-first business website",
      "Direct WhatsApp inquiry & click-to-call",
      "Google Map location embed & SSL",
      "1-Year high-speed global hosting",
    ],
  },
  growth: {
    id: "growth",
    name: "Growth Website Package",
    category: "website",
    billingType: "advance_50",
    totalInr: 9999,
    originalInr: 19999,
    advanceInr: 4999,
    totalUsd: 299,
    originalUsd: 499,
    advanceUsd: 150,
    deliveryTimeline: "5–7 business days",
    serviceDescriptionInr: "Website Development – Growth Package, 50% advance",
    serviceDescriptionUsd: "Website Development – Growth Package, 50% advance",
    features: [
      "5-Page custom industry website & gallery",
      "Automated WhatsApp booking / order funnel",
      "Google Business Profile ('Near Me') setup",
      "Digital QR Standee PDF & web card",
    ],
  },
  pro: {
    id: "pro",
    name: "Pro + Local SEO Website Package",
    category: "website",
    billingType: "advance_50",
    totalInr: 14999,
    originalInr: 29999,
    advanceInr: 7499,
    totalUsd: 499,
    originalUsd: 799,
    advanceUsd: 250,
    deliveryTimeline: "7–10 business days",
    serviceDescriptionInr: "Website Development – Pro + Local SEO Package, 50% advance",
    serviceDescriptionUsd: "Website Development – Pro + Local SEO Package, 50% advance",
    features: [
      "5–8 custom pages + everything in Growth",
      "Advanced city Local SEO + JSON-LD schema",
      "Google Search Console & Analytics setup",
      "3-Month performance reports + 90-day SLA",
    ],
  },
  kit: {
    id: "kit",
    name: "Digital Starter Kit",
    category: "kit",
    billingType: "full_onetime",
    totalInr: 1999,
    advanceInr: 1999,
    totalUsd: 49,
    advanceUsd: 49,
    deliveryTimeline: "Within 48 hours",
    serviceDescriptionInr: "Digital Starter Kit – Map Pin, Mini Web Card & QR Standee PDF",
    serviceDescriptionUsd: "Digital Starter Kit – Map Pin, Mini Web Card & QR Standee PDF",
    features: [
      "Google Business Map Pin setup",
      "Hosted Mini Digital Business Card",
      "Printable Shop UPI QR Standee PDF",
    ],
  },
  "sub-starter": {
    id: "sub-starter",
    name: "Starter Software Plan (Monthly)",
    category: "subscription",
    billingType: "monthly_subscription",
    totalInr: 199,
    advanceInr: 199,
    totalUsd: 3,
    advanceUsd: 3,
    deliveryTimeline: "Within 24 hours",
    serviceDescriptionInr: "UIKEY LABS SaaS Subscription – Starter Plan (1 Month)",
    serviceDescriptionUsd: "UIKEY LABS SaaS Subscription – Starter Plan (1 Month)",
    features: [
      "1,000 monthly AI & automation credits",
      "Access to Uikey PDF Suite & QR tools",
      "Standard email support",
    ],
  },
  "sub-pro": {
    id: "sub-pro",
    name: "Pro Software Plan (Monthly)",
    category: "subscription",
    billingType: "monthly_subscription",
    totalInr: 499,
    advanceInr: 499,
    totalUsd: 7,
    advanceUsd: 7,
    deliveryTimeline: "Within 24 hours",
    serviceDescriptionInr: "UIKEY LABS SaaS Subscription – Pro Plan (1 Month)",
    serviceDescriptionUsd: "UIKEY LABS SaaS Subscription – Pro Plan (1 Month)",
    features: [
      "5,000 monthly AI & automation credits",
      "DMFlow, UikeyLeads & Uikey Voice AI access",
      "Priority email & phone support",
    ],
  },
  "sub-business": {
    id: "sub-business",
    name: "Business Suite Plan (Monthly)",
    category: "subscription",
    billingType: "monthly_subscription",
    totalInr: 999,
    advanceInr: 999,
    totalUsd: 12,
    advanceUsd: 12,
    deliveryTimeline: "Within 24 hours",
    serviceDescriptionInr: "UIKEY LABS SaaS Subscription – Business Suite (1 Month)",
    serviceDescriptionUsd: "UIKEY LABS SaaS Subscription – Business Suite (1 Month)",
    features: [
      "15,000 monthly AI & workflow credits",
      "All active UIKEY LABS software utilities",
      "Dedicated onboarding & priority SLA",
    ],
  },
};

export function resolveTier(rawTier?: string | null): PaymentTierId {
  const key = (rawTier || "").toLowerCase().trim() as PaymentTierId;
  if (key && key in PRICING_CONFIG) {
    return key;
  }
  return "growth";
}

export function resolveCurrency(rawCurrency?: string | null): PaymentCurrency {
  return (rawCurrency || "").toUpperCase().trim() === "USD" ? "USD" : "INR";
}

export function getPayableAmount(tier: PaymentTierId, currency: PaymentCurrency): {
  amount: number;
  amountSubunits: number; // paise for INR, cents for USD
  totalAmount: number;
  description: string;
} {
  const item = PRICING_CONFIG[tier];
  const amount = currency === "USD" ? item.advanceUsd : item.advanceInr;
  const totalAmount = currency === "USD" ? item.totalUsd : item.totalInr;
  const description =
    currency === "USD" ? item.serviceDescriptionUsd : item.serviceDescriptionInr;

  return {
    amount,
    amountSubunits: Math.round(amount * 100),
    totalAmount,
    description,
  };
}
