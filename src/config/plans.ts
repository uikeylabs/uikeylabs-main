export interface SoftwarePlanConfig {
  id: "sub-starter" | "sub-pro" | "sub-business";
  name: string;
  priceInrNum: number;
  priceInr: string;
  period: string;
  usdPriceNum: number;
  usdPrice: string;
  summary: string;
  features: string[];
  recommended?: boolean;
  /**
   * Set visible=true ONLY when self-serve software subscriptions are ready for public sale.
   */
  visible: boolean;
  missingForLaunch: string;
}

export const ALL_SOFTWARE_PLANS: SoftwarePlanConfig[] = [
  {
    id: "sub-starter",
    name: "Starter Plan",
    priceInrNum: 199,
    priceInr: "₹199",
    period: "/mo",
    usdPriceNum: 3,
    usdPrice: "$3",
    summary: "Essential browser utilities & starter automation credits.",
    features: [
      "1,000 monthly utility & automation credits",
      "Access to Uikey PDF Suite & QR tools",
      "Standard email support (support@uikeylabs.com)",
      "Onboarding within 24 hours",
    ],
    visible: false,
    missingForLaunch: "Self-serve SaaS dashboard, credit ledger, and subscription renewal webhooks.",
  },
  {
    id: "sub-pro",
    name: "Pro Plan",
    priceInrNum: 499,
    priceInr: "₹499",
    period: "/mo",
    usdPriceNum: 7,
    usdPrice: "$7",
    summary: "For growing teams using DMFlow, UikeyLeads & Voice AI.",
    recommended: true,
    features: [
      "5,000 monthly AI & automation credits",
      "DMFlow, UikeyLeads & Uikey Voice AI access",
      "Priority email & phone support",
      "Onboarding within 24 hours",
    ],
    visible: false,
    missingForLaunch: "Self-serve SaaS dashboard, credit ledger, and subscription renewal webhooks.",
  },
  {
    id: "sub-business",
    name: "Business Suite",
    priceInrNum: 999,
    priceInr: "₹999",
    period: "/mo",
    usdPriceNum: 12,
    usdPrice: "$12",
    summary: "Full UIKEY LABS software suite for agencies & studios.",
    features: [
      "15,000 monthly AI & workflow credits",
      "All active UIKEY LABS software utilities",
      "Webhook & scheduled workflow support",
      "Dedicated onboarding & priority SLA",
    ],
    visible: false,
    missingForLaunch: "Self-serve SaaS dashboard, credit ledger, and multi-seat team billing.",
  },
];

export const VISIBLE_SOFTWARE_PLANS = ALL_SOFTWARE_PLANS.filter((p) => p.visible);

export const STARTER_KIT_CONFIG = {
  id: "kit" as const,
  name: "Digital Starter Kit",
  inrPrice: "₹1,999",
  usdPrice: "$49",
  visible: false,
};

export const SHOW_STARTER_KIT = STARTER_KIT_CONFIG.visible;
