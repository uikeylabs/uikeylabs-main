import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About UIKEY LABS",
  description:
    "AI Software & Web Engineering Lab building high-speed business websites, automation workflows, and privacy-first browser utilities in India.",
  alternates: { canonical: "https://uikeylabs.com/about" },
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]">
        About UIKEY LABS
      </div>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        AI Software &amp; Web Engineering Lab
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
        UIKEY LABS builds fast, minimalist web software, AI automation systems, and zero-upload browser utilities from India. Our focus is simple: sub-second performance, strict data privacy, and clean engineering without bloat.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <article className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Privacy-First Browser Utilities
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Tools like Uikey PDF Suite, Uikey Sync (AI Song &amp; Audio to Time-Synced SRT / LRC Subtitle Generator at{" "}
            <a
              href="https://srt.uikeylabs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--accent-primary)] hover:underline"
            >
              srt.uikeylabs.com
            </a>
            ), and Shop UPI QR Maker run directly in browser memory—zero server uploads, zero watermarks, and instant execution.
          </p>
        </article>
        <article className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            AI Automation &amp; Web Engineering
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Operated by UIKEY LABS (UDYAM-MP-08-0052240), we build DMFlow, UikeyLeads, UikeyPulse, Uikey Voice AI, Uikey AI Studio, Uikey Sync, Uikey Vault, and fast business websites.
          </p>
        </article>
      </div>

      <div className="corporate-card mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            Want to work with UIKEY LABS?
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Reach our engineering desk at support@uikeylabs.com or +91 8770912734.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/contact"
            className="rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white"
          >
            Contact Us
          </Link>
          <Link
            href="/security"
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
          >
            Security Architecture
          </Link>
        </div>
      </div>
    </main>
  );
}
