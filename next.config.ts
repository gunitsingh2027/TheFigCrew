import type { NextConfig } from "next";

/*
 * Static export: `next build` writes a plain HTML/CSS/JS site to `out/`, so it can keep
 * living on GitHub Pages (or Netlify, Vercel, any static host). Each route is written as
 * `name/index.html` (served at `/name/`); small redirect pages in `public/` send the old
 * `/name.html` URLs and the legacy WordPress paths to the new ones.
 *
 * STAGING_BASE_PATH is set only by scripts/deploy-staging.sh, so the site builds with its
 * asset/link paths rooted at /staging instead of /. A normal `npm run build` (and
 * scripts/deploy.sh) leaves this unset and is unaffected.
 */
const basePath = process.env.STAGING_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};

export default nextConfig;
