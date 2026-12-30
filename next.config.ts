import type { NextConfig } from "next";

// GitHub Pages serves plain files, so the site is exported to ./out.
// The deploy workflow fills in BASE_PATH: empty for <user>.github.io,
// "/<repo>" for any other repository name.
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.BASE_PATH || "",
  images: { unoptimized: true },
};

export default nextConfig;
