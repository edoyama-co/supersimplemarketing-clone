import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // Previews and test domains are never indexed; only production is.
  if (process.env.VERCEL_ENV !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://supersimplemarketing.net/sitemap.xml",
  };
}
