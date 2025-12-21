import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    // Allow local images from public directory
    unoptimized: process.env.NODE_ENV === "development",
    domains: ['localhost'],
  },
};

export default nextConfig;
