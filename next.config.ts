import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/dam", destination: "/", permanent: true }];
  },
};

export default nextConfig;
