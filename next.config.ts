import type { NextConfig } from "next";

// Auf GitHub Pages liegt die Seite unter /jkob-website/. Der Wert wird im
// GitHub-Workflow gesetzt; lokal (npm run dev) bleibt er leer.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  experimental: { agentUpgrade: "security" },
};

export default nextConfig;
