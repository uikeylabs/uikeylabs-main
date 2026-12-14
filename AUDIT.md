# UIKEY LABS (`https://uikeylabs.com`) — Phase 0 Full Repository Audit

**Date:** 2026-12-14  
**Scope:** Complete read-only audit of codebase, routing, pricing consistency, payment flows, forms, mobile responsiveness, SEO, security headers, trust signals, analytics, and automated tests.

---

## Executive Summary
The site has been migrated to **Next.js 15 App Router** (`src/app/`) with a clean corporate Light/Dark design system, server-only Supabase (`labs_*` schema with RLS), Zod validation, IP rate limiting, Udyam business details (`UDYAM-MP-08-0052240`), and core compliance pages (`/pricing`, `/contact`, `/terms`, `/privacy`, `/refund-policy`, `/security`).  
However, the following **P0–P3 gaps** were identified and will be resolved in Phases 1–5.

---

## Findings by Severity

### P0 — Critical (Revenue / Consistency / Compliance)
1. **Cross-Site Pricing Mismatch (`₹1,999` vs `₹4,999`):**
   - `leads.uikeylabs.com` advertises a **₹1,999 Starter Kit**, while `uikeylabs.com` (`PRICING_TIERS` in `src/data/site-data.ts`, `/` and `/pricing`) starts at **₹4,999** (`Starter`).
   - Meanwhile, `src/app/api/booking/route.ts` (`TIER_TOTALS`) and `src/lib/validators.ts` (`packageTier`) still reference `kit: 1999`, creating an inconsistency between the frontend pricing UI and backend booking schema.
   - **Resolution Plan (Phase 1):** Expose a clear, consistent **Digital Starter Kit (₹1,999 / $49 USD)** option on `/`, `/pricing`, `/payment`, and `/quote` (or clearly cross-link it as the entry tier) so both `uikeylabs.com` and `leads.uikeylabs.com` match 100%.

### P1 — High (Build Tooling, Payment Flow & QA)
2. **Non-Interactive `npm run lint` Broken (Missing ESLint Config):**
   - Running `npm run lint` triggers an interactive setup prompt (`How would you like to configure ESLint?`) because `.eslintrc.json` / `eslint.config.mjs` does not exist.
   - **Resolution Plan (Phase 1):** Add `.eslintrc.json` extending `next/core-web-vitals` and `next/typescript` so `npm run lint` runs cleanly in CI.
3. **Payment Flow Lacks Test-Mode Razorpay / PayPal Checkout:**
   - `/payment` currently supports only manual UPI QR (`8770912734@ybl`) + UTR reference entry and a `mailto:` note for international USD payments. There is no automated Razorpay/PayPal test-mode order creation or checkout flow.
   - **Resolution Plan (Phase 1):** Add a `/api/checkout/test-session` endpoint + interactive Razorpay/PayPal Test Mode selector on `/payment` (strictly test-mode / sandbox without touching live keys; real keys logged in `BLOCKERS.md`).
4. **Zero Automated Unit/Integration or Playwright E2E Tests:**
   - No unit/integration tests exist for validators, rate-limiting, encryption, or API routes, and no Playwright E2E tests verify 375px mobile & 1280px desktop flows.
   - **Resolution Plan (Phases 1–5):** Add Node test runner (`node --test`) unit/integration tests and Playwright E2E tests (`375x812` mobile + `1280x800` desktop).
5. **Email Notification (`RESEND_API_KEY`) Not Configured in Environment:**
   - `/api/inquiry` supports Resend email notifications, but `RESEND_API_KEY` is not set in `.env.local` (logged in `BLOCKERS.md`).

### P2 — Medium (Conversion, Trust, SEO & Analytics)
6. **Missing Case Studies / Client Proof Section:**
   - Homepage lacks a Case Studies section. Must add 3 clean case-study placeholder cards clearly marked `TODO` for real client metrics (never inventing fake testimonials).
7. **Missing `Service` Schema.org JSON-LD & Image Optimization:**
   - `layout.tsx` has `Organization` + `WebSite` and `page.tsx` has `FAQPage`, but `Service` schema is missing.
   - `next.config.mjs` sets `images: { unoptimized: true }` and `HomeSections.tsx` uses raw `<img>` without `width`/`height` attributes (can hurt CLS / Lighthouse).
8. **Zero Privacy-Friendly Analytics & Conversion Event Tracking:**
   - No first-party privacy-safe event tracking for CTA clicks, demo opens, region switches, inquiry submissions, or checkout starts.
   - **Resolution Plan (Phase 5):** Implement a lightweight, cookie-free `/api/analytics` endpoint + `trackEvent()` helper storing anonymized aggregate event counts (or logging cleanly without PII/cookies).
9. **Footer & Ecosystem Link Consistency:**
   - `Footer.tsx` and `Navbar.tsx` list the 6 active product subdomains (`leads`, `dmflow`, `pulse`, `studio`, `tts`, `pdf`), which all returned HTTP `200`. Need to ensure every page shares the exact same `Footer` and `Navbar` link list (verified via Playwright).

### P3 — Low (Repo Hygiene)
10. **Legacy Static HTML / Python Files in Repo Root:**
    - Old static files (`index.html`, `about.html`, `merchant-qr.html`, `server.py`, `PUSH_TO_GITHUB.bat`, `UikeyLabsHero.tsx`) remain in the repository root alongside the Next.js `src/` app. Keeping them untracked/archived or documented avoids confusion.

---

## Baseline Checks Observed (Phase 0)
- `npm.cmd run typecheck` (`tsc --noEmit`): **PASS** (0 errors)
- `npm.cmd run lint`: **FAIL / INTERACTIVE PROMPT** (missing ESLint config)
- Automated Unit / E2E Tests: **NONE PRESENT**
