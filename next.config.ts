import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    // The source artwork is already exported as PNG; skipping the optimizer
    // keeps local preview and deployment simple and avoids CPU-heavy transforms.
    unoptimized: true,
  },
  experimental: {
    viewTransition: true,
  },
};

export default nextConfig;
