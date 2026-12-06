import type { Metadata } from "next";
import { Lock, Server, ShieldCheck, KeyRound } from "lucide-react";

export const metadata: Metadata = {
  title: "Security & Compliance",
  description:
    "Stealth Server-Only Supabase Architecture, strict Row Level Security, AES-256-GCM encryption, and zero-upload browser utilities at UIKEY LABS.",
  alternates: { canonical: "https://uikeylabs.com/security" },
};

const PILLARS = [
  {
    icon: Server,
    title: "Stealth Server-Only Supabase Architecture",
    body: "Zero client-side Supabase SDK imports and zero NEXT_PUBLIC_SUPABASE_ANON_KEY exposure. All database reads and writes execute strictly inside Next.js Server Actions and hardened /api/* routes using server-only service-role credentials.",
  },
  {
    icon: Lock,
    title: "Database Isolation & Strict Row Level Security",
    body: "All hub tables are namespace-isolated with the labs_* prefix (labs_clients, labs_inquiries, labs_project_orders, labs_payments) with FORCE ROW LEVEL SECURITY enabled and zero anonymous public policies.",
  },
  {
    icon: KeyRound,
    title: "AES-256-GCM Metadata Encryption & Rate Limiting",
    body: "Sensitive client metadata is encrypted at rest with AES-256-GCM. Public endpoints (/api/inquiry, /api/booking, /api/auth) enforce Zod schema validation, string sanitization, hidden honeypots, and IP sliding-window rate limiting (5 req/min).",
  },
  {
    icon: ShieldCheck,
    title: "Zero-Upload Client-Side Utilities & HTTP Headers",
    body: "Browser tools such as Uikey PDF Suite, Uikey SRT Studio, and Shop UPI QR Maker execute 100% locally in browser memory. Every route enforces strict CSP, X-Frame-Options: DENY, HSTS, and nosniff headers.",
  },
];

export default function SecurityPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
        Enterprise Security &amp; Compliance
      </div>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        Security &amp; Privacy-First Architecture
      </h1>
      <p className="mt-3 text-base text-[var(--text-muted)]">
        UIKEY LABS is engineered to eliminate client-side credential leakage, enforce strict API validation, and keep user documents inside the browser.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="corporate-card rounded-2xl p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--accent-primary)]">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-base font-bold text-[var(--text-primary)]">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{item.body}</p>
            </article>
          );
        })}
      </div>

      <section className="corporate-card mt-8 rounded-2xl p-6">
        <h2 className="text-base font-bold text-[var(--text-primary)]">Vulnerability Disclosure</h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          To report a security issue or request a compliance audit summary, contact{" "}
          <a
            href="mailto:contact@uikeylabs.com"
            className="font-semibold text-[var(--accent-primary)] hover:underline"
          >
            contact@uikeylabs.com
          </a>
          .
        </p>
      </section>
    </main>
  );
}
