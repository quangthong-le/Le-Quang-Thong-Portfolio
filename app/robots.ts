import type { MetadataRoute } from "next";
import { siteContent } from "@/src/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(siteContent.productionUrl
      ? { sitemap: `${siteContent.productionUrl}/sitemap.xml` }
      : {}),
  };
}
