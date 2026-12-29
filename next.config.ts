import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Few sizes + long cache: stays inside the free Vercel image quota.
    formats: ["image/webp"],
    deviceSizes: [640, 1080, 1920],
    imageSizes: [256, 384],
    minimumCacheTTL: 31536000,
  },
};

export default nextConfig;
