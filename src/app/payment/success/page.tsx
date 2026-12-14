import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileText } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business-info";
import { getOrderByCode } from "@/lib/orders";
import { PaymentTierId, PRICING_CONFIG } from "@/lib/pricing-config";

export const metadata: Metadata = {
  title: "Payment Successful",
  robots: { index: false, follow: false },
};

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const params = await searchParams;
  const orderCode = params.order?.trim() || "";
  const order = orderCode ? await getOrderByCode(orderCode) : null;

  const symbol = order?.currency === "USD" ? "$" : "₹";
  const tierConfig = order?.tier ? PRICING_CONFIG[order.tier as PaymentTierId] : null;
  const deliveryTimeline = tierConfig?.deliveryTimeline || "3–7 business days";

  return (
    <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-20">
      <section className="corporate-card rounded-2xl p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          Payment Confirmed
        </h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Thank you for choosing {BUSINESS_INFO.legalName}. A confirmation receipt has been sent to your email.
        </p>

        {order ? (
          <div className="mt-6 space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 text-left text-xs">
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Order ID</span>
              <span className="font-mono font-bold text-[var(--text-primary)]">
                {order.order_code}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Service</span>
              <span className="font-semibold text-[var(--text-primary)]">
                {order.service_description}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Amount Paid</span>
              <span className="font-bold text-emerald-500">
                {symbol}
                {order.amount} {order.currency}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Delivery Timeline</span>
              <span className="font-semibold text-[var(--text-primary)]">
                {deliveryTimeline}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Gateway &amp; Payment ID</span>
              <span className="font-mono text-[var(--text-primary)]">
                {order.gateway.toUpperCase()} • {order.gateway_payment_id || "Verified"}
              </span>
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-xs text-[var(--text-muted)]">
            Order Reference:{" "}
            <strong className="text-[var(--text-primary)]">{orderCode || "Confirmed"}</strong>
          </div>
        )}

        <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 text-left">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
            What Happens Next
          </h2>
          <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-xs text-[var(--text-muted)]">
            <li>Our team will contact you within 24 hours via email/WhatsApp to collect your logo, text, and business details.</li>
            <li>Delivery timeline ({deliveryTimeline}) starts once your advance and required content are received.</li>
            <li>You will review the live staging link before final handover and remaining balance settlement.</li>
          </ol>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {orderCode && (
            <Link
              href={`/payment/invoice/${encodeURIComponent(orderCode)}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90"
            >
              <FileText className="h-4 w-4" />
              Download Invoice / Receipt PDF
            </Link>
          )}
          <Link
            href="/portal"
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            Go to Client Portal →
          </Link>
        </div>
      </section>
    </main>
  );
}
