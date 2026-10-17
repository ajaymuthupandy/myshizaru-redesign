import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Hide the Next.js "N" badge during development; build errors still show.
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  // Fewer widths and one format/quality = fewer optimized variants to generate and cache on Vercel.
  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [64, 128, 256, 384],
    qualities: [75],
    minimumCacheTTL: 604800, // 7 days; give a replaced image a new filename to bust it sooner
  },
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
