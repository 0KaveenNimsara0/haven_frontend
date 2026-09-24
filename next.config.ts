import type { NextConfig } from "next";

const isProductionBuild = process.env.NODE_ENV === "production";
const repo = "haven_frontend";

// Use basePath and assetPrefix in production so static export works under username.github.io/haven_frontend/
const basePath = isProductionBuild ? `/${repo}` : "";
const assetPrefix = isProductionBuild ? `/${repo}/` : "";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: assetPrefix || undefined,
};

export default nextConfig;
