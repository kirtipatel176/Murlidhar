import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const hasGa = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);
const hasClarity = Boolean(process.env.NEXT_PUBLIC_CLARITY_ID);

const scriptSources = [
  "'self'",
  "'unsafe-inline'",
  "'unsafe-eval'",
  ...(hasGa ? ["https://www.googletagmanager.com"] : []),
  ...(hasClarity ? ["https://www.clarity.ms"] : []),
].join(" ");

const connectSources = [
  "'self'",
  "https://wa.me",
  "https://api.whatsapp.com",
  ...(hasGa ? ["https://www.google-analytics.com", "https://analytics.google.com"] : []),
  ...(hasClarity ? ["https://www.clarity.ms"] : []),
  ...(isDev ? ["ws:", "wss:"] : []),
].join(" ");

const ContentSecurityPolicy = [
  "default-src 'self'",
  `script-src ${scriptSources}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  `connect-src ${connectSources}`,
  "frame-src 'self' https://maps.google.com https://www.google.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self' https://wa.me https://api.whatsapp.com",
].join("; ");

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: ContentSecurityPolicy,
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin-allow-popups",
  },
  {
    key: "Cross-Origin-Resource-Policy",
    value: "same-origin",
  },
  {
    key: "X-Permitted-Cross-Domain-Policies",
    value: "none",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
