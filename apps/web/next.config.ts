import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@ayursetu/ui',
    '@ayursetu/types',
    '@ayursetu/validations',
    '@ayursetu/utils',
  ],
  experimental: {
    optimizePackageImports: ['@ayursetu/ui', 'lucide-react'],
  },
  reactStrictMode: true,
};

export default nextConfig;
