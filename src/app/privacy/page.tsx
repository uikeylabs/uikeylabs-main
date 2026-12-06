import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for UIKEY LABS covering zero-upload client-side browser tools, stealth server-side inquiry handling, GDPR, CCPA, and Indian DPDP Act 2023.",
  alternates: { canonical: "https://uikeylabs.com/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-[var(--text-muted)]">
        Last Updated: December 6, 2026 • UIKEY LABS (https://uikeylabs.com)
      </p>

      <div className="mt-8 space-y-5">
        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            1. Zero-Upload Client-Side Browser Utilities
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Free utilities including Uikey PDF Suite, Uikey SRT Studio, Shop UPI QR Maker, and Quotation PDF Tool run locally inside your browser. Files and QR payloads are never uploaded to UIKEY LABS servers.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            2. Information Collected via Inquiries &amp; Bookings
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            When you submit a project inquiry or booking UTR, we collect your name, business name, phone number, email, and project notes solely to deliver requested services. Sensitive metadata is encrypted using AES-256-GCM on isolated server-only storage with zero public database exposure.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            3. Cookies, Analytics &amp; Advertising Disclosures
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            We use minimal HTTP-only session cookies for authenticated client portal sessions and `localStorage` strictly for theme and language preferences. Third-party ad partners (such as Google AdSense, where enabled) may use cookies to serve relevant ads; you may opt out via Google Ads Settings.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            4. GDPR, CCPA &amp; DPDP Act 2023 Rights
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            You may request access, correction, or deletion of your inquiry or account records at any time by emailing{" "}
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
