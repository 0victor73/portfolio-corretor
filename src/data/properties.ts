/**
 * ============================================================================
 *  IMÓVEIS  ·  EDITE AQUI
 * ============================================================================
 *  Cada objeto vira um card, uma página /imoveis/[slug], uma entrada no
 *  sitemap e um RealEstateListing no schema.org.
 *
 *  - slug: endereço da página (sem espaços/acentos). Deve ser único.
 *  - ref: código interno, citado na mensagem do WhatsApp.
 *  - neighborhood: precisa existir em src/data/neighborhoods.ts (mapa).
 *  - price: número inteiro em reais. Em locação, valor mensal.
 *  - featured: true para aparecer na galeria da página inicial.
 *  - images: a primeira é a capa; a segunda aparece no hover do card.
 *
 *  Todo o conteúdo abaixo é FICTÍCIO.
 * ============================================================================
 */
import { unsplash } from "@/lib/images";
import type { NeighborhoodName } from "./neighborhoods";

export type PropertyType = "casa" | "apartamento" | "cobertura";
export type Purpose = "venda" | "locacao";

export type PropertyImage = { src: string; alt: string };

export type Property = {
  slug: string;
  ref: string;
  title: string;
  tagline: string;
  type: PropertyType;
  purpose: Purpose;
  neighborhood: NeighborhoodName;
  price: number;
  condo?: number;
  iptu?: number;
  area: number;
  landArea?: number;
  bedrooms: number;
  suites: number;
  bathrooms: number;
  parking: number;
  year?: number;
  featured?: boolean;
  description: string[];
  highlights: string[];
  images: PropertyImage[];
};

const img = (id: string, alt: string): PropertyImage => ({ src: unsplash(id, 2000), alt });

export const properties: Property[] = [
  {
    slug: "casa-jardim-suspenso",
    ref: "MA-101",
    title: "Casa Jardim Suspenso",
    tagline: "Arquitetura que abraça a copa das árvores",
    type: "casa",
    purpose: "venda",
    neighborhood: "Horto Florestal",
    price: 8_900_000,
    iptu: 2_400,
    area: 620,
    landArea: 900,
    bedrooms: 5,
    suites: 5,
    bathrooms: 7,
    parking: 4,
    year: 2021,
    featured: true,
    description: [
      "Projetada em torno de uma mangueira centenária, a casa se organiza em volumes de madeira e vidro que se abrem por completo para o jardim. A luz da manhã atravessa a sala de pé-direito duplo e chega até a cozinha gourmet sem nenhuma barreira.",
      "No pavimento superior, cinco suítes com varandas privativas olham para o verde. A suíte principal tem closet duplo, banho em mármore travertino e uma pequena biblioteca com vista para a piscina de raia.",
    ],
    highlights: ["Piscina de raia aquecida de 18 m", "Pé-direito duplo de 7 m", "Automação completa e energia solar", "Adega climatizada para 600 garrafas", "Casa de hóspedes independente", "Paisagismo assinado"],
    images: [
      img("1600585154340-be6161a56a0c", "Fachada da casa com volumes de madeira e vidro sob uma grande árvore ao entardecer"),
      img("1618221195710-dd6b41faaea6", "Sala de estar ampla com sofás claros e janelas horizontais"),
      img("1600585152220-90363fe7e115", "Cozinha com ilha em pedra clara e marcenaria de madeira"),
      img("1611892440504-42a792e24d32", "Suíte principal com cabeceira de madeira e iluminação indireta"),
      img("1600607688066-890987f18a86", "Banheiro em mármore com bancada suspensa de madeira"),
      img("1600607688969-a5bfcd646154", "Vista lateral da casa com jardim e árvore centenária"),
    ],
  },
  {
    slug: "cobertura-farol",
    ref: "MA-102",
    title: "Cobertura Farol",
    tagline: "O pôr do sol da Barra como paisagem particular",
    type: "cobertura",
    purpose: "venda",
    neighborhood: "Barra",
    price: 6_400_000,
    condo: 4_800,
    iptu: 1_650,
    area: 410,
    bedrooms: 4,
    suites: 4,
    bathrooms: 6,
    parking: 4,
    year: 2019,
    featured: true,
    description: [
      "Duplex no último andar com vista desimpedida para o Farol da Barra e a entrada da Baía de Todos-os-Santos. O living integrado tem 18 metros de frente envidraçada e um terraço que acompanha o sol até o último minuto.",
      "No andar superior, a área de lazer privativa reúne piscina com borda infinita, deck, espaço gourmet e um jardim de temperos. Quatro suítes amplas, todas voltadas para o mar.",
    ],
    highlights: ["Piscina privativa com borda infinita", "Vista permanente para o Farol", "Elevador privativo", "Terraço gourmet de 120 m²", "Quatro vagas e depósito"],
    images: [
      img("1560448204-e02f11c3d0e2", "Living da cobertura com sofás em tons neutros e janelas amplas"),
      img("1600210491892-03d54c0aaf87", "Sala com janelas em arco e lareira contemporânea"),
      img("1617806118233-18e1de247200", "Sala de jantar com cadeiras de veludo verde e luminária escultural"),
      img("1616594039964-ae9021a400a0", "Suíte com cabeceira capitonê e parede em tom grafite"),
      img("1620626011761-996317b8d101", "Banheiro claro com banheira de imersão"),
    ],
  },
  {
    slug: "casa-patio",
    ref: "MA-103",
    title: "Casa Pátio",
    tagline: "Silêncio, sombra e um pátio interno como centro da vida",
    type: "casa",
    purpose: "venda",
    neighborhood: "Horto Florestal",
    price: 12_500_000,
    iptu: 3_100,
    area: 780,
    landArea: 1_250,
    bedrooms: 5,
    suites: 5,
    bathrooms: 8,
    parking: 6,
    year: 2023,
    featured: true,
    description: [
      "Uma casa introspectiva, de fachada escura e discreta, que se revela por dentro: todos os ambientes se voltam para um pátio arborizado com espelho d'água. A ventilação cruzada dispensa o ar-condicionado em boa parte do ano.",
      "Materiais nobres em todos os detalhes: piso em pedra natural, esquadrias de alumínio com vidro duplo e marcenaria em carvalho. Cinema, academia e spa com sauna completam o programa.",
    ],
    highlights: ["Pátio interno com espelho d'água", "Spa com sauna seca e a vapor", "Home cinema para 10 pessoas", "Gerador e reúso de água", "Projeto de iluminação cênica"],
    images: [
      img("1600585154363-67eb9e2e2099", "Fachada escura da casa com aberturas verticais iluminadas à noite"),
      img("1600585154526-990dced4db0d", "Detalhe da fachada com brises de madeira e volume preto"),
      img("1600607687939-ce8a6c25118c", "Living integrado com painel de madeira e piso claro"),
      img("1617104678098-de229db51175", "Suíte com parede escura, roupa de cama clara e janela para o jardim"),
      img("1600566752355-35792bedcfea", "Banheiro com banheira solta e iluminação zenital"),
    ],
  },
  {
    slug: "residencia-atlantica",
    ref: "MA-104",
    title: "Residência Atlântica",
    tagline: "A dois quarteirões do mar, com quintal de casa de praia",
    type: "casa",
    purpose: "venda",
    neighborhood: "Vilas do Atlântico",
    price: 4_750_000,
    condo: 1_200,
    iptu: 980,
    area: 480,
    landArea: 720,
    bedrooms: 4,
    suites: 4,
    bathrooms: 5,
    parking: 4,
    year: 2020,
    featured: true,
    description: [
      "Casa em condomínio fechado com arquitetura branca e linhas retas, pensada para a vida ao ar livre. A varanda gourmet se estende até a piscina e o jardim tropical, criando um único grande ambiente de convivência.",
      "Quatro suítes, escritório com acesso independente e uma sala de estar com escada escultural em madeira. A praia fica a cinco minutos a pé.",
    ],
    highlights: ["Condomínio com segurança 24 h", "Piscina com prainha e deck", "Varanda gourmet integrada", "Escritório com entrada própria", "5 minutos a pé da praia"],
    images: [
      img("1613977257363-707ba9348227", "Casa branca de linhas retas com piscina azul em primeiro plano"),
      img("1512917774080-9991f1c4c750", "Área da piscina com vegetação tropical e fachada branca"),
      img("1600566753086-00f18fb6b3ea", "Sala de estar integrada com escada em madeira e janelas altas"),
      img("1540518614846-7eded433c457", "Suíte com roupa de cama branca e luz natural"),
      img("1507089947368-19c1da9775ae", "Cozinha branca com ilha e banquetas"),
    ],
  },
  {
    slug: "villa-brisa",
    ref: "MA-105",
    title: "Villa Brisa",
    tagline: "Temporadas longas com serviço de hotel",
    type: "casa",
    purpose: "locacao",
    neighborhood: "Vilas do Atlântico",
    price: 25_000,
    condo: 1_500,
    area: 520,
    landArea: 800,
    bedrooms: 5,
    suites: 5,
    bathrooms: 6,
    parking: 4,
    year: 2022,
    featured: true,
    description: [
      "Casa mobiliada e decorada para locação anual, com fachada inteira de vidro voltada para a piscina. Ideal para famílias em mudança para Salvador que querem chegar e já viver a cidade.",
      "Inclui manutenção de piscina e jardim, enxoval completo e uma cozinha equipada com eletrodomésticos de linha profissional.",
    ],
    highlights: ["Totalmente mobiliada", "Manutenção de piscina e jardim inclusa", "Fachada em vidro de piso a teto", "Gerador e internet de fibra", "Aceita pets"],
    images: [
      img("1582268611958-ebfd161ef9cf", "Casa de fachada em vidro com piscina retangular e jardim"),
      img("1551882547-ff40c63fe5fa", "Área externa com piscina e palmeiras ao entardecer"),
      img("1598928506311-c55ded91a20c", "Living branco com teto em caixotões e sofás claros"),
      img("1590490360182-c33d57733427", "Suíte com sofá capitonê e cortinas pesadas"),
      img("1600607686527-6fb886090705", "Cozinha minimalista com marcenaria clara e luminárias pendentes"),
    ],
  },
  {
    slug: "cobertura-linear-pituba",
    ref: "MA-106",
    title: "Cobertura Linear Pituba",
    tagline: "Um andar inteiro, aberto para a orla",
    type: "cobertura",
    purpose: "venda",
    neighborhood: "Pituba",
    price: 4_200_000,
    condo: 3_200,
    iptu: 1_100,
    area: 340,
    bedrooms: 4,
    suites: 3,
    bathrooms: 5,
    parking: 3,
    year: 2018,
    featured: true,
    description: [
      "Cobertura linear de planta livre em um dos endereços mais desejados da Pituba. Os ambientes sociais foram integrados em um único salão com vista para o mar, e uma escada de madeira leva ao rooftop com jacuzzi.",
      "Reformada em 2024 com projeto de interiores autoral: paleta de verdes, madeira natural e peças de design brasileiro.",
    ],
    highlights: ["Rooftop com jacuzzi", "Reforma completa em 2024", "Vista para o mar", "Planta livre integrada", "Três vagas cobertas"],
    images: [
      img("1615873968403-89e068629265", "Sala com parede verde, sofá de couro caramelo e quadros"),
      img("1502005229762-cf1b2da7c5d6", "Escada de madeira com guarda-corpo metálico e luminárias"),
      img("1586023492125-27b2c045efd7", "Canto de leitura com poltrona amarela e luminária de piso"),
      img("1522708323590-d24dbb6b0267", "Sala de jantar integrada à cozinha com janelas amplas"),
      img("1600210492486-724fe5c67fb0", "Living com sofás de couro e parede de quadros"),
    ],
  },
  {
    slug: "apartamento-orla-barra",
    ref: "MA-107",
    title: "Apartamento Orla da Barra",
    tagline: "Morar a uma travessia da praia",
    type: "apartamento",
    purpose: "locacao",
    neighborhood: "Barra",
    price: 18_000,
    condo: 2_600,
    iptu: 650,
    area: 210,
    bedrooms: 3,
    suites: 3,
    bathrooms: 4,
    parking: 2,
    year: 2017,
    description: [
      "Apartamento de andar alto em edifício com portaria blindada, a uma travessia da praia do Porto da Barra. Varanda com vista lateral para o mar e ventilação natural em todos os cômodos.",
      "Entregue com marcenaria planejada, ar-condicionado em todos os ambientes e cozinha integrada à sala de jantar.",
    ],
    highlights: ["Andar alto com vista para o mar", "Portaria blindada 24 h", "Marcenaria planejada", "Piscina e academia no condomínio"],
    images: [
      img("1545324418-cc1a3fa10c00", "Edifício residencial contemporâneo com varandas visto de baixo"),
      img("1502672260266-1c1ef2d93688", "Sala de estar clara com plantas e mesa de jantar redonda"),
      img("1493809842364-78817add7ffb", "Sala com sofá azul, piso em espinha de peixe e janelas altas"),
      img("1631049307264-da0ec9d70304", "Suíte com cabeceira estofada e criados-mudos de madeira"),
      img("1484154218962-a197022b5858", "Cozinha branca com bancada e pendentes pretos"),
    ],
  },
  {
    slug: "apartamento-jardim-pituba",
    ref: "MA-108",
    title: "Apartamento Jardim",
    tagline: "Planta generosa e lazer de clube",
    type: "apartamento",
    purpose: "venda",
    neighborhood: "Pituba",
    price: 2_950_000,
    condo: 2_100,
    iptu: 780,
    area: 240,
    bedrooms: 4,
    suites: 4,
    bathrooms: 5,
    parking: 3,
    year: 2016,
    description: [
      "Apartamento com uma unidade por andar, varanda gourmet envolvente e quatro suítes. A planta generosa permite uma sala de TV independente e dependência completa.",
      "Condomínio com lazer de clube: piscina de raia, quadra, salão de festas e espaço kids, a duas quadras do Parque da Cidade.",
    ],
    highlights: ["Uma unidade por andar", "Varanda gourmet envolvente", "Lazer completo de clube", "Próximo ao Parque da Cidade"],
    images: [
      img("1600121848594-d8644e57abab", "Sala de estar com sofás cinza e estante escura"),
      img("1600489000022-c2086d79f9d4", "Cozinha com armários grafite e prateleiras abertas"),
      img("1600607687644-c7171b42498f", "Quarto claro com portas de vidro para a varanda"),
      img("1505691938895-1758d7feb511", "Sala com sofá branco, almofadas azuis e quadro abstrato"),
    ],
  },
  {
    slug: "casa-mirante",
    ref: "MA-109",
    title: "Casa Mirante",
    tagline: "Volumes brancos e um terraço voltado para o nascente",
    type: "casa",
    purpose: "venda",
    neighborhood: "Vilas do Atlântico",
    price: 5_800_000,
    condo: 1_350,
    iptu: 1_200,
    area: 540,
    landArea: 760,
    bedrooms: 5,
    suites: 4,
    bathrooms: 6,
    parking: 4,
    year: 2022,
    description: [
      "Casa contemporânea em condomínio à beira-mar, com volumes brancos sobrepostos e um grande terraço no último pavimento para ver o sol nascer sobre o Atlântico.",
      "Integração total entre living, cozinha e área da piscina, com portas de correr que desaparecem nas paredes.",
    ],
    highlights: ["Terraço mirante com vista para o mar", "Portas de correr embutidas", "Piscina com raia e hidromassagem", "Condomínio pé na areia"],
    images: [
      img("1580587771525-78b9dba3b914", "Casa contemporânea de volumes brancos e piscina com deck"),
      img("1613490493576-7fde63acd811", "Fachada branca com piscina azul e brises de madeira"),
      img("1599809275671-b5942cabc7a2", "Área externa com piscina e spa ao pôr do sol"),
      img("1600566753190-17f0baa2a6c3", "Fachada lateral com revestimento de madeira e vegetação"),
    ],
  },
];

export const getProperty = (slug: string) => properties.find((p) => p.slug === slug);
export const featuredProperties = properties.filter((p) => p.featured);

export function relatedProperties(p: Property, limit = 3) {
  return properties
    .filter((o) => o.slug !== p.slug)
    .sort((a, b) => Number(b.neighborhood === p.neighborhood) - Number(a.neighborhood === p.neighborhood) || Number(b.type === p.type) - Number(a.type === p.type))
    .slice(0, limit);
}
