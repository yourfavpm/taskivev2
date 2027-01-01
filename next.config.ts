import type { NextConfig } from "next";

/**
 * Baseline response headers. The CSP allows Vercel Analytics and nothing else
 * third-party, so adding a new script means adding it here deliberately.
 */
const csp = [
  "default-src 'self'",
  // Next injects small inline bootstrap scripts, so 'unsafe-inline' is needed.
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://va.vercel-scripts.com https://vitals.vercel-insights.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/case-studies", destination: "/work", permanent: true },
      { source: "/case-studies/:slug", destination: "/work/:slug", permanent: true },
      { source: "/services/ai-intelligent-automation", destination: "/services/ai-automation", permanent: true },
      { source: "/services/fractional-cto-technical-advisory", destination: "/services/fractional-cto", permanent: true },
      { source: "/outsourced-product-teams", destination: "/dedicated-product-teams", permanent: true },
      { source: "/services/dedicated-product-development-teams", destination: "/dedicated-product-teams", permanent: true },
      { source: "/build-an-outsourced-team", destination: "/build-a-product-team", permanent: true },
      // D10, confirmed by the business owner. TASK-070 builds the page at
      // the new path; this keeps every existing link and any printed
      // material working. A config redirect wins over a page file, so the
      // old app/start-engagement folder is unreachable and can be deleted.
      { source: "/start-engagement", destination: "/start-an-engagement", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The form endpoints should never be cached or indexed.
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
