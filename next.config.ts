import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/projects/centre-medical/", destination: "/projects/centre-medical-de-yehoshoua/", permanent: true },
      { source: "/projects/calendly-template/", destination: "/projects/nextjs-calendly-landing-template/", permanent: true },
      { source: "/projects/synced-lyrics/", destination: "/projects/", permanent: true },
    ];
  },
};

export default nextConfig;
