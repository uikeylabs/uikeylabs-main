import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/lib/business-info";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Refund & Cancellation Policy for UIKEY LABS covering 50% advance terms, cancellations, failed payments, and 5–7 business day refund processing.",
  alternates: { canonical: "https://uikeylabs.com/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Refund &amp; Cancellation Policy
      </h1>
      <p className="mt-2 text-xs text-[var(--text-muted)]">
        Last updated: December 2026 • {BUSINESS_INFO.legalName} ({BUSINESS_INFO.entityType}, Udyam Reg: {BUSINESS_INFO.udyamNumber})
      </p>
      <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
        {BUSINESS_INFO.legalName} ({BUSINESS_INFO.entityType}, Udyam Reg: {BUSINESS_INFO.udyamNumber}) provides website development and digital services. This policy explains how cancellations and refunds work for payments made on uikeylabs.com.
      </p>

      <div className="mt-8 space-y-5">
        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            1. Payment structure
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Projects start with a 50% advance paid through Razorpay (INR) or PayPal (USD). The remaining 50% is due before final handover or go-live.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            2. Cancellation before work starts
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            If you cancel within 24 hours of payment and work has not started, you get a full refund of the advance.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            3. Cancellation after work starts
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Once design or development has begun, the advance is non-refundable, because it covers time, planning and resources already spent. If work done is less than the advance, the unused balance is refunded.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            4. Refund after delivery
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Delivered digital work (websites, files, designs) is not refundable once handed over. We offer revisions as listed in your package to fix issues.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            5. When we cancel or fail to deliver
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            If UIKEY LABS cannot deliver the agreed service for reasons on our side, you receive a full refund of the amount paid for the undelivered part.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            6. Duplicate or failed payments
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            If you are charged twice or the payment is debited but the order fails, the extra or failed amount is refunded in full.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            7. How refunds are processed
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Approved refunds go back to the original payment method (Razorpay or PayPal). Please allow 5–7 business days after approval for the amount to reach your account; bank timelines may vary.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            8. How to request a refund
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Email{" "}
            <a href={BUSINESS_INFO.emailHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
              {BUSINESS_INFO.email}
            </a>{" "}
            or call{" "}
            <a href={BUSINESS_INFO.phoneHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
              {BUSINESS_INFO.phoneDisplay}
            </a>{" "}
            with your name, payment ID and reason. We reply within 2 business days.
          </p>
        </section>
      </div>
    </main>
  );
}
