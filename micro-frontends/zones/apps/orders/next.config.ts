import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/orders",
  transpilePackages: ["@mfe-demo/ui", "@zones/types", "@zones/data"]
};

export default nextConfig;
