import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Refund and cancellation terms for UIKEY LABS website engineering packages and digital services.",
  alternates: { canonical: "https://uikeylabs.com/refund" },
};

export default function RefundPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Refund &amp; Cancellation Policy
      </h1>
      <p className="mt-2 text-xs text-[var(--text-muted)]">
        Last Updated: December 6, 2026 • UIKEY LABS
      </p>

      <div className="mt-8 space-y-5">
        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            1. 24-Hour Pre-Initiation Cancellation
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            If you cancel within 24 hours of booking and prior to design/code initiation or domain registration, 100% of your advance (minus payment gateway charges, if applicable) is refunded to your original payment method within 5–7 business days.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            2. Staging Review Protection
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            You pay the final 50% milestone only after reviewing your live staging website. Included revision rounds ensure the delivered site matches the agreed scope.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">
            3. Non-Refundable Third-Party Purchases
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Custom domain registrations and third-party API subscriptions purchased in the client&apos;s name are non-refundable once registered, with full ownership transferred to the client. Contact{" "}
            <a href="mailto:contact@uikeylabs.com" className="font-semibold text-[var(--accent-primary)] hover:underline">
              contact@uikeylabs.com
            </a>{" "}
            for assistance.
          </p>
        </section>
      </div>
    </main>
  );
}
