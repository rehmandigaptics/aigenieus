import type { NextConfig } from "next";

/**
 * GITHUB_PAGES=true builds plain files for GitHub Pages, which serves the site
 * from a sub-path and has no server. Everything else keeps the normal setup.
 */
const forPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // Neither works with a static export.
  cacheComponents: !forPages,
  partialPrefetching: !forPages,
  ...(forPages && {
    output: "export",
    basePath: process.env.NEXT_PUBLIC_BASE_PATH,
    trailingSlash: true,
    // Leaves out robots.ts and sitemap.ts, which only work at the root of a domain.
    pageExtensions: ["tsx"],
    images: { loader: "custom", loaderFile: "./lib/pages-image-loader.ts" },
  }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
