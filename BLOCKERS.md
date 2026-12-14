# UIKEY LABS — Blockers & Credentials Required

Items in this file cannot be completed autonomously because they require live credentials, external dashboard actions, or real client data:

1. **Live Payment Gateway Credentials (Razorpay & PayPal):**
   - `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET` (Test & Live)
   - `PAYPAL_CLIENT_ID` & `PAYPAL_CLIENT_SECRET` (Sandbox & Live)
   - *Current Status:* Payment checkout uses UPI QR + Test-Mode simulation until live gateway credentials are added to Vercel Environment Variables.

2. **Email Notification API Key (`RESEND_API_KEY`):**
   - `/api/inquiry` is wired to send email alerts via Resend (`https://api.resend.com/emails`), but `RESEND_API_KEY` and `NOTIFY_EMAIL` must be added in `.env.local` and Vercel Environment Variables.

3. **Real Client Case Studies (`TODO` in `src/components/HomeSections.tsx`):**
   - 3 structured Case Study placeholder slots are provided on the homepage. Replace the `TODO` placeholders with verified client names, before/after metrics, and live URLs once approved by clients.
