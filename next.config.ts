import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i2.seadn.io",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "raw2.seadn.io",
        pathname: "/**",
      },
    ],
  },
  env: {
    openSeaKey: process.env.openSeaKey,
  },
};

export default nextConfig;
