import type { MetadataRoute } from "next";
import { properties } from "@/data/properties";
import { pagePath, site } from "@/config/site";

// Necessário para o build estático (GitHub Pages).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}${pagePath("/imoveis")}`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    ...properties.map((p) => ({
      url: `${site.url}${pagePath(`/imoveis/${p.slug}`)}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: [p.images[0].src],
    })),
  ];
}
