import Link from "next/link";
import { nav, site } from "@/config/site";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { RevealText } from "@/components/ui/RevealText";
import { Instagram, WhatsApp } from "@/components/ui/icons";

/** Rodapé com o CTA final (âncora #contato). */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contato" data-wa-context="default" className="relative overflow-hidden border-t border-line bg-ink-2" aria-labelledby="footer-title">
      <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-24 md:px-10 md:pt-36">
        <div className="flex items-center gap-4 text-[0.75rem] uppercase tracking-[0.22em] text-mute">
          <span className="font-display text-base italic tracking-normal text-champagne">07</span>
          <span aria-hidden className="h-px w-8 bg-line" />
          <span>Contato</span>
        </div>

        <RevealText
          id="footer-title"
          lines={["Vamos encontrar", "o seu próximo *endereço?*"]}
          className="mt-10 font-display text-[clamp(2.9rem,9.5vw,9.5rem)] font-light leading-[0.92] tracking-[-0.02em]"
        />

        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center md:mt-16">
          <Magnetic>
            <ButtonLink href={whatsappLink(waMessages.default)} external icon={<WhatsApp width={18} height={18} />} className="px-8 py-4">
              Falar no WhatsApp
            </ButtonLink>
          </Magnetic>
          <ButtonLink href={whatsappLink(waMessages.sell)} external variant="outline">
            Avaliar meu imóvel
          </ButtonLink>
        </div>

        <div className="mt-24 grid gap-12 border-t border-line pt-12 text-sm md:grid-cols-12">
          <address className="not-italic md:col-span-4">
            <p className="font-display text-2xl">{site.name}</p>
            <p className="mt-1 text-mute">
              {site.role} · {site.creci}
            </p>
            <p className="mt-6 text-mute">
              {site.address.street}
              <br />
              {site.address.district}, {site.address.city} – {site.address.state}
            </p>
            <p className="mt-4">
              <a className="inline-flex min-h-11 items-center hover:text-champagne" href={`tel:+${site.whatsapp}`}>
                {site.phoneDisplay}
              </a>
              <br />
              <a className="inline-flex min-h-11 items-center hover:text-champagne" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </address>

          <nav aria-label="Rodapé" className="md:col-span-3 md:col-start-6">
            <p className="text-[0.7rem] uppercase tracking-[0.22em] text-mute">Navegação</p>
            <ul className="mt-4 space-y-1">
              {[{ href: "/", label: "Início" }, ...nav].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-11 items-center hover:text-champagne">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-[0.7rem] uppercase tracking-[0.22em] text-mute">Bairros de atuação</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-bone/85 md:grid-cols-1">
              {site.areas.slice(0, 6).map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>

          {site.instagram && (
            <div className="md:col-span-1">
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (abre em nova aba)" className="inline-flex size-11 items-center justify-center rounded-full border border-line hover:border-champagne hover:text-champagne">
                <Instagram />
              </a>
            </div>
          )}
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 text-xs text-mute md:flex-row md:justify-between">
          <p>
            © {year} {site.brand}. Todos os direitos reservados.
          </p>
          <p>Site modelo: nomes, imóveis, preços e depoimentos são fictícios.</p>
        </div>
      </div>

      {/* Assinatura gigante decorativa (SVG, fora da árvore de acessibilidade) */}
      <svg aria-hidden="true" focusable="false" viewBox="0 0 1000 190" className="pointer-events-none block w-full select-none">
        <text x="500" y="178" textAnchor="middle" fontSize="250" fontStyle="italic" fontWeight="300" fontFamily="var(--font-display)" fill="rgb(237 232 223 / 0.04)">
          {site.name.split(" ")[0]}
        </text>
      </svg>
    </footer>
  );
}
