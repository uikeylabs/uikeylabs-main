import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for UIKEY LABS software products, browser utilities, and custom web engineering engagements.",
  alternates: { canonical: "https://uikeylabs.com/terms" },
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Terms of Service
      </h1>
      <p className="mt-2 text-xs text-[var(--text-muted)]">
        Last Updated: December 6, 2026 • UIKEY LABS
      </p>

      <div className="mt-8 space-y-5">
        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            1. Browser Utilities &amp; SaaS Tools
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Free browser utilities are provided on an &ldquo;as-is&rdquo; basis for lawful productivity. You retain 100% ownership and responsibility for all documents, subtitles, and QR codes processed locally in your browser.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            2. Web Engineering Milestones &amp; Ownership
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Custom website engagements begin upon receipt of the 50% booking advance. Clients review the live staging deployment before paying the remaining 50% balance. Upon full settlement, clients own 100% of their custom domain and deployed frontend assets.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            3. Governing Law &amp; Contact
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            These terms are governed by the laws of India. Questions may be sent to{" "}
            <a href="mailto:contact@uikeylabs.com" className="font-semibold text-[var(--accent-primary)] hover:underline">
              contact@uikeylabs.com
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
