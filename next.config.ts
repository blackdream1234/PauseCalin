import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    qualities: [75, 85],
    formats: ["image/webp"],
  },
  turbopack: {
    root: process.cwd(),
  },
  allowedDevOrigins: ["172.20.10.3", "192.168.1.19"],
};

export default nextConfig;
