import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export so the site can be served by GitHub Pages (or any static host).
  output: "export",
  // GitHub Pages serves /about/ as /about/index.html, so keep trailing slashes.
  trailingSlash: true,
  // The image optimizer needs a server; images are pre-optimized by `npm run images` instead.
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
