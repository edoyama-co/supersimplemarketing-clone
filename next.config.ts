import type { NextConfig } from "next";

// Anything that isn't the production deployment (previews, test.supersimplemarketing.net)
// tells search engines to stay out.
const isProd = process.env.VERCEL_ENV === "production";

const nextConfig: NextConfig = {
  async headers() {
    if (isProd) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
