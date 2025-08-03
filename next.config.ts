import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatar.iran.liara.run",
        pathname: "/public/**",
      },
      // Also add your API domain if it's external
      {
        protocol: "https",
        hostname: "melo-server-03xm.onrender.com",
        pathname: "/assets/**",
      },
    ],
  },
};

export default nextConfig;
