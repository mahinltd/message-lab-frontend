import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    cpus: 1,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  async headers() {
    const isDevelopment = process.env.NODE_ENV !== "production";
    const apiOrigin = new URL(process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1").origin;
    const scriptSources = [
      "'self'",
      "'unsafe-inline'",
      ...(isDevelopment ? ["'unsafe-eval'"] : []),
      "https://www.googletagmanager.com",
      "https://connect.facebook.net",
      "https://analytics.tiktok.com",
      "https://accounts.google.com",
      "https://challenges.cloudflare.com",
    ];
    const csp = [
      `default-src 'self'`,
      `base-uri 'self'`,
      `object-src 'none'`,
      `script-src ${scriptSources.join(" ")}`,
      `script-src-attr 'none'`,
      `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`,
      `font-src 'self' data: https://fonts.gstatic.com`,
      `img-src 'self' data: blob: https://*.cloudinary.com https://www.facebook.com https://connect.facebook.net https://lh3.googleusercontent.com`,
      `connect-src 'self' ${apiOrigin} https://www.google-analytics.com https://analytics.google.com https://connect.facebook.net https://www.facebook.com https://analytics.tiktok.com https://accounts.google.com https://challenges.cloudflare.com`,
      `frame-src 'self' https://accounts.google.com https://challenges.cloudflare.com`,
      `worker-src 'self' blob:`,
      `form-action 'self'`,
    ].join("; ");

    return [
      {
        source: "/MessageLab.apk",
        headers: [
          { key: "Content-Type", value: "application/vnd.android.package-archive" },
          { key: "Content-Disposition", value: 'attachment; filename="MessageLab.apk"' },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
    ];
  },
};

export default nextConfig;
