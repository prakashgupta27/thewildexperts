import type { MetadataRoute } from "next";
import { safaris } from "@/lib/safaris";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/safaris`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/stays`, changeFrequency: "monthly", priority: 0.8, images: [`${site.url}/images/stays.webp`] },
    // { url: `${site.url}/terms`, changeFrequency: "yearly", priority: 0.3 },
    // { url: `${site.url}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    ...safaris.map((s) => ({
      url: `${site.url}/safaris/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${site.url}${s.gallery[0].src}`],
    })),
  ];
}
