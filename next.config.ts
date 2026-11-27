import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve the large PNG mock-ups as AVIF/WebP at the size each screen needs.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
