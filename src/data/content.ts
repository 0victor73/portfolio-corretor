/**
 * Textos institucionais da página inicial. EDITAR à vontade.
 * Todo o conteúdo é FICTÍCIO.
 */
import { unsplash } from "@/lib/images";

/** Números animados da seção “Resultados”. */
export const stats = [
  { value: 1.2, decimals: 1, prefix: "R$ ", suffix: " bi", label: "em VGV negociado", note: "desde 2011" },
  { value: 318, decimals: 0, prefix: "", suffix: "", label: "imóveis negociados", note: "casas, coberturas e terrenos" },
  { value: 15, decimals: 0, prefix: "", suffix: "", label: "anos de mercado", note: "em Salvador e Região Metropolitana" },
  { value: 94, decimals: 0, prefix: "", suffix: "%", label: "dos clientes chegam por indicação", note: "pesquisa interna, 2025" },
] as const;

/** Etapas da seção fixada “A jornada”. */
export const journey = [
  {
    title: "Escuta",
    text: "Antes de mostrar qualquer imóvel, eu quero entender a sua rotina: onde as crianças estudam, de onde vem a luz que você gosta, quanto silêncio a casa precisa ter.",
    image: unsplash("1618221195710-dd6b41faaea6", 1600),
    alt: "Sala de estar acolhedora com luz natural suave",
  },
  {
    title: "Curadoria",
    text: "Visito cada imóvel antes de você. Muitos nem chegam aos portais: são oportunidades discretas, que circulam apenas entre proprietários e corretores de confiança.",
    image: unsplash("1600573472592-401b489a3cdc", 1600),
    alt: "Detalhe de fachada com painel perfurado e madeira",
  },
  {
    title: "Visita",
    text: "Visitas privativas, no horário em que o imóvel fica mais bonito. Levo o histórico da construção, os custos reais de manutenção e as perguntas que você ainda não pensou em fazer.",
    image: unsplash("1502005229762-cf1b2da7c5d6", 1600),
    alt: "Escada de madeira iluminada por luz natural",
  },
  {
    title: "Chaves",
    text: "Negociação, due diligence jurídica e financiamento conduzidos com parceiros que eu conheço há anos. O dia da entrega das chaves é só o começo da nossa relação.",
    image: unsplash("1551882547-ff40c63fe5fa", 1600),
    alt: "Piscina e palmeiras ao entardecer",
  },
] as const;

export const testimonials = [
  {
    quote: "A Marina entendeu o que a gente procurava antes de nós mesmos. Visitamos só três casas, e a terceira é onde nossos filhos estão crescendo.",
    author: "Helena e Rafael M.",
    context: "Compraram no Horto Florestal",
  },
  {
    quote: "Morávamos em São Paulo e fizemos tudo à distância. Os vídeos, as medições e a honestidade sobre cada defeito nos deram segurança para fechar sem medo.",
    author: "Carlos T.",
    context: "Comprou uma cobertura na Barra",
  },
  {
    quote: "Vendemos a casa da família em 41 dias, pelo valor que acreditávamos ser justo. O cuidado com as fotos e com quem visitava fez toda a diferença.",
    author: "Família Andrade",
    context: "Venderam em Vilas do Atlântico",
  },
  {
    quote: "Discrição absoluta. Ninguém soube que o imóvel estava à venda até a escritura estar assinada, que era exatamente o que precisávamos.",
    author: "R. S.",
    context: "Venda off-market na Pituba",
  },
] as const;

/** Texto da seção “Sobre”. As palavras ganham opacidade conforme a rolagem. */
export const about = {
  lead: "Há quinze anos eu ajudo famílias a encontrar, em Salvador, mais do que metros quadrados: a luz certa da manhã, o silêncio do Horto, o pôr do sol da Barra. Cada imóvel que apresento passou antes pelo meu olhar, e só chega até você se eu mesma moraria nele.",
  signature: "Marina Albuquerque",
} as const;
