# Marina Albuquerque | Imóveis de Assinatura

Modelo de portfólio para corretor de imóveis de alto padrão. **Todo o conteúdo é fictício** (nome, CRECI, imóveis, preços, depoimentos e números). As fotos são do Unsplash.

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · GSAP ScrollTrigger · Lenis · WebGL puro no hero.

## Rodar

```bash
npm install && npm run dev     # http://localhost:3000
npm run build && npm start     # produção
```

Requer Node 20 ou superior.

## Publicar no GitHub Pages

O workflow `.github/workflows/deploy.yml` gera a versão estática e publica sozinho a cada push na branch `main`.

1. Suba o projeto para um repositório no GitHub.
2. No repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Acompanhe em **Actions**. Quando ficar verde, o site estará em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

O subcaminho do repositório e a URL do site (usada em SEO, sitemap e Open Graph) são descobertos pelo próprio workflow. Com domínio próprio (Settings → Pages → Custom domain), o subcaminho some automaticamente.

No GitHub Pages não há servidor, então as fotos do Unsplash são redimensionadas pelo próprio Unsplash (`src/lib/image-loader.ts`). Fora do Pages (Vercel ou `npm start`), nada muda.

## Personalizar para outro corretor

| O que mudar | Onde |
| --- | --- |
| Nome, CRECI, WhatsApp, telefone, e-mail, endereço, redes, domínio, bairros, fotos do hero e do retrato | `src/config/site.ts` |
| Imóveis (vira card, página, sitemap e schema.org) | `src/data/properties.ts` |
| Bairros do mapa estilizado (nome, coordenadas e posição no desenho) | `src/data/neighborhoods.ts` |
| Números, etapas da jornada, depoimentos, texto “Sobre” | `src/data/content.ts` |
| Mensagens pré-preenchidas do WhatsApp | `src/lib/whatsapp.ts` |
| Cores e tokens | bloco `@theme` em `src/app/globals.css` |
| Fontes | topo de `src/app/layout.tsx` |
| Faixas de preço do filtro | `priceRanges` em `src/components/property/PropertyExplorer.tsx` |
| Favicon | `src/app/icon.svg` |

Os pontos a editar estão marcados com `EDITAR` no código. Defina `NEXT_PUBLIC_SITE_URL` na hospedagem para SEO, sitemap e Open Graph usarem o domínio certo.

**Fotos próprias:** coloque os arquivos em `public/` e use caminhos como `"/imoveis/casa-1.jpg"` no lugar de `unsplash(...)`. Se não usar mais o Unsplash, pode remover `remotePatterns` de `next.config.ts`.

**Novo imóvel:** copie um objeto em `properties.ts`, troque o `slug` (único, sem acentos) e confira se o `neighborhood` existe em `neighborhoods.ts`. A primeira foto é a capa; a segunda aparece no hover do card; `featured: true` coloca o imóvel na galeria da home.

## Estrutura

```
src/
  app/                    rotas, layout, transição entre páginas (template.tsx), sitemap, robots
    imoveis/              listagem com filtros
    imoveis/[slug]/       página do imóvel (estática, gerada a partir dos dados)
  components/
    home/                 Hero (+ HeroShader), About, FeaturedGallery, Journey, Stats, Testimonials, FinanceSimulator
    property/             PropertyCard, PropertyExplorer, PropertyHero, PropertyGallery, Lightbox, StyledMap, PropertyCTA
    layout/               Header, Footer, Preloader, Cursor, WhatsAppFloat
    providers/            SmoothScroll (Lenis + GSAP ticker, trava de rolagem)
    ui/                   Button, Magnetic, RevealText, SectionHeading, Marquee, Counter, JsonLd, ícones
  config/site.ts          dados do corretor
  data/                   imóveis, bairros e textos
  lib/                    formatação, WhatsApp, schema.org, cálculo do financiamento, GSAP
```

## Como as animações se comportam

- **Desktop:** preloader (só na primeira visita da sessão), cursor customizado, botões magnéticos, shader de luz no hero, galeria horizontal guiada pela rolagem e arrastável, jornada fixada (pin) e rolagem suave.
- **Celular:** sem pin, sem shader, sem cursor. A galeria vira carrossel com scroll-snap e a jornada fica empilhada. Os toques têm pelo menos 44 px e a página não rola na horizontal.
- **`prefers-reduced-motion`:** Lenis, pins, parallax, shader e marquee são desligados; o conteúdo aparece direto.
- Use `data-cursor="Texto"` em qualquer elemento para mostrar um rótulo no cursor, e `data-wa-context="finance|search|sell|default"` numa seção para mudar o botão flutuante de WhatsApp.

## SEO e acessibilidade

Metadata e Open Graph por página, `sitemap.xml`, `robots.txt`, JSON-LD `RealEstateAgent` (layout), `RealEstateListing` (imóvel) e `ItemList` (listagem). HTML semântico, foco visível, link “Pular para o conteúdo”, lightbox e menu com teclado (Esc, setas, foco preso) e textos alternativos em todas as fotos.

Lighthouse mobile no build de produção (local): Performance 95–98, Acessibilidade 100, Boas práticas 100, SEO 100.
