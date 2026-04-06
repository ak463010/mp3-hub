import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  middlewareClientMaxBodySize: '100mb',
  experimental: {
    serverActions: {
      bodySizeLimit: '100mb',
    },
  },
};

export default nextConfig;
