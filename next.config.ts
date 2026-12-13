import type { NextConfig } from "next";

/**
 * Output mode
 * - Default: static export (`out/`), deployable to Vercel or any static host.
 * - WT_OUTPUT=server: regular Next.js server build (needed once a backend, API
 *   routes or on-demand image optimisation are added). Same pages, same content.
 */
const isStaticExport = process.env.WT_OUTPUT !== "server";

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : undefined,
  // /about -> /about/index.html: works on every static host without rewrites.
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // The static export has no image optimisation server. Ship images already
    // resized/compressed (WebP/AVIF) in /public.
    unoptimized: isStaticExport,
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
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
