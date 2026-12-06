"use client";

import React, { useState } from "react";

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          message,
          companyWebsite: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ ok: false, text: data.error || "Unable to send inquiry." });
      } else {
        setStatus({ ok: true, text: data.message });
        setFullName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setStatus({ ok: false, text: "Network error. Please email contact@uikeylabs.com directly." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        Contact UIKEY LABS
      </h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">
        Direct engineering support for web projects, AI automation, and browser utilities.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">Corporate Channels</h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Email
              </dt>
              <dd className="mt-1">
                <a
                  href="mailto:contact@uikeylabs.com"
                  className="font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  contact@uikeylabs.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Phone / WhatsApp
              </dt>
              <dd className="mt-1 font-medium text-[var(--text-primary)]">+91 87709 12734</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Social
              </dt>
              <dd className="mt-1 text-[var(--text-muted)]">@uikey_labs</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Location
              </dt>
              <dd className="mt-1 text-[var(--text-muted)]">Betul, Madhya Pradesh, India</dd>
            </div>
          </dl>
        </section>

        <section className="corporate-card rounded-2xl p-6">
          <h2 className="text-base font-bold text-[var(--text-primary)]">Send an Inquiry</h2>
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            <input
              type="text"
              name="companyWebsite"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Mobile / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9876543210"
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Message
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>

            {status && (
              <div
                className={`rounded-lg px-3 py-2 text-xs font-medium ${
                  status.ok
                    ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
                }`}
              >
                {status.text}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[var(--accent-primary)] py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Sending..." : "Submit Inquiry"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
