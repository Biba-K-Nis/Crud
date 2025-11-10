// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // НИЧЕГО лишнего тут не ставим
  // НЕ ставим output: 'export'
  // НЕ ставим basePath
  // НЕ ставим experimental.appDir = false
  reactStrictMode: true,
};

export default nextConfig;
