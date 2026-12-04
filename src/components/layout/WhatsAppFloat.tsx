"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { getProperty } from "@/data/properties";
import { whatsappLink, waMessages, type WaContext } from "@/lib/whatsapp";
import { WhatsApp } from "@/components/ui/icons";

const contextLabels: Record<WaContext, string> = {
  default: "Falar no WhatsApp",
  search: "Ajuda na busca",
  finance: "Conversar sobre financiamento",
  sell: "Avaliar meu imóvel",
};

/**
 * Botão flutuante que muda mensagem e rótulo conforme o contexto:
 *  - na página de um imóvel, cita o imóvel;
 *  - nas demais, segue a seção visível (atributo data-wa-context).
 * Em celulares, na página do imóvel, some para não competir com a barra fixa “Agendar visita”.
 */
export function WhatsAppFloat() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const [section, setSection] = useState<WaContext>("default");
  const [expanded, setExpanded] = useState(false);

  const property = useMemo(() => {
    const m = pathname.match(/^\/imoveis\/([^/]+)/);
    return m ? getProperty(m[1]) : undefined;
  }, [pathname]);

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > window.innerHeight * 0.55));

  useEffect(() => {
    setVisible(window.scrollY > window.innerHeight * 0.55);
    setSection(pathname === "/imoveis" ? "search" : "default");
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-wa-context]"));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setSection((hit.target as HTMLElement).dataset.waContext as WaContext);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Mostra o rótulo brevemente quando o contexto muda
  const key = property?.slug ?? section;
  useEffect(() => {
    if (!visible) return;
    setExpanded(true);
    const t = window.setTimeout(() => setExpanded(false), 3200);
    return () => window.clearTimeout(t);
  }, [key, visible]);

  const label = property ? "Falar sobre este imóvel" : contextLabels[section];
  const message = property ? waMessages.property(property) : waMessages[section];

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          key="wa"
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} pelo WhatsApp (abre em nova aba)`}
          onPointerEnter={() => setExpanded(true)}
          onPointerLeave={() => setExpanded(false)}
          onFocus={() => setExpanded(true)}
          onBlur={() => setExpanded(false)}
          className={`fixed bottom-5 right-5 z-[70] flex h-14 items-center overflow-hidden rounded-full bg-champagne text-ink shadow-[0_18px_50px_-12px_rgb(0_0_0/0.7)] md:bottom-8 md:right-8 ${property ? "max-lg:hidden" : ""}`}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="relative flex size-14 shrink-0 items-center justify-center">
            <span aria-hidden className="absolute inset-2 rounded-full border border-ink/40 animate-pulse-ring motion-reduce:hidden" />
            <WhatsApp width={24} height={24} />
          </span>
          <AnimatePresence initial={false} mode="popLayout">
            {expanded && (
              <motion.span
                key={label}
                className="whitespace-nowrap pr-6 text-[0.75rem] font-medium uppercase tracking-[0.14em]"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.35 }}
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
