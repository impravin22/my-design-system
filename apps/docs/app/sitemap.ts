import { getSiteUrl } from "@/lib/site";
import { componentApi } from "@impravin22/ui/api";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();
  const now = new Date();
  return [
    { url: origin, lastModified: now },
    { url: `${origin}/themes`, lastModified: now },
    { url: `${origin}/components`, lastModified: now },
    ...componentApi.map((component) => ({
      url: `${origin}/components/${component.slug}`,
      lastModified: now,
    })),
  ];
}
