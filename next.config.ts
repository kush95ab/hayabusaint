import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash:true,
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    "*.ngrok-free.dev",
    "*.ngrok.app",
  ],
};

export default nextConfig;
