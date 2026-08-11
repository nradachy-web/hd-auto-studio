import type { NextConfig } from "next";

/**
 * HD Auto Studio — static export for GitHub Pages, served at the domain
 * root, so no basePath. Images are pre-rendered to webp at four widths at
 * build-prep time (scripts/process-photos.py), which is why the built-in
 * optimizer is off: with output: "export" it isn't available anyway.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
