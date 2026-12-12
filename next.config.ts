import type { NextConfig } from "next";

/**
 * STANDALONE=1 بيطلع نسخة production مستقلة تتشغل بـ node server.js
 * (مفيدة لو هترفع على سيرفر). على Vercel مش محتاجها، فسايبينها اختيارية.
 */
const nextConfig: NextConfig = {
  output: process.env.STANDALONE === "1" ? "standalone" : undefined,
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
