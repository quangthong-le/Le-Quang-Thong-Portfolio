import type { MetadataRoute } from "next";
import { publishedProjects } from "@/src/content/projects";
import { siteContent } from "@/src/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteContent.productionUrl) {
    return [];
  }

  return [
    {
      url: siteContent.productionUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...publishedProjects.map((project) => ({
      url: `${siteContent.productionUrl}/work/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
