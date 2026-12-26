import Link from "next/link";
import { BrandMark } from "./Navbar";
import { ECOSYSTEM_PRODUCTS } from "@/data/site-data";
import { BUSINESS_INFO } from "@/lib/business-info";

export function Footer() {
  const showProducts = ECOSYSTEM_PRODUCTS.length > 0;
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div
          className={`grid grid-cols-1 gap-10 sm:grid-cols-2 ${
            showProducts ? "lg:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {/* Column 1 — Brand & Contact */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5 text-sm font-bold">
              <BrandMark />
              <span className="text-base font-extrabold tracking-tight text-[var(--text-primary)]">
                {BUSINESS_INFO.legalName}
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              AI Software &amp; Web Engineering Lab • High-speed business websites &amp; privacy-first browser utilities.
            </p>
            <div className="space-y-1 pt-1 text-xs text-[var(--text-muted)]">
              <div>
                Phone:{" "}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-medium text-[var(--text-primary)] hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div>
                Email:{" "}
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="font-medium text-[var(--text-primary)] hover:underline"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 — Software & AI Offerings (Rendered only for ready products) */}
          {showProducts && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Software Offerings
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[var(--text-muted)]">
                {ECOSYSTEM_PRODUCTS.map((product) => (
                  <li key={product.id}>
                    <Link href={product.href} className="hover:text-[var(--text-primary)]">
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Column 3 — Services & Free Tools */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Services &amp; Tools
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[var(--text-muted)]">
              <li>
                <Link href="/pricing" className="hover:text-[var(--text-primary)]">
                  Pricing &amp; Plans
                </Link>
              </li>
              <li>
                <Link href="/#demos" className="hover:text-[var(--text-primary)]">
                  Industry Demos
                </Link>
              </li>
              <li>
                <Link href="/merchant-qr" className="hover:text-[var(--text-primary)]">
                  Shop UPI QR Maker
                </Link>
              </li>
              <li>
                <Link href="/quote" className="hover:text-[var(--text-primary)]">
                  Official Quotation PDF
                </Link>
              </li>
              <li>
                <Link href="/portal" className="hover:text-[var(--text-primary)]">
                  Client Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 — Compliance & Policies */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Compliance &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[var(--text-muted)]">
              <li>
                <Link href="/about" className="hover:text-[var(--text-primary)]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--text-primary)]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[var(--text-primary)]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[var(--text-primary)]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-[var(--text-primary)]">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/security" className="hover:text-[var(--text-primary)]">
                  Security &amp; Compliance
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Standardized Global Compliance Strip */}
        <div className="mt-10 space-y-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)]">
          <div className="font-medium text-[var(--text-primary)]">
            Operated by {BUSINESS_INFO.legalName} ({BUSINESS_INFO.entityType}) | Udyam Reg:{" "}
            {BUSINESS_INFO.udyamNumber}
          </div>
          <div>
            {BUSINESS_INFO.addressFull} | Phone:{" "}
            <a href={BUSINESS_INFO.phoneHref} className="hover:underline">
              {BUSINESS_INFO.phoneDisplay}
            </a>{" "}
            | Email:{" "}
            <a href={BUSINESS_INFO.emailHref} className="hover:underline">
              {BUSINESS_INFO.email}
            </a>
          </div>
          <div className="flex flex-col justify-between gap-3 pt-2 sm:flex-row sm:items-center">
            <span>© 2026 {BUSINESS_INFO.legalName}. All rights reserved.</span>
            <div className="flex flex-wrap items-center gap-3">
              {process.env.NEXT_PUBLIC_PAYMENTS_LIVE === "true" ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span>Payments by</span>
                  <span className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 text-[11px] font-bold text-[#072654] dark:text-sky-400">
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M14.5 2L6 14h5.5L9.5 22L19 10h-5.5L14.5 2z" />
                    </svg>
                    Razorpay
                  </span>
                  <span className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 text-[11px] font-bold text-[#003087] dark:text-blue-400">
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M7.5 21H4.2a.6.6 0 01-.59-.7L6.3 4.2a.8.8 0 01.79-.67h6.1c3.1 0 5.1 1.5 4.5 4.6-.5 2.7-2.5 4.3-5.4 4.3H9.7l-1.1 5.9a.6.6 0 01-.59.47z" />
                    </svg>
                    PayPal
                  </span>
                </div>
              ) : (
                <span>Secure Domestic &amp; International Payments powered by Razorpay &amp; PayPal</span>
              )}
              <a
                href="https://wa.me/?text=UIKEY%20LABS%20dekhein%20%E2%80%94%20AI%20tools%2C%20browser%20utilities%20aur%20business%20automation%3A%20https%3A%2F%2Fuikeylabs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-green-600 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-green-700"
              >
                Share on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
