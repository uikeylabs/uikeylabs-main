export interface ProductItem {
  id: string;
  name: string;
  description: string;
  status: "Available on Request" | "Launching Soon";
  icon: "users" | "message" | "zap" | "sparkles" | "file" | "mic" | "music" | "shield";
}

export const NAVBAR_PRODUCTS = [
  { name: "DMFlow", href: "/#products", tag: "Available on Request" },
  { name: "UikeyLeads", href: "/#products", tag: "Available on Request" },
  { name: "UikeyPulse", href: "/#products", tag: "Available on Request" },
  { name: "Uikey Voice AI", href: "/#products", tag: "Available on Request" },
  { name: "Uikey PDF Suite", href: "/#products", tag: "Available on Request" },
  { name: "Uikey AI Studio", href: "/#products", tag: "Launching Soon" },
  { name: "Uikey Sync", href: "/#products", tag: "Launching Soon" },
  { name: "Uikey Vault", href: "/#products", tag: "Launching Soon" },
];

export const ECOSYSTEM_PRODUCTS: ProductItem[] = [
  {
    id: "dmflow",
    name: "DMFlow",
    description: "Multi-platform AI Direct-Message & Comment Automation for Instagram & Facebook.",
    status: "Available on Request",
    icon: "message",
  },
  {
    id: "uikeyleads",
    name: "UikeyLeads",
    description: "B2B & Local Business Lead Generation Engine with Online Booking.",
    status: "Available on Request",
    icon: "users",
  },
  {
    id: "uikeypulse",
    name: "UikeyPulse",
    description: "Automated Workflows, Webhook Triggers & Cron Job Scheduling.",
    status: "Available on Request",
    icon: "zap",
  },
  {
    id: "uikeyvoice",
    name: "Uikey Voice AI",
    description: "Multi-Language AI Text-to-Speech & Natural Voice Studio.",
    status: "Available on Request",
    icon: "mic",
  },
  {
    id: "uikeypdf",
    name: "Uikey PDF Suite",
    description: "Zero-Upload, Browser-Based Privacy-First PDF Editor & Utilities.",
    status: "Available on Request",
    icon: "file",
  },
  {
    id: "uikeystudio",
    name: "Uikey AI Studio",
    description: "AI Creative Media, Image & Visual Production Studio.",
    status: "Launching Soon",
    icon: "sparkles",
  },
  {
    id: "uikeysync",
    name: "Uikey Sync",
    description: "AI Song & Audio to Time-Synced SRT / LRC Subtitle Generator.",
    status: "Launching Soon",
    icon: "music",
  },
  {
    id: "uikeyvault",
    name: "Uikey Vault",
    description: "Secure Cloud Storage & Digital Asset Vault.",
    status: "Launching Soon",
    icon: "shield",
  },
];

export interface SoftwareSubscriptionPlan {
  id: "sub-starter" | "sub-pro" | "sub-business";
  name: string;
  priceInr: string;
  period: string;
  usdPrice: string;
  summary: string;
  features: string[];
  recommended?: boolean;
}

export const SOFTWARE_PLANS: SoftwareSubscriptionPlan[] = [
  {
    id: "sub-starter",
    name: "Starter Plan",
    priceInr: "₹199",
    period: "/mo",
    usdPrice: "$3",
    summary: "Essential browser utilities & starter automation credits.",
    features: [
      "1,000 monthly utility & automation credits",
      "Access to Uikey PDF Suite & QR tools",
      "Standard email support (support@uikeylabs.com)",
      "Onboarding within 24 hours (Available on Request)",
    ],
  },
  {
    id: "sub-pro",
    name: "Pro Plan",
    priceInr: "₹499",
    period: "/mo",
    usdPrice: "$7",
    summary: "For growing teams using DMFlow, UikeyLeads & Voice AI (Available on Request).",
    recommended: true,
    features: [
      "5,000 monthly AI & automation credits",
      "DMFlow, UikeyLeads & Uikey Voice AI access",
      "Priority email & phone support",
      "Onboarding within 24 hours (Available on Request)",
    ],
  },
  {
    id: "sub-business",
    name: "Business Suite",
    priceInr: "₹999",
    period: "/mo",
    usdPrice: "$12",
    summary: "Full UIKEY LABS software suite for agencies & studios.",
    features: [
      "15,000 monthly AI & workflow credits",
      "All active UIKEY LABS software utilities",
      "Webhook & scheduled workflow support",
      "Dedicated onboarding & priority SLA",
    ],
  },
];

export type DemoCategory =
  | "Healthcare"
  | "Education"
  | "Food & Retail"
  | "Real Estate"
  | "Salon & Weddings";

export interface IndustryDemo {
  id: string;
  category: DemoCategory;
  title: string;
  subtitle: string;
  demoUrl: string;
  image: string;
  packageHint: "starter" | "growth" | "pro";
}

export const DEMO_CATEGORIES: DemoCategory[] = [
  "Healthcare",
  "Education",
  "Food & Retail",
  "Real Estate",
  "Salon & Weddings",
];

export const INDUSTRY_DEMOS: IndustryDemo[] = [
  {
    id: "doctor",
    category: "Healthcare",
    title: "Doctor Clinic & Hospital OPD",
    subtitle: "Slot-based OPD token booking & WhatsApp patient desk.",
    demoUrl: "/demos/doctor.html",
    image: "/doctor-demo.webp",
    packageHint: "growth",
  },
  {
    id: "school",
    category: "Education",
    title: "School, College & Coaching",
    subtitle: "Admission inquiry funnel, fee structure & topper showcase.",
    demoUrl: "/demos/school.html",
    image: "/school-demo.webp",
    packageHint: "growth",
  },
  {
    id: "cafe",
    category: "Food & Retail",
    title: "Cafe, Restaurant & Bakery",
    subtitle: "Zero-commission QR menu with direct WhatsApp ordering.",
    demoUrl: "/demos/cafe.html",
    image: "/cafe-demo.webp",
    packageHint: "growth",
  },
  {
    id: "retail",
    category: "Food & Retail",
    title: "Supermarket, Kirana & Showroom",
    subtitle: "Searchable product catalog with local WhatsApp cart.",
    demoUrl: "/demos/retail.html",
    image: "/retail-demo.webp",
    packageHint: "growth",
  },
  {
    id: "realestate",
    category: "Real Estate",
    title: "Real Estate Builder & Property",
    subtitle: "Plot/flat inventory, RERA specs & site-visit scheduling.",
    demoUrl: "/demos/realestate.html",
    image: "/realestate-demo.webp",
    packageHint: "pro",
  },
  {
    id: "law",
    category: "Real Estate",
    title: "Advocate, Law Firm & CA Office",
    subtitle: "Practice areas, GST/ITR advisory & consultation booking.",
    demoUrl: "/demos/law.html",
    image: "/law-demo.webp",
    packageHint: "starter",
  },
  {
    id: "salon",
    category: "Salon & Weddings",
    title: "Luxury Salon, Bridal & Spa",
    subtitle: "Bridal rate cards, portfolio gallery & appointment slots.",
    demoUrl: "/demos/salon.html",
    image: "/salon-demo.webp",
    packageHint: "growth",
  },
  {
    id: "gym",
    category: "Salon & Weddings",
    title: "Gym, CrossFit & Yoga Club",
    subtitle: "Membership tiers, trainer profiles & free trial pass.",
    demoUrl: "/demos/gym.html",
    image: "/gym-demo.webp",
    packageHint: "starter",
  },
  {
    id: "wedding",
    category: "Salon & Weddings",
    title: "Wedding Studio & Event Planner",
    subtitle: "Visual lookbook, package tiers & wedding date inquiry.",
    demoUrl: "/demos/wedding.html",
    image: "/wedding-demo.webp",
    packageHint: "pro",
  },
];

export interface PricingTier {
  id: "starter" | "growth" | "pro";
  name: string;
  badge?: string;
  priceInr: string;
  advanceInr: string;
  usdPrice: string;
  advanceUsd: string;
  summary: string;
  features: string[];
  recommended?: boolean;
}

import { PRICING_CONFIG } from "@/lib/pricing-config";

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    priceInr: `₹${PRICING_CONFIG.starter.totalInr.toLocaleString("en-IN")}`,
    advanceInr: `₹${PRICING_CONFIG.starter.advanceInr.toLocaleString("en-IN")}`,
    usdPrice: `$${PRICING_CONFIG.starter.totalUsd}`,
    advanceUsd: `$${PRICING_CONFIG.starter.advanceUsd}`,
    summary: "1-Page Site + WhatsApp Funnel",
    features: [
      "1-Page mobile-first business website",
      "Direct WhatsApp inquiry & click-to-call",
      "Google Map location embed & SSL",
      "1-Year high-speed global hosting",
      "3–4 business days digital delivery",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    badge: "Recommended",
    priceInr: `₹${PRICING_CONFIG.growth.totalInr.toLocaleString("en-IN")}`,
    advanceInr: `₹${PRICING_CONFIG.growth.advanceInr.toLocaleString("en-IN")}`,
    usdPrice: `$${PRICING_CONFIG.growth.totalUsd}`,
    advanceUsd: `$${PRICING_CONFIG.growth.advanceUsd}`,
    summary: "5-Page Custom Site + Google Business Setup",
    recommended: true,
    features: [
      "5-Page custom industry website & gallery",
      "Automated WhatsApp booking / order funnel",
      "Google Business Profile ('Near Me') setup",
      "Digital QR Standee PDF & web card",
      "5–7 business days digital delivery",
    ],
  },
  {
    id: "pro",
    name: "Pro + Local SEO",
    priceInr: `₹${PRICING_CONFIG.pro.totalInr.toLocaleString("en-IN")}`,
    advanceInr: `₹${PRICING_CONFIG.pro.advanceInr.toLocaleString("en-IN")}`,
    usdPrice: `$${PRICING_CONFIG.pro.totalUsd}`,
    advanceUsd: `$${PRICING_CONFIG.pro.advanceUsd}`,
    summary: "5–8 Pages + JSON-LD Local SEO + 3-Month Reports",
    features: [
      "5–8 custom pages + everything in Growth",
      "Advanced city Local SEO + JSON-LD schema",
      "Google Search Console & Analytics setup",
      "3-Month performance & lead reports",
      "Unlimited staging revisions + 90-day SLA",
    ],
  },
];

export const FEATURE_COMPARISON = [
  { feature: "Custom Responsive Pages", starter: "1 Page", growth: "5 Pages", pro: "5–8 Pages" },
  { feature: "WhatsApp Lead / Order Funnel", starter: "Included", growth: "Automated", pro: "Automated" },
  { feature: "Google Business Profile Setup", starter: "Embed Only", growth: "Full Setup", pro: "Full + SEO" },
  { feature: "Digital QR Standee & Web Card", starter: "—", growth: "Included", pro: "Included" },
  { feature: "Local SEO & JSON-LD Schema", starter: "Basic", growth: "Standard", pro: "Advanced" },
  { feature: "Performance & Lead Reports", starter: "—", growth: "—", pro: "3 Months" },
  { feature: "Staging Revisions", starter: "2 Rounds", growth: "3 Rounds", pro: "Unlimited" },
];

export const STARTER_KIT_OFFER = {
  id: "kit" as const,
  name: "Digital Starter Kit",
  inrPrice: "₹1,999",
  usdPrice: "$49",
  summary: "Google Business Map Pin + Hosted Mini Digital Card + Printable QR Standee PDF",
  note: "Entry digital kit • Delivered online within 48 hours",
};
