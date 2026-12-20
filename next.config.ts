import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Hosts that Next.js may resize images from. See IMAGE_HOSTS in gear-image.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.ibb.co" },
    ],
  },
  experimental: {
    // Gear photos are sent through a Server Action, and the default is 1 MB.
    serverActions: { bodySizeLimit: "5mb" },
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
