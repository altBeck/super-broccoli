import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  reactStrictMode: true,
  devIndicators: { position: "bottom-right" },
  // AVIF first: the grainy backgrounds come out about half the size of WebP.
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
