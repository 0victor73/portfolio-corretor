import type { Metadata } from "next";
import { Suspense } from "react";
import { properties } from "@/data/properties";
import { pagePath, site } from "@/config/site";
import { PropertyExplorer } from "@/components/property/PropertyExplorer";
import { RevealText } from "@/components/ui/RevealText";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = {
  title: "Imóveis à venda e para alugar em Salvador",
  description: `Casas, coberturas e apartamentos de alto padrão no Horto Florestal, Barra, Pituba e Vilas do Atlântico. Curadoria de ${site.name}.`,
  alternates: { canonical: pagePath("/imoveis") },
  openGraph: { url: "/imoveis", title: `Imóveis | ${site.name}` },
};

export default function ImoveisPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: properties.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/imoveis/${p.slug}`, name: p.title })),
  };

  return (
    <div className="mx-auto max-w-[1600px] px-5 pb-28 pt-32 md:px-10 md:pb-40 md:pt-44" data-wa-context="search">
      <JsonLd data={itemList} />
      <p className="flex items-center gap-3 text-[0.75rem] uppercase tracking-[0.22em] text-mute">
        <span aria-hidden className="h-px w-10 bg-champagne" /> Coleção · {properties.length} imóveis
      </p>
      <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <RevealText as="h1" lines={["Imóveis de", "*assinatura*"]} className="font-display text-[clamp(3.2rem,10vw,10rem)] font-light leading-[0.9] tracking-[-0.03em]" />
        <p className="max-w-sm text-mute lg:pb-4">Cada imóvel foi visitado e avaliado pessoalmente. Filtre por finalidade, tipo, bairro e faixa de preço.</p>
      </div>

      <div className="mt-16">
        <Suspense fallback={<div className="h-96" aria-hidden />}>
          <PropertyExplorer />
        </Suspense>
      </div>
    </div>
  );
}
