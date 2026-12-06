import type { NextConfig } from "next";

// Static export is used for GitHub Pages. Normal builds (Vercel) stay
// unaffected unless NEXT_EXPORT=1 is set.
const isExport = process.env.NEXT_EXPORT === "1";

const nextConfig: NextConfig = isExport
  ? {
      output: "export",
      trailingSlash: true,
      basePath: process.env.NEXT_BASE_PATH ?? "",
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
