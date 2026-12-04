/**
 * Loader de imagens usado só no build estático (GitHub Pages), onde não existe
 * o otimizador do Next. Fotos do Unsplash são redimensionadas pelo próprio Unsplash;
 * fotos locais em /public recebem o subcaminho do repositório.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    const w = Number(url.searchParams.get("w"));
    const h = Number(url.searchParams.get("h"));
    if (w && h) url.searchParams.set("h", String(Math.round((h * width) / w)));
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 75));
    url.searchParams.set("auto", "format");
    return url.toString();
  }
  if (src.startsWith("/")) return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
  return src;
}
