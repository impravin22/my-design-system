import { resolveSiteUrl } from "@impravin22/registry/site-url";

/** Public origin of the docs site and registry, validated by the same parser as the registry build. */
export function getSiteUrl(): string {
  return resolveSiteUrl();
}

/** Absolute URL for an HTML route, with the trailing slash the static export emits. */
export function pageUrl(pathname: string): string {
  const origin = getSiteUrl();
  if (!pathname || pathname === "/") return `${origin}/`;
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${origin}${path.replace(/\/+$/, "")}/`;
}

export const githubUrl = "https://github.com/impravin22/my-design-system";
