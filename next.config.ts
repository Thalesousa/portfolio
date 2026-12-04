import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 404 global: o layout raiz fica em app/[lang], então a 404 de URLs fora dele precisa do próprio <html>.
  experimental: { globalNotFound: true },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/Thalesousa/**/port/.github/**",
      },
    ],
  },
};

export default nextConfig;
