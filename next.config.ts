import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The old WordPress placeholder page
  async redirects() {
    return [
      { source: "/hello-world", destination: "/", permanent: true },
      // Family renamed Corporate Gifting -> Brand Experience (2026-11-28); keep old links working.
      { source: "/solutions/corporate-gifting", destination: "/solutions/brand-experience", permanent: true },
    ];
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
