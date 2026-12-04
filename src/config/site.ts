/**
 * ============================================================================
 *  CONFIGURAÇÃO DO CORRETOR  ·  EDITE ESTE ARQUIVO PRIMEIRO
 * ============================================================================
 *  Tudo que identifica o corretor está aqui: nome, CRECI, telefone, redes,
 *  textos institucionais e imagens principais. Os demais componentes leem
 *  estes valores, então trocar aqui atualiza o site inteiro (inclusive SEO,
 *  schema.org e links de WhatsApp).
 *
 *  Cores: edite o bloco @theme em src/app/globals.css.
 *  Imóveis: edite src/data/properties.ts.
 *  Depoimentos, números e jornada: src/data/content.ts.
 *
 *  ATENÇÃO: todo o conteúdo deste modelo é FICTÍCIO.
 * ============================================================================
 */
import { unsplash } from "@/lib/images";

export const site = {
  /** EDITAR: nome do corretor como aparece no logo e nos textos. */
  name: "Marina Albuquerque",
  /** EDITAR: assinatura da marca. */
  tagline: "Imóveis de Assinatura",
  /** EDITAR: nome completo usado em títulos e no schema.org. */
  brand: "Marina Albuquerque | Imóveis de Assinatura",
  role: "Corretora de imóveis de alto padrão",
  /** EDITAR: CRECI real do corretor (este é fictício). */
  creci: "CRECI 00000-F",
  /** EDITAR: ano em que começou a atuar (usado em “anos de mercado”). */
  since: 2011,

  /** EDITAR: domínio final do site, sem barra no fim. Também pode vir de NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.marinaalbuquerque.com.br",

  /** EDITAR: WhatsApp só com números: 55 + DDD + número. */
  whatsapp: "5571999990000",
  /** EDITAR: telefone como deve aparecer na tela. */
  phoneDisplay: "+55 71 99999-0000",
  /** EDITAR */
  email: "contato@marinaalbuquerque.com.br",
  /** EDITAR: redes sociais (deixe string vazia para esconder). */
  instagram: "https://www.instagram.com/",
  linkedin: "https://www.linkedin.com/",

  /** EDITAR: endereço do escritório (usado no rodapé e no schema.org). */
  address: {
    street: "Av. Tancredo Neves, 0000, sala 000",
    district: "Caminho das Árvores",
    city: "Salvador",
    state: "BA",
    postalCode: "41820-000",
    country: "BR",
  },
  geo: { lat: -12.9822, lng: -38.4513 },

  /** EDITAR: bairros de atuação (aparecem no marquee e no schema.org). */
  areas: ["Horto Florestal", "Barra", "Pituba", "Vilas do Atlântico", "Graça", "Corredor da Vitória", "Ondina", "Caminho das Árvores"],

  /** EDITAR: descrição curta para Google e redes sociais. */
  description:
    "Marina Albuquerque, corretora de imóveis de alto padrão em Salvador. Curadoria de casas, coberturas e apartamentos no Horto Florestal, Barra, Pituba e Vilas do Atlântico.",

  /** EDITAR: imagens principais. Troque por fotos próprias (pasta /public ou outra URL autorizada). */
  images: {
    hero: unsplash("1600585153490-76fb20a32601", 2400),
    heroAlt: "Residência contemporânea de fachada escura com janelas iluminadas ao anoitecer",
    portrait: unsplash("1573496359142-b8d87734a5a2", 1400),
    portraitAlt: "Retrato de Marina Albuquerque, corretora de imóveis",
    og: unsplash("1600585153490-76fb20a32601", 1200, 630),
  },
} as const;

export type Site = typeof site;

/**
 * Caminho de página no formato que a hospedagem espera: com barra no fim no
 * GitHub Pages (trailingSlash), sem barra nos demais. Usado em canonical e sitemap.
 */
export const pagePath = (path: string) => (process.env.GITHUB_PAGES === "true" && !path.endsWith("/") ? `${path}/` : path);

/** Links do menu. Âncoras (#) apontam para seções da página inicial. */
export const nav = [
  { href: "/imoveis", label: "Imóveis" },
  { href: "/#jornada", label: "Jornada" },
  { href: "/#simulador", label: "Simulador" },
  { href: "/#contato", label: "Contato" },
] as const;
