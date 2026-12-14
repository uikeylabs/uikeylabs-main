import type { Metadata } from "next";
import Link from "next/link";
import { PrintInvoiceButton } from "@/components/PrintInvoiceButton";
import { BUSINESS_INFO } from "@/lib/business-info";
import { getOrderByCode } from "@/lib/orders";

export const metadata: Metadata = {
  title: "Payment Invoice & Receipt",
  robots: { index: false, follow: false },
};

export default async function InvoicePage({
  params,
}: {
  params: Promise<{ orderCode: string }>;
}) {
  const { orderCode } = await params;
  const order = await getOrderByCode(orderCode);

  if (!order) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Invoice Not Found</h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          No order found for code <span className="font-mono">{orderCode}</span>.
        </p>
        <Link
          href="/portal"
          className="mt-6 inline-block rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white"
        >
          Back to Client Portal
        </Link>
      </main>
    );
  }

  const symbol = order.currency === "USD" ? "$" : "₹";
  const gstLine = BUSINESS_INFO.gst.applicable
    ? `GST (${BUSINESS_INFO.gst.ratePercent}% included — GSTIN: ${BUSINESS_INFO.gst.gstin})`
    : BUSINESS_INFO.gst.note;

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 print:p-0">
      <div className="mb-4 flex items-center justify-between print:hidden">
        <Link href="/portal" className="text-xs font-semibold text-[var(--accent-primary)] hover:underline">
          ← Back to Client Portal
        </Link>
        <PrintInvoiceButton />
      </div>

      <article className="rounded-2xl border border-slate-200 bg-white p-8 text-slate-900 shadow-sm print:border-0 print:shadow-none">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <div className="text-xl font-extrabold tracking-tight text-slate-900">
              {BUSINESS_INFO.legalName}
            </div>
            <div className="mt-1 text-xs font-semibold text-slate-700">
              {BUSINESS_INFO.entityType} • Udyam Reg: {BUSINESS_INFO.udyamNumber}
            </div>
            <div className="mt-1 max-w-md text-xs text-slate-500">
              {BUSINESS_INFO.addressFull}
            </div>
            <div className="mt-1 text-xs text-slate-600">
              {BUSINESS_INFO.email} • {BUSINESS_INFO.phoneDisplay}
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Tax / Service Receipt
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-slate-900">
              {order.order_code}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Date: {new Date(order.paid_at || order.created_at).toLocaleDateString("en-IN")}
            </div>
            <div className="mt-1 inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-emerald-700">
              {order.status}
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Billed To
            </div>
            <div className="mt-1 text-sm font-bold text-slate-900">{order.business_name}</div>
            <div className="text-xs text-slate-700">{order.customer_name}</div>
            <div className="text-xs text-slate-500">{order.customer_email}</div>
            <div className="text-xs text-slate-500">{order.customer_phone}</div>
          </div>
          <div className="sm:text-right">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Payment Gateway Details
            </div>
            <div className="mt-1 text-xs text-slate-700">
              Gateway: <strong className="uppercase">{order.gateway}</strong>
            </div>
            <div className="text-xs text-slate-600">
              Gateway Order: <span className="font-mono">{order.gateway_order_id || "—"}</span>
            </div>
            <div className="text-xs text-slate-600">
              Payment ID: <span className="font-mono">{order.gateway_payment_id || "—"}</span>
            </div>
          </div>
        </div>

        <table className="mt-8 w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
              <th className="py-3">Service Description</th>
              <th className="py-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100">
              <td className="py-4 font-medium text-slate-800">{order.service_description}</td>
              <td className="py-4 text-right font-bold text-slate-900">
                {symbol}
                {order.amount.toLocaleString("en-IN")} {order.currency}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="mt-4 flex flex-col items-end space-y-1 text-xs">
          <div className="text-slate-500">{gstLine}</div>
          <div className="pt-2 text-base font-extrabold text-slate-900">
            Total Paid: {symbol}
            {order.amount.toLocaleString("en-IN")} {order.currency}
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-4 text-[11px] text-slate-500">
          This is a computer-generated receipt issued by {BUSINESS_INFO.legalName} ({BUSINESS_INFO.udyamNumber}). For support, contact {BUSINESS_INFO.email}.
        </div>
      </article>
    </main>
  );
}
