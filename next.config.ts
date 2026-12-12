import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/webp"], minimumCacheTTL: 86400 },
  async headers() { return [{source:"/hero/optimized/:path*",headers:[{key:"Cache-Control",value:"public, max-age=31536000, immutable"}]},{source:"/hero/originals/:path*",headers:[{key:"Cache-Control",value:"public, max-age=3600, stale-while-revalidate=86400"}]}]; },
};

export default nextConfig;
