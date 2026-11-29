import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    // Old case study URLs from the previous version of the site.
    return [
      { source: "/seha", destination: "/work/seha", permanent: true },
      { source: "/paham-pajak", destination: "/work/paham-pajak", permanent: true },
      { source: "/creator-pulse", destination: "/#more", permanent: true },
      { source: "/komate", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
