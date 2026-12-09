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
            This platform ({BUSINESS_INFO.domain}) and its connected SaaS subdomains (dmflow.uikeylabs.com, tts.uikeylabs.com, studio.uikeylabs.com, leads.uikeylabs.com, pulse.uikeylabs.com, pdf.uikeylabs.com) are owned and operated by{" "}
            <strong>{BUSINESS_INFO.legalName}</strong> (Udyam Registration Number:{" "}
            <strong>{BUSINESS_INFO.udyamNumber}</strong>), registered at {BUSINESS_INFO.addressFull}. By accessing or purchasing any service, you agree to these Terms &amp; Conditions.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            2. User Accounts &amp; Subscription Renewals
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            You are responsible for maintaining the confidentiality of your account credentials and all activity under your account. Recurring SaaS subscriptions renew automatically at the end of each billing cycle unless cancelled prior to the renewal date from your account dashboard or by emailing{" "}
            <a href={BUSINESS_INFO.emailHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
              {BUSINESS_INFO.email}
            </a>
            .
          </p>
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
