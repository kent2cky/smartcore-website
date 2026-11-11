import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML/CSS site to /out
// that can be uploaded to any host (Vercel, Netlify, GitHub Pages, cPanel).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
