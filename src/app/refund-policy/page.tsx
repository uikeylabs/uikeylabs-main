import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/lib/business-info";

export const metadata: Metadata = {
  title: "Refund, Cancellation & Delivery Policy",
  description:
    "Digital delivery timeline, subscription cancellation rules, and 5–7 business day refund processing policy for UIKEY LABS.",
  alternates: { canonical: "https://uikeylabs.com/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Refund, Cancellation &amp; Delivery Policy
      </h1>
      <p className="mt-2 text-xs text-[var(--text-muted)]">
        Last Updated: December 9, 2026 • {BUSINESS_INFO.legalName} ({BUSINESS_INFO.udyamNumber})
      </p>

      <div className="mt-8 space-y-5">
        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            1. Digital Delivery Policy
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            All SaaS subscriptions, AI credits, and digital utilities offered by UIKEY LABS are delivered online. Access and credits are provisioned instantaneously (within{" "}
            <strong>0–15 minutes</strong>) upon successful payment confirmation. No physical shipping applies.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            2. Subscription Cancellation Policy
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Users may cancel recurring subscriptions anytime from their account dashboard or by emailing{" "}
            <a href={BUSINESS_INFO.emailHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
              {BUSINESS_INFO.email}
            </a>{" "}
            before the next billing cycle. Upon cancellation, your plan remains active until the end of the current paid period and will not auto-renew.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            3. Refund Eligibility &amp; 5–7 Business Day Timeline
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            If a payment is deducted without service activation, or if a valid refund is requested within{" "}
            <strong>7 days</strong> of initial purchase with minimal or no usage, the full amount will be refunded back to the original payment source (via Razorpay or PayPal) within{" "}
            <strong>5–7 business days</strong>.
          </p>
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            To request a refund, email{" "}
            <a href={BUSINESS_INFO.emailHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
              {BUSINESS_INFO.email}
            </a>{" "}
            with your payment transaction ID or call{" "}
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
