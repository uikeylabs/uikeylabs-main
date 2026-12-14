import type { Metadata } from "next";
import Link from "next/link";
import { RotateCcw, XCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/business-info";

export const metadata: Metadata = {
  title: "Payment Failed",
  robots: { index: false, follow: false },
};

export default async function PaymentFailedPage({
  searchParams,
}: {
  searchParams: Promise<{ tier?: string; currency?: string; reason?: string }>;
}) {
  const params = await searchParams;
  const tier = params.tier || "growth";
  const currency = params.currency || "inr";
  const reason =
    params.reason ||
    "The payment could not be completed or was cancelled. No amount has been charged to your order.";

  return (
    <main className="mx-auto max-w-xl px-4 py-16 sm:px-6 sm:py-20">
      <section className="corporate-card rounded-2xl p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 text-red-500">
          <XCircle className="h-8 w-8" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Payment Not Completed
        </h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">{reason}</p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/payment?tier=${encodeURIComponent(tier)}&currency=${encodeURIComponent(currency)}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90"
          >
            <RotateCcw className="h-4 w-4" />
            Retry Payment
          </Link>
          <Link
            href="/contact"
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            Contact Support ({BUSINESS_INFO.phoneDisplay})
          </Link>
        </div>
      </section>
    </main>
  );
}
