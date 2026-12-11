import type { MetadataRoute } from "next";
import { getSitemapData } from "@/lib/queries";
import { SITE_URL } from "@/lib/site";

// Sơ đồ trang tại /sitemap.xml, giúp Google tìm thấy mọi trang app.
// Khi có hơn ~50.000 URL, hãy chia nhỏ bằng generateSitemaps().
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { apps, categories, developers } = await getSitemapData();
  return [
    { url: `${SITE_URL}/`, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/category`, changeFrequency: "weekly", priority: 0.6 },
    ...categories.map((c) => ({
      url: `${SITE_URL}/category/${c.slug}`,
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
    ...apps.map((a) => ({
      url: `${SITE_URL}/app/${a.packageName}`,
      lastModified: a.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...developers.map((d) => ({
      url: `${SITE_URL}/developer/${d.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.4,
    })),
  ];
}
