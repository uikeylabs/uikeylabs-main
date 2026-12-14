# UIKEY LABS — Products & Software Plans Status

This document tracks every hidden product and software subscription plan stored in `src/config/products.ts` and `src/config/plans.ts`. No product or plan data has been deleted; items are gated behind `ready` / `visible` flags for payment gateway and compliance review.

## 1. Software Products (`src/config/products.ts`)

| Product | Slug / Target Route | Current `ready` | What Is Missing Before Going Live |
| --- | --- | --- | --- |
| **DMFlow** | `/products/dmflow` | `false` | Dedicated `/products/dmflow` page, live onboarding flow, and pricing tier link. |
| **UikeyLeads** | `/products/uikeyleads` | `false` | Dedicated `/products/uikeyleads` page, self-serve signup, and billing integration. |
| **UikeyPulse** | `/products/uikeypulse` | `false` | Dedicated `/products/uikeypulse` page, workspace console, and documentation. |
| **Uikey Voice AI** | `/products/uikey-voice-ai` | `false` | Dedicated `/products/uikey-voice-ai` page, credit metering, and sample player. |
| **Uikey PDF Suite** | `/products/uikey-pdf-suite` | `false` | Dedicated `/products/uikey-pdf-suite` page on `uikeylabs.com`. |
| **Uikey AI Studio** | `/products/uikey-ai-studio` | `false` | Dedicated `/products/uikey-ai-studio` page, GPU quota, and sample gallery. |
| **Uikey Sync** | `/products/uikey-sync` | `false` | Dedicated `/products/uikey-sync` page and audio upload quota. |
| **Uikey Vault** | `/products/uikey-vault` | `false` | Dedicated `/products/uikey-vault` page, storage quotas, and billing. |

## 2. Software Subscription Plans (`src/config/plans.ts`)

| Plan | INR Price | USD Price | Current `visible` | What Is Missing Before Going Live |
| --- | --- | --- | --- | --- |
| **Starter Plan** | ₹199/mo | $3/mo | `false` | Self-serve SaaS dashboard, credit ledger, and subscription renewal webhooks. |
| **Pro Plan** | ₹499/mo | $7/mo | `false` | Self-serve SaaS dashboard, credit ledger, and subscription renewal webhooks. |
| **Business Suite** | ₹999/mo | $12/mo | `false` | Self-serve SaaS dashboard, credit ledger, and multi-seat team billing. |

## 3. Currently Active & Visible Offerings

- **Website Engineering Packages:** Starter (₹4,999 / $149 USD), Growth (₹9,999 / $299 USD), Pro + Local SEO (₹14,999 / $499 USD)
- **Digital Starter Kit:** ₹1,999 / $49 USD
- **9 Industry Website Demos:** `/demos/*.html`
- **Free Browser Tools:** Shop UPI QR Maker (`/merchant-qr`), Official Quotation PDF Tool (`/quote`)
- **Compliance & Portal Pages:** `/pricing`, `/about`, `/contact`, `/terms`, `/privacy`, `/refund-policy`, `/security`, `/portal`, `/payment`
