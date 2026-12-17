/**
 * The one public origin for the docs site and the shadcn registry.
 *
 * Imported by the registry build and by apps/docs, including apps/docs/next.config.ts, so it must
 * stay free of dependencies and path aliases.
 */

export const DEFAULT_SITE_URL = "https://impravin22.github.io/my-design-system";

export const SITE_URL_VARIABLES = ["REGISTRY_URL", "NEXT_PUBLIC_SITE_URL"] as const;

type Env = Readonly<Record<string, string | undefined>>;

function hasWhitespaceOrControl(value: string): boolean {
  return [...value].some((character) => {
    const code = character.codePointAt(0) ?? 0;
    return code <= 0x1f || code === 0x7f || /\s/.test(character);
  });
}

// The localhost guard (scripts/guard-localhost.mjs) fails CI on these anywhere in the output.
const LOCAL_MARKERS = /localhost|127\.0\.0\.1/i;

const PRIVATE_SUFFIXES = [".localhost", ".local", ".internal", ".lan", ".test", ".home.arpa"];
const SAFE_PATH = /^(\/[A-Za-z0-9._~-]+)*$/;

/**
 * True for hosts that are not a public DNS name: localhost, single-label names, private suffixes,
 * and every IP literal. The URL parser has already turned forms such as 127.1 or 0x7f.0.0.1 into
 * dotted IPv4.
 */
function isNonPublicHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/\.$/, "");
  if (host === "localhost" || !host.includes(".")) return true;
  if (host.startsWith("[") || /^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return true;
  return PRIVATE_SUFFIXES.some((suffix) => host.endsWith(suffix));
}

/**
 * Validates one origin value and returns it normalised: lower-case host, no default port, no
 * trailing slash. Throws when the value is not a public https URL without query, fragment or
 * credentials, since it is written into registry JSON, llms.txt and the docs base path.
 */
export function normaliseSiteUrl(raw: string, variable = "site URL"): string {
  const value = raw.trim();
  if (hasWhitespaceOrControl(value)) {
    throw new Error(`${variable} must not contain whitespace or control characters.`);
  }
  if (!/^https:\/\/[^/]/i.test(value)) {
    throw new Error(`${variable} must be an absolute https URL. Received "${value}".`);
  }
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${variable} must be an absolute https URL. Received "${value}".`);
  }
  if (isNonPublicHost(url.hostname) || LOCAL_MARKERS.test(value)) {
    throw new Error(`${variable} must be a public origin. Received "${value}".`);
  }
  if (url.username || url.password) {
    throw new Error(`${variable} must not contain credentials.`);
  }
  if (url.search || url.hash || value.includes("?") || value.includes("#")) {
    throw new Error(`${variable} must not have a query or fragment. Received "${value}".`);
  }
  const pathname = url.pathname.replace(/\/+$/, "");
  if (!SAFE_PATH.test(pathname) || pathname.split("/").some((segment) => segment === "." || segment === "..")) {
    throw new Error(
      `${variable} path may only hold letters, digits, ".", "_", "~" and "-" between single slashes. Received "${value}".`,
    );
  }
  return `${url.origin}${pathname}`;
}

/**
 * Resolves the site URL from REGISTRY_URL or NEXT_PUBLIC_SITE_URL, falling back to the GitHub
 * Pages address. Both variables may be set only when they name the same URL, so the registry and
 * the docs base path can never disagree.
 */
export function resolveSiteUrl(env: Env = process.env): string {
  const given = SITE_URL_VARIABLES.flatMap((variable) => {
    const value = env[variable]?.trim();
    return value ? [{ variable, url: normaliseSiteUrl(value, variable) }] : [];
  });
  const [first, second] = given;
  if (first && second && first.url !== second.url) {
    throw new Error(
      `REGISTRY_URL (${first.url}) and NEXT_PUBLIC_SITE_URL (${second.url}) differ. Set one, or set both to the same URL.`,
    );
  }
  return first?.url ?? DEFAULT_SITE_URL;
}

/**
 * Path prefix the site is served under: "/my-design-system" for the GitHub Pages address, "" for
 * a site at a domain root, which is what Next.js expects for no base path.
 */
export function resolveBasePath(env: Env = process.env): string {
  return new URL(resolveSiteUrl(env)).pathname.replace(/\/+$/, "");
}
