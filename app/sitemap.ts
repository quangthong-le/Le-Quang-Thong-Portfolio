import type { MetadataRoute } from "next";
import { publishedProjects } from "@/src/content/projects";
import { articleInsights } from "@/src/content/insights";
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
    {
      url: `${siteContent.productionUrl}/insights`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...publishedProjects.map((project) => ({
      url: `${siteContent.productionUrl}/work/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...articleInsights.map((article) => ({
      url: `${siteContent.productionUrl}/insights/${article.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
