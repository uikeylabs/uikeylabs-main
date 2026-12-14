"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import { useApp } from "@/context/AppContext";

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
    await fetch("/api/auth", { method: "DELETE" });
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
            Authentication uses HTTP-only session cookies verified on the server with zero browser-side database keys.
          </p>
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="mt-5 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-semibold text-white"
          >
            Sign In / Create Account
          </button>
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
                  return (
                    <div
                      key={order.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-[var(--text-primary)]">
                            {order.order_code}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              order.status === "paid"
                                ? "bg-emerald-500/15 text-emerald-500"
                                : order.status === "failed"
                                ? "bg-red-500/15 text-red-500"
                                : "bg-amber-500/15 text-amber-500"
                            }`}
                          >
                            {order.status}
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
                      <Link
                        href={`/payment/invoice/${encodeURIComponent(order.order_code)}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        Invoice PDF
                      </Link>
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
