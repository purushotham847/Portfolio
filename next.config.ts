import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static HTML export so the site can be served by GitHub Pages.
  output: "export",
  // Project sites are served from https://<user>.github.io/<repo>/
  basePath,
  assetPrefix: basePath || undefined,
  // The Next.js image optimizer is unavailable with static export.
  images: {
    unoptimized: true,
  },
  // Emit /route/index.html so GitHub Pages resolves routes reliably.
  trailingSlash: true,
  reactCompiler: true,
};

export default nextConfig;
