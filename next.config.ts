import type { NextConfig } from "next";

// Only the server build includes the JavaScript SEC route. Pages exports TS/TSX routes.
const server = process.env.VERCEL === "1" || process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  output: server ? undefined : "export",
  images: {
    unoptimized: true,
  },
  pageExtensions: server ? ["ts", "tsx", "js"] : ["ts", "tsx"],
};

export default nextConfig;
