import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // <-- Add this line to enable static exports
 
  trailingSlash: true, // <-- Add this to fix 403 Forbidden issues on static page reloads
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
