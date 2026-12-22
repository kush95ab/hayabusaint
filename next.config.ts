import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    "*.ngrok-free.dev",
    "*.ngrok.app",
  ],
};

export default nextConfig;
