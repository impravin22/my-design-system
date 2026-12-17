import type { NextConfig } from "next";
import { basePathFromEnv } from "./lib/base-path";

const basePath = basePathFromEnv();

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Same prefix for routes and `/_next` assets. Empty keeps local dev at `/`.
  basePath,
  assetPrefix: basePath,
  // `route/index.html` so GitHub Pages serves `/route/` without a rewrite.
  trailingSlash: true,
  transpilePackages: ["@impravin22/ui", "@impravin22/tokens", "@impravin22/registry"],
  poweredByHeader: false,
};

export default nextConfig;
