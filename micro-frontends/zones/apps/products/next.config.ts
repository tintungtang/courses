import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/products",
  transpilePackages: ["@mfe-demo/ui", "@zones/types", "@zones/data"]
};

export default nextConfig;
