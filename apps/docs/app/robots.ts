import { getSiteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";

// Rendered once at build time for the static GitHub Pages export.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
