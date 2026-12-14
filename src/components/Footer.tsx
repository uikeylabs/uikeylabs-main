import Link from "next/link";
import { BrandMark } from "./Navbar";
import { BUSINESS_INFO } from "@/lib/business-info";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Legal Entity & Registered Office */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5 text-sm font-bold">
              <BrandMark />
              <span className="text-base font-extrabold tracking-tight text-[var(--text-primary)]">
                {BUSINESS_INFO.legalName}
              </span>
            </Link>
            <p className="text-xs font-semibold text-[var(--text-primary)]">
              Operated by {BUSINESS_INFO.legalName} | Udyam Reg: {BUSINESS_INFO.udyamNumber}
            </p>
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              {BUSINESS_INFO.addressFull}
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

          {/* Column 2 — Live Products */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[var(--text-muted)]">
              <li>
                <a
                  href="https://leads.uikeylabs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)]"
                >
                  UikeyLeads
                </a>
              </li>
              <li>
                <a
                  href="https://dmflow.uikeylabs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)]"
                >
                  DMFlow
                </a>
              </li>
              <li>
                <a
                  href="https://pulse.uikeylabs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)]"
                >
                  UikeyPulse
                </a>
              </li>
              <li>
                <a
                  href="https://studio.uikeylabs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)]"
                >
                  Uikey AI Studio
                </a>
              </li>
              <li>
                <a
                  href="https://tts.uikeylabs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)]"
                >
                  Uikey Voice AI
                </a>
              </li>
              <li>
                <a
                  href="https://pdf.uikeylabs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)]"
                >
                  Uikey PDF Suite
                </a>
              </li>
              <li>
                <a
                  href="https://srt.uikeylabs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)]"
                >
                  Uikey Sync
                </a>
              </li>
              <li>
                <a
                  href="https://vault.uikeylabs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)]"
                >
                  Uikey Vault
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 — Services & Free Tools */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Services &amp; Tools
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[var(--text-muted)]">
              <li>
                <Link href="/pricing" className="hover:text-[var(--text-primary)]">
                  Pricing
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
                  Refund &amp; Cancellation Policy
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
            {BUSINESS_INFO.addressFooter} | Phone:{" "}
            <a href={BUSINESS_INFO.phoneHref} className="hover:underline">
              {BUSINESS_INFO.phoneDisplay}
            </a>{" "}
            | Email:{" "}
            <a href={BUSINESS_INFO.emailHref} className="hover:underline">
              {BUSINESS_INFO.email}
            </a>
          </div>
          <div className="flex flex-col justify-between gap-2 pt-2 sm:flex-row sm:items-center">
            <span>© 2026 {BUSINESS_INFO.legalName}. All rights reserved.</span>
            <span>Secure Domestic &amp; International Payments powered by Razorpay &amp; PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
