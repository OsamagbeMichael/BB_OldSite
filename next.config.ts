import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Lets a phone on the same wifi load the dev server. This is the Mac's
  // wifi address; if the router hands out a new one, update it here.
  allowedDevOrigins: ["192.168.1.50"],
  images: {
    // Stock photos are hot-linked from Unsplash until we have our own.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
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
