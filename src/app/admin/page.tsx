"use client";

import React, { useState } from "react";

interface InquiryRow {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  message: string | null;
  business_name: string | null;
  industry: string | null;
  package_interest: string | null;
  status: string;
  created_at: string;
}

interface OrderRow {
  id: string;
  order_code: string;
  business_name: string;
  package_tier: string;
  total_inr: number;
  advance_inr: number;
  status: string;
  created_at: string;
}

export default function AdminInboxPage() {
  const [secret, setSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [tgStatus, setTgStatus] = useState<string | null>(null);

  async function sendOffersToTelegram() {
    setTgStatus("Sending...");
    try {
      const res = await fetch("/api/cron/daily-offers", {
        method: "POST",
        headers: { "x-admin-secret": secret.trim() },
      });
      const data = await res.json();
      setTgStatus(
        res.ok
          ? "Today's Offers sent to Telegram!"
          : data.error || "Failed to send Telegram alert."
      );
    } catch {
      setTgStatus("Network error.");
    }
  }

  async function loadOverview(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/overview", {
        headers: { "x-admin-secret": secret.trim() },
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unauthorized");
      } else {
        setInquiries(data.inquiries || []);
        setOrders(data.orders || []);
        setLoaded(true);
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Admin Inbox &amp; Orders
      </h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">
        Protected by constant-time ADMIN_SECRET verification.
      </p>

      <form onSubmit={loadOverview} className="corporate-card mt-6 flex flex-wrap gap-3 rounded-2xl p-5">
        <input
          type="password"
          required
          value={secret}
          onChange={(e) => setSecret(e.target.value)}
          placeholder="Enter ADMIN_SECRET"
          className="min-w-[240px] flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)]"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-[var(--accent-primary)] px-5 py-2 text-xs font-semibold text-white"
        >
          {loading ? "Loading..." : "Load Inquiries & Orders"}
        </button>
        <button
          type="button"
          onClick={sendOffersToTelegram}
          disabled={!secret.trim()}
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] disabled:opacity-50"
        >
          Send Today&apos;s Offers to Telegram
        </button>
      </form>
      {tgStatus && (
        <div className="mt-3 text-xs font-medium text-[var(--accent-primary)]">{tgStatus}</div>
      )}

      {error && (
        <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs text-red-500">
          {error}
        </div>
      )}

      {loaded && (
        <div className="mt-8 space-y-8">
          <section className="corporate-card rounded-2xl p-6">
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Recent Inquiries ({inquiries.length})
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                    <th className="py-2 pr-4">Name</th>
                    <th className="py-2 pr-4">Phone / Email</th>
                    <th className="py-2 pr-4">Message</th>
                    <th className="py-2 pr-4">Package</th>
                    <th className="py-2">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {inquiries.map((row) => (
                    <tr key={row.id}>
                      <td className="py-2 pr-4 font-semibold">{row.full_name}</td>
                      <td className="py-2 pr-4 text-[var(--text-muted)]">
                        {row.phone}
                        {row.email ? ` • ${row.email}` : ""}
                      </td>
                      <td className="py-2 pr-4">{row.message || "—"}</td>
                      <td className="py-2 pr-4">{row.package_interest || "—"}</td>
                      <td className="py-2 text-[var(--text-muted)]">
                        {new Date(row.created_at).toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="corporate-card rounded-2xl p-6">
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Recent Project Orders ({orders.length})
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                    <th className="py-2 pr-4">Order</th>
                    <th className="py-2 pr-4">Business</th>
                    <th className="py-2 pr-4">Tier</th>
                    <th className="py-2 pr-4">Advance</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td className="py-2 pr-4 font-mono font-semibold">{o.order_code}</td>
                      <td className="py-2 pr-4">{o.business_name}</td>
                      <td className="py-2 pr-4">{o.package_tier}</td>
                      <td className="py-2 pr-4">₹{o.advance_inr}</td>
                      <td className="py-2">{o.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
