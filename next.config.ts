import type { NextConfig } from "next";

const assetCacheHeaders = [
  {
    key: "Cache-Control",
    value: "public, max-age=2592000, stale-while-revalidate=604800",
  },
];

const nextConfig: NextConfig = {
  compress: true,
  async headers() {
    return ["/images/:path*", "/certificates/:path*", "/logos/:path*", "/fonts/:path*"].map(
      (source) => ({
        source,
        headers: assetCacheHeaders,
      }),
    );
  },
};

export default nextConfig;