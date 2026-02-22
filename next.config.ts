import type { NextConfig } from "next";


const nextConfig: NextConfig = {
  reactStrictMode: false,
  images: {
    remotePatterns: [
      // images.unsplash.com
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      // eu-west-2.graphassets.com
      {
        protocol: "https",
        hostname: "eu-west-2.graphassets.com",
        pathname: "/**",
      },
      // Googleusercontent (for Google OAuth profile pics)
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;