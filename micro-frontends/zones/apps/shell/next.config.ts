import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@mfe-demo/ui", "@zones/types", "@zones/data"],
  async rewrites() {
    return [
      {
        source: "/products",
        destination: "https://github.com/"
      },
      {
        source: "/products/:path*",
        destination: "http://localhost:3001/products/:path*"
      },
      {
        source: "/orders",
        destination: "http://localhost:3002/orders"
      },
      {
        source: "/orders/:path*",
        destination: "http://localhost:3002/orders/:path*"
      }
    ];
  }
};

export default nextConfig;
