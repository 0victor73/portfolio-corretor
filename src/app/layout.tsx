import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { agentSchema } from "@/lib/schema";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Preloader } from "@/components/layout/Preloader";
import { Cursor } from "@/components/layout/Cursor";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { JsonLd } from "@/components/ui/JsonLd";

// EDITAR fontes: troque aqui e ajuste --font-display/--font-sans em globals.css se mudar os nomes.
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Imóveis de alto padrão em Salvador`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.brand,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.brand,
    title: `${site.name} | Imóveis de alto padrão em Salvador`,
    description: site.description,
    images: [{ url: site.images.og, width: 1200, height: 630, alt: site.images.heroAlt }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0d0c0a",
  colorScheme: "dark",
};

// Roda antes da hidratação: esconde o preloader se a sessão já o viu.
const introScript = `try{if(sessionStorage.getItem("ma-intro"))document.documentElement.dataset.intro="seen"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="bg-ink font-sans text-bone antialiased">
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <JsonLd data={agentSchema()} />
        <SmoothScroll>
          <Preloader />
          <Cursor />
          <Header />
          <main id="conteudo" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <WhatsAppFloat />
        </SmoothScroll>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
