import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Hosts that Next.js may resize images from. See IMAGE_HOSTS in gear-image.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.ibb.co" },
    ],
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
