import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@impravin22/ui", "@impravin22/tokens"],
  poweredByHeader: false,
};

export default nextConfig;
