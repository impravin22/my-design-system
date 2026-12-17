// Imported by next.config.ts: keep this file free of "@/" aliases and React or Next.js imports.
import { resolveBasePath, resolveSiteUrl } from "@impravin22/registry/site-url";

/** Public origin of the docs site and registry, shared with the registry build. */
export function getSiteUrl(): string {
  return resolveSiteUrl();
}

/** Path prefix the docs are served under, derived from the site URL. */
export function getBasePath(): string {
  return resolveBasePath();
}

export const githubUrl = "https://github.com/impravin22/my-design-system";
