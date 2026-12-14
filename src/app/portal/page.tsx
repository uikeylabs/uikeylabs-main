"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { startGoogleOAuth } from "@/lib/supabase-browser";

interface PortalOrder {
  id: string;
  order_code: string;
  tier: string;
  currency: "INR" | "USD";
  amount: number;
  gateway: string;
  gateway_payment_id: string | null;
  status: "created" | "paid" | "failed" | "refunded";
  business_name: string;
  service_description: string;
  created_at: string;
}

export default function PortalPage() {
  const { user, setUser, setAuthModalOpen } = useApp();
  const [orders, setOrders] = useState<PortalOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const err = params.get("auth_error");
    if (err) setAuthError(err);
  }, []);

  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }
    setLoadingOrders(true);
    fetch("/api/portal/orders")
      .then((r) => r.json())
      .then((data) => {
        if (data?.ok && Array.isArray(data.orders)) {
          setOrders(data.orders);
        }
      })
      .catch(() => {})
      .finally(() => setLoadingOrders(false));
  }, [user]);

  async function handleSignOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Client Portal
      </h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">
        Server-authenticated workspace for staging previews, quotations, orders, and payment invoices.
      </p>

      {!user ? (
        <section className="corporate-card mt-8 rounded-2xl p-8 text-center">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">Sign in to access your portal</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-muted)]">
            Sign in with Google or email to view your orders, payment status, and downloadable PDF receipts.
          </p>
          {authError && (
            <div className="mx-auto mt-4 max-w-md rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-500">
              {authError}
            </div>
          )}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={async () => {
                const err = await startGoogleOAuth("/portal");
                if (err) setAuthError(err);
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-6 py-2.5 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <svg className="h-4 w-4 rounded-full bg-white p-0.5" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
                <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
              </svg>
              Continue with Google (Instant Access)
            </button>
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              Sign In with Email
            </button>
          </div>
          <p className="mt-3 text-[11px] text-[var(--text-muted)]">
            For instant access without email verification delays, continue with Google.
          </p>
        </section>
      ) : (
        <div className="mt-8 space-y-6">
          <section className="corporate-card rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  Authenticated Session
                </div>
                <div className="mt-1 text-lg font-bold text-[var(--text-primary)]">{user.name}</div>
                <div className="text-xs text-[var(--text-muted)]">{user.email}</div>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                Sign Out
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Link
                href="/quote"
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-sm font-semibold hover:border-[var(--accent-primary)]"
              >
                Official Quotation PDF →
              </Link>
              <Link
                href="/payment"
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-sm font-semibold hover:border-[var(--accent-primary)]"
              >
                New Payment Checkout →
              </Link>
              <Link
                href="/merchant-qr"
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-sm font-semibold hover:border-[var(--accent-primary)]"
              >
                Shop UPI QR Maker →
              </Link>
            </div>
          </section>

          <section className="corporate-card rounded-2xl p-6">
            <h2 className="text-base font-bold text-[var(--text-primary)]">Your Orders &amp; Invoices</h2>
            {loadingOrders ? (
              <p className="mt-3 text-xs text-[var(--text-muted)]">Loading your orders...</p>
            ) : orders.length === 0 ? (
              <p className="mt-3 text-xs text-[var(--text-muted)]">
                No online orders found for {user.email} yet.{" "}
                <Link href="/pricing" className="font-semibold text-[var(--accent-primary)] hover:underline">
                  View Plans →
                </Link>
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {orders.map((order) => {
                  const symbol = order.currency === "USD" ? "$" : "₹";
                  const isPaid = order.status === "paid";
                  const isPendingUpi = !isPaid && order.gateway === "upi";
                  return (
                    <div
                      key={order.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-xs"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono font-bold text-[var(--text-primary)]">
                            {order.order_code}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              isPaid
                                ? "bg-emerald-500/15 text-emerald-500"
                                : order.status === "failed"
                                ? "bg-red-500/15 text-red-500"
                                : "bg-amber-500/15 text-amber-500"
                            }`}
                          >
                            {isPendingUpi
                              ? "Payment Under Manual Verification (2–4 hrs)"
                              : order.status}
                          </span>
                        </div>
                        <div className="mt-1 font-medium text-[var(--text-primary)]">
                          {order.service_description}
                        </div>
                        <div className="text-[var(--text-muted)]">
                          {symbol}
                          {order.amount.toLocaleString("en-IN")} {order.currency} •{" "}
                          {order.gateway.toUpperCase()} •{" "}
                          {new Date(order.created_at).toLocaleDateString("en-IN")}
                        </div>
                      </div>
                      {isPaid ? (
                        <Link
                          href={`/payment/invoice/${encodeURIComponent(order.order_code)}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          Invoice PDF
                        </Link>
                      ) : (
                        <span className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-[11px] font-semibold text-amber-500">
                          {isPendingUpi ? "Verification Pending" : "Awaiting Payment"}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
