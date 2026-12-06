import Link from "next/link";
import { BrandMark } from "./Navbar";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Brand */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5 text-sm font-bold">
              <BrandMark />
              <span className="text-base font-extrabold tracking-tight text-[var(--text-primary)]">
                UIKEY LABS
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              AI Software &amp; Web Engineering Lab building high-speed business websites, automation workflows, and privacy-first browser utilities.
            </p>
            <div className="space-y-1 pt-1 text-xs text-[var(--text-muted)]">
              <div>
                <a
                  href="mailto:contact@uikeylabs.com"
                  className="font-medium text-[var(--text-primary)] hover:underline"
                >
                  contact@uikeylabs.com
                </a>
              </div>
              <div>@uikey_labs</div>
            </div>
          </div>

          {/* Column 2 — Products */}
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
                  Uikey Studio
                </a>
              </li>
              <li>
                <a
                  href="https://tts.uikeylabs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)]"
                >
                  UIKEY Voice AI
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
            </ul>
          </div>

          {/* Column 3 — Services & Free Tools */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Services &amp; Free Tools
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[var(--text-muted)]">
              <li>
                <Link href="/#pricing" className="hover:text-[var(--text-primary)]">
                  Custom Websites
                </Link>
              </li>
              <li>
                <Link href="/#demos" className="hover:text-[var(--text-primary)]">
                  9 Industry Demos
                </Link>
              </li>
              <li>
                <Link href="/merchant-qr" className="hover:text-[var(--text-primary)]">
                  Free Shop UPI QR Maker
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

          {/* Column 4 — Company & Legal */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Company &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[var(--text-muted)]">
              <li>
                <Link href="/about" className="hover:text-[var(--text-primary)]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--text-primary)]">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[var(--text-primary)]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[var(--text-primary)]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/refund" className="hover:text-[var(--text-primary)]">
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

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <span>© 2026 UIKEY LABS. All rights reserved.</span>
          <span>Engineered in India • Privacy-First Architecture</span>
        </div>
      </div>
    </footer>
  );
}
