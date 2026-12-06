"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";

export default function PortalPage() {
  const { user, setUser, setAuthModalOpen } = useApp();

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
        Server-authenticated workspace for staging previews, quotations, and payment milestones.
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
        <section className="corporate-card mt-8 rounded-2xl p-6">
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
              UPI Payment &amp; UTR Desk →
            </Link>
            <Link
              href="/merchant-qr"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-sm font-semibold hover:border-[var(--accent-primary)]"
            >
              Shop UPI QR Maker →
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
