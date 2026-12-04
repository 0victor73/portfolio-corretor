/**
 * Monta a URL de uma foto do Unsplash já recortada no tamanho máximo útil.
 * O next/image ainda gera as versões responsivas (AVIF/WebP) a partir dela.
 * Para usar fotos próprias, basta passar caminhos como "/imoveis/casa-1.jpg".
 */
export function unsplash(id: string, width = 2000, height?: number) {
  const size = height ? `&h=${height}&fit=crop` : "";
  return `https://images.unsplash.com/photo-${id}?auto=format&q=80&w=${width}${size}`;
}
