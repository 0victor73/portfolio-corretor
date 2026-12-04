import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProperty, properties, relatedProperties } from "@/data/properties";
import { formatPrice, typeLabel } from "@/lib/format";
import { listingSchema } from "@/lib/schema";
import { pagePath, site } from "@/config/site";
import { PropertyHero } from "@/components/property/PropertyHero";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { PropertyAside, MobileVisitBar } from "@/components/property/PropertyCTA";
import { PropertyCard } from "@/components/property/PropertyCard";
import { StyledMap } from "@/components/property/StyledMap";
import { JsonLd } from "@/components/ui/JsonLd";
import { Area, Bath, Bed, Car } from "@/components/ui/icons";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProperty(slug);
  if (!p) return {};
  const title = `${p.title}: ${typeLabel[p.type].toLowerCase()} em ${p.neighborhood}`;
  const description = `${p.tagline}. ${p.area} m², ${p.suites} suítes, ${p.parking} vagas. ${formatPrice(p)}. ${p.description[0].slice(0, 90)}…`;
  const og = p.images[0].src.replace(/w=\d+/, "w=1200") + "&h=630&fit=crop";
  return {
    title,
    description,
    alternates: { canonical: pagePath(`/imoveis/${p.slug}`) },
    openGraph: { type: "website", url: `/imoveis/${p.slug}`, title: `${p.title} | ${site.name}`, description, images: [{ url: og, width: 1200, height: 630, alt: p.images[0].alt }] },
  };
}

function SectionLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-4 border-t border-line pt-5 text-[0.75rem] uppercase tracking-[0.22em] text-mute">
      <span className="font-display text-base italic tracking-normal text-champagne">{n}</span>
      <span aria-hidden className="h-px w-8 bg-line" />
      {children}
    </h2>
  );
}

export default async function PropertyPage({ params }: Params) {
  const { slug } = await params;
  const p = getProperty(slug);
  if (!p) notFound();

  const facts = [
    { icon: Area, label: "Área privativa", value: `${p.area} m²` },
    { icon: Bed, label: "Suítes", value: `${p.suites} de ${p.bedrooms}` },
    { icon: Bath, label: "Banheiros", value: String(p.bathrooms) },
    { icon: Car, label: "Vagas", value: String(p.parking) },
  ];

  const sheet: [string, string][] = [
    ["Referência", p.ref],
    ["Tipo", typeLabel[p.type]],
    ["Bairro", p.neighborhood],
    ["Área privativa", `${p.area} m²`],
    ...(p.landArea ? ([["Terreno", `${p.landArea} m²`]] as [string, string][]) : []),
    ["Dormitórios", `${p.bedrooms} (${p.suites} suítes)`],
    ["Banheiros", String(p.bathrooms)],
    ["Vagas", String(p.parking)],
    ...(p.year ? ([["Ano de construção", String(p.year)]] as [string, string][]) : []),
  ];

  return (
    <article className="pb-24 lg:pb-0" data-wa-context="default">
      <JsonLd data={listingSchema(p)} />
      <PropertyHero property={p} />

      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <ul className="grid grid-cols-2 border-b border-line md:grid-cols-4" aria-label="Resumo do imóvel">
          {facts.map(({ icon: Icon, label, value }, i) => (
            <li key={label} className={`flex items-center gap-4 py-7 ${i % 2 ? "pl-5 md:pl-8" : ""} ${i > 0 ? "md:border-l md:border-line md:pl-8" : ""}`}>
              <Icon width={26} height={26} className="shrink-0 text-champagne" />
              <span>
                <span className="block text-[0.7rem] uppercase tracking-[0.2em] text-mute">{label}</span>
                <span className="font-display text-2xl md:text-3xl">{value}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-16 md:mt-28 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-24 lg:col-span-7">
            <section aria-labelledby="sobre-imovel">
              <SectionLabel n="01">
                <span id="sobre-imovel">O imóvel</span>
              </SectionLabel>
              <div className="mt-10 space-y-6 text-lg leading-relaxed text-bone/85">
                <p className="font-display text-[clamp(1.7rem,2.8vw,2.5rem)] font-light leading-[1.2] text-bone">{p.description[0]}</p>
                {p.description.slice(1).map((d) => (
                  <p key={d}>{d}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="diferenciais">
              <SectionLabel n="02">
                <span id="diferenciais">Diferenciais</span>
              </SectionLabel>
              <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
                {p.highlights.map((h, i) => (
                  <li key={h} className="flex gap-5 border-b border-line py-5">
                    <span className="font-display text-lg italic text-champagne">{String(i + 1).padStart(2, "0")}</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="ficha">
              <SectionLabel n="03">
                <span id="ficha">Ficha técnica</span>
              </SectionLabel>
              <dl className="mt-10 grid sm:grid-cols-2 sm:gap-x-10">
                {sheet.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 border-b border-line py-4">
                    <dt className="text-mute">{k}</dt>
                    <dd className="text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <PropertyAside property={p} />
          </div>
        </div>

        <section className="mt-28 md:mt-40" aria-labelledby="galeria">
          <SectionLabel n="04">
            <span id="galeria">Galeria · {p.images.length} fotos</span>
          </SectionLabel>
          <div className="mt-10">
            <PropertyGallery images={p.images} title={p.title} />
          </div>
        </section>

        <section className="mt-28 grid gap-10 md:mt-40 lg:grid-cols-12" aria-labelledby="localizacao">
          <div className="lg:col-span-4">
            <SectionLabel n="05">
              <span id="localizacao">Localização</span>
            </SectionLabel>
            <p className="mt-10 font-display text-5xl font-light leading-none md:text-6xl">
              {p.neighborhood}
              <span className="block italic text-champagne">Salvador</span>
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <StyledMap active={p.neighborhood} />
          </div>
        </section>

        <section className="mt-28 pb-28 md:mt-40 md:pb-40" aria-labelledby="relacionados">
          <SectionLabel n="06">
            <span id="relacionados">Você também pode gostar</span>
          </SectionLabel>
          <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-3">
            {relatedProperties(p).map((r, i) => (
              <PropertyCard key={r.slug} property={r} aspect={i === 1 ? "aspect-[4/5] md:aspect-[3/4]" : "aspect-[4/5]"} sizes="(min-width: 768px) 33vw, 100vw" className={i === 1 ? "md:mt-16" : ""} />
            ))}
          </div>
        </section>
      </div>

      <MobileVisitBar property={p} />
    </article>
  );
}
