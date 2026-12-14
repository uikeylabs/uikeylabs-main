import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/lib/business-info";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms & Conditions governing UIKEY LABS software platforms, SaaS subscriptions, and web engineering services.",
  alternates: { canonical: "https://uikeylabs.com/terms" },
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Terms &amp; Conditions
      </h1>
      <p className="mt-2 text-xs text-[var(--text-muted)]">
        Last Updated: December 9, 2026 • Operated by {BUSINESS_INFO.legalName} ({BUSINESS_INFO.entityType}) • Udyam Reg: {BUSINESS_INFO.udyamNumber}
      </p>

      <div className="mt-8 space-y-5">
        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            1. Platform Ownership &amp; Acceptance
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            This platform ({BUSINESS_INFO.domain}) and its software offerings (DMFlow, UikeyLeads, UikeyPulse, Uikey Voice AI, Uikey PDF Suite, Uikey AI Studio, Uikey Sync, and Uikey Vault) are owned and operated by{" "}
            <strong>{BUSINESS_INFO.legalName}</strong> (Udyam Registration Number:{" "}
            <strong>{BUSINESS_INFO.udyamNumber}</strong>), registered at {BUSINESS_INFO.addressFull}. By accessing or purchasing any service, you agree to these Terms &amp; Conditions.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            2. Services, Delivery Timeline &amp; Payment Terms (50% Advance)
          </h2>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
            <li>
              <strong>Service Description:</strong> UIKEY LABS provides custom responsive website engineering, Local SEO setup, digital business utilities, and cloud SaaS automation subscriptions.
            </li>
            <li>
              <strong>Delivery Timeline:</strong> SaaS subscriptions activate within <strong>0–15 minutes</strong>. Digital Starter Kits deliver within <strong>48 hours</strong>. Custom website packages deliver within <strong>3–4 business days</strong> (Starter), <strong>5–7 business days</strong> (Growth), and <strong>7–10 business days</strong> (Pro + Local SEO).
            </li>
            <li>
              <strong>Payment Terms:</strong> Custom website projects require a <strong>50% booking advance</strong> upfront (via Razorpay INR or PayPal USD) and the remaining 50% upon staging preview approval prior to final handover. Monthly SaaS plans are billed 100% upfront and renew until cancelled via{" "}
              <a href={BUSINESS_INFO.emailHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
                {BUSINESS_INFO.email}
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            3. Acceptable Use Policy (Zero Spam &amp; Illegal Automation)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            You agree to use UIKEY LABS automation, messaging, voice, and web utilities strictly for lawful business purposes. Unsolicited bulk spam, phishing, unauthorized scraping, harassment, impersonation, or any illegal automation is strictly prohibited and will result in immediate account termination without refund.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            4. Governing Law &amp; Jurisdiction
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            These Terms &amp; Conditions are governed by the Laws of India. Any disputes arising out of or relating to UIKEY LABS services shall be subject to the exclusive jurisdiction of the courts in Betul, Madhya Pradesh, India. Support queries:{" "}
            <a href={BUSINESS_INFO.emailHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
              {BUSINESS_INFO.email}
            </a>{" "}
            |{" "}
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
