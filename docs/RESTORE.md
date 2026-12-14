# How to Restore Hidden Products, Plans & Gateway Badges

All product and plan data is preserved in `src/config/products.ts` and `src/config/plans.ts`. Full pre-trim code is also preserved on the `backup-before-trim` branch and `full-site-v1` Git tag.

## 1. Re-enable a Product (`src/config/products.ts`)
1. Build the product's dedicated page under `src/app/products/<slug>/page.tsx` with description, features, working request/checkout flow, and pricing/contact info.
2. Remove any matching redirect in `next.config.mjs` if needed, or keep `/products/:slug*` only for unready slugs.
3. Open `src/config/products.ts` and change `ready: false` to `ready: true` for that product.
   - This automatically restores the product in the Navbar `Products` dropdown, Footer `Software Offerings`, Homepage `Product Ecosystem` grid, and `sitemap.xml`.

## 2. Re-enable Software Subscription Plans (`src/config/plans.ts`)
1. Open `src/config/plans.ts` and change `visible: false` to `visible: true` on the plans you want to publish (`sub-starter`, `sub-pro`, `sub-business`).
   - This automatically restores the `Software Subscription Plans` section on `/` and `/pricing`.

## 3. Show Footer Razorpay & PayPal Badges
1. Set `NEXT_PUBLIC_PAYMENTS_LIVE=true` in Vercel Environment Variables (and `.env.local` for local preview).

## 4. Verify & Redeploy
```bash
npm run lint
npm run typecheck
npm run build
git add -A && git commit -m "Enable ready products/plans" && git push
```

## 5. Emergency Full Rollback
To inspect or restore the exact state prior to trimming:
```bash
git checkout full-site-v1
# or
git checkout backup-before-trim
```
