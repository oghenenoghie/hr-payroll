import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  experimental: {
    // Default is 1MB, too small for a training slide deck or PDF upload.
    // The app-enforced 20MB cap in learning/actions.ts leaves headroom
    // under this for multipart boundary/header overhead.
    serverActions: {
      bodySizeLimit: "25mb",
    },
  },
};

export default nextConfig;
