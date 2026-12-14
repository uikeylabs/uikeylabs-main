export interface ProductItem {
  id: string;
  name: string;
  description: string;
  url: string;
  icon: "users" | "message" | "zap" | "sparkles" | "file" | "mic" | "music" | "shield";
}

export const NAVBAR_PRODUCTS = [
  { name: "DMFlow", href: "https://dmflow.uikeylabs.com", tag: "AI DM Engine" },
  { name: "UikeyLeads", href: "https://leads.uikeylabs.com", tag: "B2B & Booking" },
  { name: "UikeyPulse", href: "https://pulse.uikeylabs.com", tag: "Workflows" },
  { name: "Uikey Voice AI", href: "https://tts.uikeylabs.com", tag: "Voice Studio" },
  { name: "Uikey PDF Suite", href: "https://pdf.uikeylabs.com", tag: "Browser PDF" },
  { name: "Uikey AI Studio", href: "https://studio.uikeylabs.com", tag: "Media AI" },
  { name: "Uikey Sync", href: "https://srt.uikeylabs.com", tag: "SRT / LRC" },
  { name: "Uikey Vault", href: "https://vault.uikeylabs.com", tag: "Cloud Vault" },
];

export const ECOSYSTEM_PRODUCTS: ProductItem[] = [
  {
    id: "dmflow",
    name: "DMFlow",
    description: "Multi-platform AI Direct-Message & Comment Automation for Instagram & Facebook.",
    url: "https://dmflow.uikeylabs.com",
    icon: "message",
  },
  {
    id: "uikeyleads",
    name: "UikeyLeads",
    description: "B2B & Local Business Lead Generation Engine with Online Booking.",
    url: "https://leads.uikeylabs.com",
    icon: "users",
  },
  {
    id: "uikeypulse",
    name: "UikeyPulse",
    description: "Automated Workflows, Webhook Triggers & Cron Job Scheduling.",
    url: "https://pulse.uikeylabs.com",
    icon: "zap",
  },
  {
    id: "uikeyvoice",
    name: "Uikey Voice AI",
    description: "Multi-Language AI Text-to-Speech & Natural Voice Studio.",
    url: "https://tts.uikeylabs.com",
    icon: "mic",
  },
  {
    id: "uikeypdf",
    name: "Uikey PDF Suite",
    description: "Zero-Upload, Browser-Based Privacy-First PDF Editor & Utilities.",
    url: "https://pdf.uikeylabs.com",
    icon: "file",
  },
  {
    id: "uikeystudio",
    name: "Uikey AI Studio",
    description: "AI Creative Media, Image & Visual Production Studio.",
    url: "https://studio.uikeylabs.com",
    icon: "sparkles",
  },
  {
    id: "uikeysync",
    name: "Uikey Sync",
    description: "Free AI Song & Audio to Time-Synced SRT / LRC Subtitle Generator.",
    url: "https://srt.uikeylabs.com",
    icon: "music",
  },
  {
    id: "uikeyvault",
    name: "Uikey Vault",
    description: "Secure Cloud Storage & Digital Asset Vault.",
    url: "https://vault.uikeylabs.com",
    icon: "shield",
  },
];

export interface SaaSPlan {
  id: string;
  name: string;
  billingCycle: string;
  inrPrice: number;
  usdPrice: number;
  summary: string;
  features: string[];
  recommended?: boolean;
}

export const SAAS_PLANS: SaaSPlan[] = [
  {
    id: "saas-starter",
    name: "Starter SaaS",
    billingCycle: "Monthly",
    inrPrice: 499,
    usdPrice: 9,
    summary: "For solo creators and small local businesses.",
    features: [
      "1,000 AI & automation credits / month",
      "Access to UikeyLeads & Uikey PDF Suite",
      "Standard email support (24–48 hrs)",
      "Instant digital activation (0–15 mins)",
    ],
  },
  {
    id: "saas-pro",
    name: "Pro Growth",
    billingCycle: "Monthly",
    inrPrice: 1499,
    usdPrice: 19,
    summary: "For growing teams automating leads, DMs & voice.",
    recommended: true,
    features: [
      "5,000 AI & automation credits / month",
      "Full access: DMFlow, UikeyPulse & Voice AI",
      "Priority email & phone support",
      "Instant digital activation (0–15 mins)",
    ],
  },
  {
    id: "saas-agency",
    name: "Business Pack",
    billingCycle: "Monthly",
    inrPrice: 3999,
    usdPrice: 49,
    summary: "High-volume credit pack for agencies & studios.",
    features: [
      "20,000 AI & automation credits / month",
      "All UIKEY LABS SaaS apps + Uikey Studio",
      "Multi-workspace API & webhook access",
      "Instant digital activation (0–15 mins)",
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
  originalInr: string;
  priceInr: string;
  advanceInr: string;
  originalUsd: string;
  usdPrice: string;
  advanceUsd: string;
  summary: string;
  features: string[];
  recommended?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    originalInr: "₹9,999",
    priceInr: "₹4,999",
    advanceInr: "₹2,499",
    originalUsd: "$249",
    usdPrice: "$149",
    advanceUsd: "$75",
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
    originalInr: "₹19,999",
    priceInr: "₹9,999",
    advanceInr: "₹4,999",
    originalUsd: "$499",
    usdPrice: "$299",
    advanceUsd: "$150",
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
    originalInr: "₹29,999",
    priceInr: "₹14,999",
    advanceInr: "₹7,499",
    originalUsd: "$799",
    usdPrice: "$499",
    advanceUsd: "$250",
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
  note: "Synced with leads.uikeylabs.com entry offer • Digital delivery within 48 hours",
};
