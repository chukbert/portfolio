import type { MetadataRoute } from "next";
import { allCaseStudies, profile } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.siteUrl, priority: 1 },
    ...allCaseStudies.map((c) => ({ url: `${profile.siteUrl}/work/${c.slug}`, priority: 0.8 })),
  ];
}
