import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/lib/business-info";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms & Conditions governing UIKEY LABS website development, AI automation tools, browser utilities, payments, and jurisdiction.",
  alternates: { canonical: "https://uikeylabs.com/terms" },
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Terms &amp; Conditions
      </h1>
      <p className="mt-2 text-xs text-[var(--text-muted)]">
        Last updated: December 2026 • {BUSINESS_INFO.legalName} ({BUSINESS_INFO.entityType}, Udyam Reg: {BUSINESS_INFO.udyamNumber})
      </p>

      <div className="mt-8 space-y-5">
        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">1. About us</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            uikeylabs.com is operated by {BUSINESS_INFO.legalName}, a sole proprietorship (Udyam Reg:{" "}
            {BUSINESS_INFO.udyamNumber}), {BUSINESS_INFO.addressFull}. Contact:{" "}
            <a href={BUSINESS_INFO.emailHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
              {BUSINESS_INFO.email}
            </a>
            ,{" "}
            <a href={BUSINESS_INFO.phoneHref} className="font-semibold text-[var(--accent-primary)] hover:underline">
              {BUSINESS_INFO.phoneDisplay}
            </a>
            .
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">2. Services</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            We provide business website development, AI automation tools and browser utilities. Each package lists its features and delivery time (for example 3–4 business days for Starter, 5–7 for Growth). Delivery times start after the advance is received and all required content (text, logo, images) is provided.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">3. Pricing and payments</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Prices are in INR for India and USD for international clients. Payments are processed by Razorpay and PayPal. UIKEY LABS does not store your card or bank details. Applicable taxes are added where required by law.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">4. Client responsibilities</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            You agree to provide accurate information and content you have the right to use. You are responsible for the legality of the content you supply.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">5. Revisions</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Revisions are limited to what your package states. Extra changes or new features are quoted separately.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">6. Intellectual property</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            After full payment, you own the final website content and design delivered to you. UIKEY LABS keeps ownership of its own tools, code libraries and templates, and may show the project in its portfolio unless you ask otherwise.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">7. Hosting and domain</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Starter, Growth and Pro packages include 1-year hosting as stated on the pricing page. Renewal after that period is chargeable. Domain registration is separate unless stated.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">8. Limitation of liability</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            UIKEY LABS is not liable for indirect or business losses, search ranking changes, or third-party service outages. Our total liability is limited to the amount you paid for the affected service.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">9. Termination</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            We may stop work if you breach these terms or do not respond or pay for an extended period. Refunds follow the Refund &amp; Cancellation Policy.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">10. Privacy</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Your data is handled as described in our Privacy Policy.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">11. Governing law</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            These terms are governed by the laws of India. Disputes fall under the courts of Betul, Madhya Pradesh.
          </p>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">12. Changes</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            We may update these terms and the updated version applies from the date posted.
          </p>
        </section>
      </div>
    </main>
  );
}
