import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emits .next/standalone with a minimal server.js and only the traced
  // node_modules files. Keeps the self-hosted Docker image small.
  output: "standalone",
};

export default nextConfig;
