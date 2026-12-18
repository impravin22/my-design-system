import { pageUrl } from "@/lib/site";
import { componentApi } from "@impravin22/ui/api";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: pageUrl("/"), lastModified: now },
    { url: pageUrl("/themes"), lastModified: now },
    { url: pageUrl("/templates"), lastModified: now },
    { url: pageUrl("/templates/support"), lastModified: now },
    { url: pageUrl("/components"), lastModified: now },
    ...componentApi.map((component) => ({
      url: pageUrl(`/components/${component.slug}`),
      lastModified: now,
    })),
  ];
}
