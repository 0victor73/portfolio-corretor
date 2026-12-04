"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import type { Property } from "@/data/properties";
import { formatBRL, formatPrice } from "@/lib/format";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { Calendar, WhatsApp } from "@/components/ui/icons";

/** Cartão lateral fixo (desktop) com preço e CTAs. */
export function PropertyAside({ property: p }: { property: Property }) {
  return (
    <aside className="lg:sticky lg:top-28" aria-label="Agendar visita">
      <div className="border border-line bg-ink-2 p-7 md:p-9">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-mute">{p.purpose === "venda" ? "Valor de venda" : "Aluguel mensal"}</p>
        <p className="mt-2 font-display text-5xl text-champagne">{formatPrice(p)}</p>
        <dl className="mt-6 space-y-2 border-t border-line pt-5 text-sm">
          {p.condo && (
            <div className="flex justify-between">
              <dt className="text-mute">Condomínio</dt>
              <dd>{formatBRL(p.condo)}/mês</dd>
            </div>
          )}
          {p.iptu && (
            <div className="flex justify-between">
              <dt className="text-mute">IPTU</dt>
              <dd>{formatBRL(p.iptu)}/mês</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-mute">Referência</dt>
            <dd>{p.ref}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-col gap-3">
          <Magnetic className="w-full" strength={0.15}>
            <ButtonLink href={whatsappLink(waMessages.visit(p))} external icon={<Calendar width={18} height={18} />} className="w-full">
              Agendar visita
            </ButtonLink>
          </Magnetic>
          <ButtonLink href={whatsappLink(waMessages.property(p))} external variant="outline" icon={<WhatsApp width={18} height={18} />} className="w-full">
            Falar no WhatsApp
          </ButtonLink>
          {p.purpose === "venda" && (
            <ButtonLink href={`/?valor=${p.price}#simulador`} variant="ghost" className="w-full">
              Simular financiamento
            </ButtonLink>
          )}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-mute">
          Atendimento por {site.name} · {site.creci}. Visitas privativas, inclusive aos fins de semana.
        </p>
      </div>
    </aside>
  );
}

/** Barra fixa no rodapé do celular com o CTA “Agendar visita”. */
export function MobileVisitBar({ property: p }: { property: Property }) {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  // Aparece depois do hero e some perto do rodapé (que já tem os contatos)
  useMotionValueEvent(scrollY, "change", (y) => {
    const nearEnd = y > document.documentElement.scrollHeight - window.innerHeight * 2;
    setShow(y > window.innerHeight * 0.5 && !nearEnd);
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-[70] border-t border-line bg-ink/90 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs text-mute">{p.title}</p>
              <p className="font-display text-xl text-champagne">{formatPrice(p)}</p>
            </div>
            <a
              href={whatsappLink(waMessages.property(p))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar no WhatsApp sobre este imóvel (abre em nova aba)"
              className="flex size-12 items-center justify-center rounded-full border border-line"
            >
              <WhatsApp />
            </a>
            <a
              href={whatsappLink(waMessages.visit(p))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center gap-2 rounded-full bg-champagne px-5 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink"
            >
              <Calendar width={18} height={18} /> Agendar visita
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
