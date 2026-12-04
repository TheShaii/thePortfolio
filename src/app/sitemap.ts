import type { MetadataRoute } from "next";
import { apps } from "@/content/apps";
import { siteUrl } from "@/lib/siteUrl";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...apps.map((app) => ({ url: `${siteUrl}/apps/${app.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
