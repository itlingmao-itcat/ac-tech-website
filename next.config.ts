import type { NextConfig } from "next";

// Prefer explicit NEXT_PUBLIC_BASE_PATH. Custom domains use "" (site root).
// Project pages under github.io/<repo> can set NEXT_PUBLIC_BASE_PATH=/<repo>.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // GitHub project pages: https://<user>.github.io/<repo>/
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  trailingSlash: true,
};

export default nextConfig;
