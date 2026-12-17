/** Root-relative prefix for `basePath` and `assetPrefix`. Empty serves the app at `/`. */
export function basePathFromEnv(raw: string | undefined = process.env.NEXT_PUBLIC_BASE_PATH): string {
  const value = (raw ?? "").trim();
  if (!value || value === "/") return "";
  const withLeadingSlash = value.startsWith("/") ? value : `/${value}`;
  return withLeadingSlash.replace(/\/+$/, "");
}
