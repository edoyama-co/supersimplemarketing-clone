import type { NextConfig } from "next";

// Anything that isn't the production deployment (previews, test.supersimplemarketing.net)
// tells search engines to stay out.
const isProd = process.env.VERCEL_ENV === "production";

const nextConfig: NextConfig = {
  // Meta comment auto-replies use both words; both land on the freebie page.
  async redirects() {
    return [
      { source: "/scorecard", destination: "/message", permanent: false },
      // Workshop page moved 2026-12-16; old links, QR codes and ads still say /next10.
      { source: "/next10", destination: "/messaging", permanent: false },
    ];
  },
  async headers() {
    if (isProd) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
