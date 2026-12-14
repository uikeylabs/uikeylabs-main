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
            3. Advance Refund Eligibility, Non-Refundable Cases &amp; Timeline
          </h2>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
            <li>
              <strong>When Advance is Refundable:</strong> 100% of the booking advance is refundable if (a) a payment is deducted without order activation, (b) UIKEY LABS is unable to initiate your project within 48 hours of kickoff, or (c) you request cancellation within <strong>7 days</strong> of purchase before design/development work or SaaS credit consumption has commenced.
            </li>
            <li>
              <strong>When Advance is Non-Refundable:</strong> Once custom website design, development, domain/hosting provisioning, or staging preview delivery has begun (or SaaS AI credits have been substantially used), the 50% project advance is non-refundable as engineering resources are already allocated.
            </li>
            <li>
              <strong>Refund Timeline &amp; Method:</strong> Approved refunds are processed within <strong>5–7 business days</strong> and credited strictly back to your <strong>original payment method</strong> (via Razorpay for INR UPI/Card/Netbanking or PayPal for USD payments).
            </li>
          </ul>
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            To request a refund, email{" "}
            <a href={BUSINESS_INFO.emailHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
              {BUSINESS_INFO.email}
            </a>{" "}
            with your Order Code and payment ID, or call{" "}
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
