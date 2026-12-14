export interface ProductConfig {
  id: string;
  slug: string;
  name: string;
  description: string;
  features: string[];
  href: string;
  icon: "users" | "message" | "zap" | "sparkles" | "file" | "mic" | "music" | "shield";
  /**
   * Set ready=true ONLY when the product has a dedicated live page with description,
   * features, working request/checkout flow, and pricing/contact details.
   */
  ready: boolean;
  missingForLaunch: string;
}

export const ALL_PRODUCTS: ProductConfig[] = [
  {
    id: "dmflow",
    slug: "dmflow",
    name: "DMFlow",
    description: "Multi-platform AI Direct-Message & Comment Automation for Instagram & Facebook.",
    features: [
      "Automated Instagram & Facebook DM replies",
      "Comment-to-DM keyword triggers",
      "Lead capture webhook routing",
    ],
    href: "/products/dmflow",
    icon: "message",
    ready: false,
    missingForLaunch: "Dedicated /products/dmflow page, live onboarding flow, and pricing tier link.",
  },
  {
    id: "uikeyleads",
    slug: "uikeyleads",
    name: "UikeyLeads",
    description: "B2B & Local Business Lead Generation Engine with Online Booking.",
    features: [
      "Local business discovery & enrichment",
      "WhatsApp & booking funnel integration",
      "CSV export & CRM sync",
    ],
    href: "/products/uikeyleads",
    icon: "users",
    ready: false,
    missingForLaunch: "Dedicated /products/uikeyleads page, self-serve signup, and billing integration.",
  },
  {
    id: "uikeypulse",
    slug: "uikeypulse",
    name: "UikeyPulse",
    description: "Automated Workflows, Webhook Triggers & Cron Job Scheduling.",
    features: [
      "Scheduled cron tasks & HTTP webhooks",
      "Retry policies & execution logs",
      "Alerting via email and Telegram",
    ],
    href: "/products/uikeypulse",
    icon: "zap",
    ready: false,
    missingForLaunch: "Dedicated /products/uikeypulse page, workspace console, and documentation.",
  },
  {
    id: "uikeyvoice",
    slug: "uikeyvoice",
    name: "Uikey Voice AI",
    description: "Multi-Language AI Text-to-Speech & Natural Voice Studio.",
    features: [
      "Multi-language natural voice synthesis",
      "MP3 / WAV commercial export",
      "Custom speed & pitch controls",
    ],
    href: "/products/uikey-voice-ai",
    icon: "mic",
    ready: false,
    missingForLaunch: "Dedicated /products/uikey-voice-ai page, credit metering, and sample player.",
  },
  {
    id: "uikeypdf",
    slug: "uikeypdf",
    name: "Uikey PDF Suite",
    description: "Zero-Upload, Browser-Based Privacy-First PDF Editor & Utilities.",
    features: [
      "Client-side merge, split & compress",
      "Zero server uploads for sensitive files",
      "Instant PDF to image conversion",
    ],
    href: "/products/uikey-pdf-suite",
    icon: "file",
    ready: false,
    missingForLaunch: "Dedicated /products/uikey-pdf-suite page on uikeylabs.com.",
  },
  {
    id: "uikeystudio",
    slug: "uikeystudio",
    name: "Uikey AI Studio",
    description: "AI Creative Media, Image & Visual Production Studio.",
    features: [
      "AI creative templates & brand kits",
      "High-resolution export presets",
      "Batch asset generation",
    ],
    href: "/products/uikey-ai-studio",
    icon: "sparkles",
    ready: false,
    missingForLaunch: "Dedicated /products/uikey-ai-studio page, GPU quota, and sample gallery.",
  },
  {
    id: "uikeysync",
    slug: "uikeysync",
    name: "Uikey Sync",
    description: "AI Song & Audio to Time-Synced SRT / LRC Subtitle Generator.",
    features: [
      "Time-synced SRT & LRC export",
      "Multi-language audio transcription",
      "Frame-accurate lyric alignment",
    ],
    href: "/products/uikey-sync",
    icon: "music",
    ready: false,
    missingForLaunch: "Dedicated /products/uikey-sync page and audio upload quota.",
  },
  {
    id: "uikeyvault",
    slug: "uikeyvault",
    name: "Uikey Vault",
    description: "Secure Cloud Storage & Digital Asset Vault.",
    features: [
      "Encrypted client asset storage",
      "Expiring share links",
      "Role-based team access",
    ],
    href: "/products/uikey-vault",
    icon: "shield",
    ready: false,
    missingForLaunch: "Dedicated /products/uikey-vault page, storage quotas, and billing.",
  },
];

export const READY_PRODUCTS = ALL_PRODUCTS.filter((p) => p.ready);
