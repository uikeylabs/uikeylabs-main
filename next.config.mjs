/** @type {import('next').NextConfig} */
const cspHeader = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.tailwindcss.com https://checkout.razorpay.com https://www.paypal.com https://www.sandbox.paypal.com https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https://api.qrserver.com https://www.paypalobjects.com https://cdn.razorpay.com",
  "frame-src 'self' https://api.razorpay.com https://checkout.razorpay.com https://www.paypal.com https://www.sandbox.paypal.com https://challenges.cloudflare.com",
  "connect-src 'self' https://*.supabase.co https://api.razorpay.com https://lumberjack.razorpay.com https://www.paypal.com https://www.sandbox.paypal.com https://api-m.paypal.com https://api-m.sandbox.paypal.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Content-Security-Policy",
    value: cspHeader,
  },
];

const nextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/(login|signup|forgot-password)",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/demo/:slug", destination: "/demos/:slug.html", permanent: false },
      { source: "/products/:slug*", destination: "/pricing", permanent: false },
      { source: "/tools/:slug*", destination: "/pricing", permanent: false },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/privacy.html", destination: "/privacy", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/privacy-policy.html", destination: "/privacy", permanent: true },
      { source: "/terms.html", destination: "/terms", permanent: true },
      { source: "/pricing.html", destination: "/pricing", permanent: true },
      { source: "/refund", destination: "/refund-policy", permanent: true },
      { source: "/refund.html", destination: "/refund-policy", permanent: true },
      { source: "/refund-policy.html", destination: "/refund-policy", permanent: true },
      { source: "/shipping", destination: "/refund-policy", permanent: true },
      { source: "/shipping.html", destination: "/refund-policy", permanent: true },
      { source: "/legal", destination: "/security", permanent: true },
      { source: "/legal.html", destination: "/security", permanent: true },
      { source: "/merchant-qr.html", destination: "/merchant-qr", permanent: true },
      { source: "/quote.html", destination: "/quote", permanent: true },
      { source: "/payment.html", destination: "/payment", permanent: true },
      { source: "/dashboard", destination: "/portal", permanent: true },
      { source: "/dashboard.html", destination: "/portal", permanent: true },
      { source: "/login.html", destination: "/login", permanent: true },
    ];
  },
};

export default nextConfig;
