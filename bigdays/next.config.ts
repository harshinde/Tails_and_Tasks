import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // This app lives beside another Next.js project. Pin the root so the
  // parent lockfile and Tailwind PostCSS config are not picked up.
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
