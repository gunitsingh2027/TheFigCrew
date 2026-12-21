import type { NextConfig } from "next";

/*
 * Static export: `next build` writes a plain HTML/CSS/JS site to `out/`, so it can keep
 * living on GitHub Pages (or Netlify, Vercel, any static host). Each route is written as
 * `name/index.html` (served at `/name/`); small redirect pages in `public/` send the old
 * `/name.html` URLs and the legacy WordPress paths to the new ones.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
