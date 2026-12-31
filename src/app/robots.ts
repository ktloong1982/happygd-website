import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/data/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_INFO.websiteUrl}/sitemap.xml`,
  };
}
