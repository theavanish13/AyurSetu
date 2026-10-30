import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@ayursetu/ui",
    "@ayursetu/types",
    "@ayursetu/validations",
    "@ayursetu/utils",
    "@ayursetu/api-client",
  ],
  reactStrictMode: true,
};

export default nextConfig;
