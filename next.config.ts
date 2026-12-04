import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Fotos de exemplo vêm do Unsplash. Ao usar fotos próprias em /public, isto pode ser removido.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    formats: ["image/avif", "image/webp"],
    qualities: [70, 80],
  },
};

export default nextConfig;
