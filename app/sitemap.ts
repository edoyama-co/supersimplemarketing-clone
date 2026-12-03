import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://supersimplemarketing.net";
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, priority: 1 },
    { url: `${base}/services`, lastModified: now, priority: 0.8 },
    { url: `${base}/church-social-media`, lastModified: now, priority: 0.8 },
    { url: `${base}/rank`, lastModified: now, priority: 0.8 },
    { url: `${base}/terms`, lastModified: now, priority: 0.2 },
    { url: `${base}/privacy`, lastModified: now, priority: 0.2 },
  ];
}
