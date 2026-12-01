import type { NextConfig } from "next";

const isGithubActions = process.env.GITHUB_ACTIONS === 'true';
const isDev = process.env.NODE_ENV === 'development';
const repoName = 'zacznijmy-mowic-po-polsku';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: isDev ? undefined : 'export',
  basePath: isGithubActions ? `/${repoName}` : '',
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubActions ? `/${repoName}` : '',
  },
  ...(isDev
    ? {
        async rewrites() {
          const apiPort = process.env.API_PORT || '4000';
          return [
            {
              source: '/api/:path*',
              destination: `http://127.0.0.1:${apiPort}/api/:path*`,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
