import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/lib/business-info";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for UIKEY LABS covering data collection, PCI-DSS payment security via Razorpay and PayPal, and user deletion requests.",
  alternates: { canonical: "https://uikeylabs.com/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-[var(--text-muted)]">
        Last Updated: December 9, 2026 • {BUSINESS_INFO.legalName} ({BUSINESS_INFO.udyamNumber})
      </p>

      <div className="mt-8 space-y-5">
        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            1. Data We Collect &amp; How It Is Protected
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            When you create an account, submit a support inquiry, or subscribe to a plan on {BUSINESS_INFO.domain}, we collect only the necessary contact and billing metadata (such as your name, email address, phone number, and business name). All sensitive metadata is encrypted at rest using AES-256-GCM on isolated server-only storage with strict Row Level Security. Browser utilities such as Uikey PDF Suite and Shop UPI QR Maker process files locally in your browser with zero server uploads.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            2. Payment Security (Razorpay &amp; PayPal PCI-DSS Compliance)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            <strong>
              UIKEY LABS does not store raw credit/debit card details, CVV numbers, or banking passwords on our servers.
            </strong>{" "}
            All domestic and international payment transactions are securely processed directly through our PCI-DSS compliant payment partners: <strong>Razorpay</strong> and <strong>PayPal</strong>. We only store transaction reference IDs and subscription status for order fulfillment.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            3. Privacy, Data Access &amp; Account Deletion Requests
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            We never sell or rent user data to third parties. To request access, correction, or complete deletion of your account or personal data, email{" "}
            <a href={BUSINESS_INFO.emailHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
              {BUSINESS_INFO.email}
            </a>{" "}
            or call{" "}
            <a href={BUSINESS_INFO.phoneHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
              {BUSINESS_INFO.phoneDisplay}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
