const DEFAULT_SITE_URL = "https://impravin22.github.io/my-design-system";

export function getSiteUrl(): string {
  const value = (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).trim().replace(/\/$/, "");
  if (/localhost|127\.0\.0\.1/i.test(value)) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be a public origin.");
  }
  return value;
}

/** Absolute URL for an HTML route, with the trailing slash the static export emits. */
export function pageUrl(pathname: string): string {
  const origin = getSiteUrl();
  if (!pathname || pathname === "/") return `${origin}/`;
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${origin}${path.replace(/\/+$/, "")}/`;
}

export const githubUrl = "https://github.com/impravin22/my-design-system";
