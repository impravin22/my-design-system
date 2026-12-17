import type { NextConfig } from "next";
import { getBasePath } from "./lib/site";

const nextConfig: NextConfig = {
  // Static HTML export for GitHub Pages. The base path follows the site URL (REGISTRY_URL or
  // NEXT_PUBLIC_SITE_URL), so a move to a domain root only needs a new URL.
  output: "export",
  basePath: getBasePath(),
  transpilePackages: ["@impravin22/ui", "@impravin22/tokens", "@impravin22/registry"],
  poweredByHeader: false,
};

export default nextConfig;
