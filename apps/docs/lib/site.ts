const DEFAULT_SITE_URL = "https://my-design-system.impravin22.dev";

export function getSiteUrl(): string {
  const value = (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).trim().replace(/\/$/, "");
  if (/localhost|127\.0\.0\.1/i.test(value)) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be a public origin.");
  }
  return value;
}

export const githubUrl = "https://github.com/impravin22/my-design-system";
