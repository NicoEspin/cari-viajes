import type { MetadataRoute } from "next";
import { excursions } from "@/content/excursions";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  // Add lastModified only when we track actual content updates, not build dates.
  return [
    {
      url: `${siteUrl}/`,
    },
    {
      url: `${siteUrl}/excursiones`,
    },
    ...excursions.map((excursion) => ({
      url: `${siteUrl}/excursiones/${excursion.slug}`,
    })),
  ];
}
