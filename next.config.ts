import type { NextConfig } from "next";

// Anything that isn't the production deployment (previews, test.supersimplemarketing.net)
// tells search engines to stay out.
const isProd = process.env.VERCEL_ENV === "production";

const nextConfig: NextConfig = {
  // Static workshop ticket page lives in public/next10/index.html.
  async rewrites() {
    return [{ source: "/next10", destination: "/next10/index.html" }];
  },
  async headers() {
    if (isProd) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
