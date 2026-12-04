import type { NextConfig } from "next";

/**
 * GITHUB_PAGES=true (definido no workflow .github/workflows/deploy.yml) gera um site
 * 100% estático na pasta out/, que é o que o GitHub Pages consegue servir.
 * Sem essa variável, o projeto continua funcionando normalmente com `next start` ou na Vercel.
 */
const isPages = process.env.GITHUB_PAGES === "true";
/** Subcaminho do repositório, ex.: "/portfolio-corretor". Vazio se o site estiver num domínio próprio. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(isPages && {
    output: "export",
    basePath,
    // Gera /imoveis/index.html em vez de /imoveis.html (o Pages serve pastas de forma confiável).
    trailingSlash: true,
  }),
  images: {
    // Fotos de exemplo vêm do Unsplash. Ao usar fotos próprias em /public, isto pode ser removido.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    formats: ["image/avif", "image/webp"],
    qualities: [70, 80],
    // Sem servidor não há otimizador de imagens: o próprio Unsplash redimensiona as fotos.
    ...(isPages && { loader: "custom", loaderFile: "./src/lib/image-loader.ts" }),
  },
};

export default nextConfig;
