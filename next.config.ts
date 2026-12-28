import type { NextConfig } from "next";

// Na GitHub Pages sajt živi u podfolderu (/ime-repozitorijuma).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
