import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Always send titles, canonicals and language links inside <head>, also to crawlers that do not run JavaScript.
  htmlLimitedBots: /.*/,
  serverExternalPackages: ["better-sqlite3"],
  experimental: {
    // Tree-shake the all-in-one Radix and icon packages used by the Watermelon UI components.
    optimizePackageImports: ["radix-ui", "lucide-react"],
  },
  images: { formats: ["image/avif", "image/webp"] },
  async rewrites() {
    return [
      {
        source: "/bingsiteauth.xml",
        destination: "/BingSiteAuth.xml",
      },
    ];
  },
};

export default nextConfig;
