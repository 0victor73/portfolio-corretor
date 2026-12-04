"use client";

import Link from "next/link";
import { useRef } from "react";
import { featuredProperties } from "@/data/properties";
import { DESKTOP_MOTION, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useLenis } from "@/components/providers/SmoothScroll";
import { PropertyCard } from "@/components/property/PropertyCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealText } from "@/components/ui/RevealText";
import { ArrowRight } from "@/components/ui/icons";

const intro = "Uma pequena seleção do que está disponível agora. Outros imóveis são apresentados apenas em conversa, com total discrição.";

// Ritmo editorial: larguras, proporções e alinhamentos diferentes por card.
const layout = [
  { w: "lg:w-[34vw]", aspect: "aspect-[4/5]", align: "lg:self-start" },
  { w: "lg:w-[46vw]", aspect: "aspect-[16/11]", align: "lg:self-end" },
  { w: "lg:w-[30vw]", aspect: "aspect-[3/4]", align: "lg:self-center" },
  { w: "lg:w-[40vw]", aspect: "aspect-[5/4]", align: "lg:self-start" },
  { w: "lg:w-[32vw]", aspect: "aspect-[4/5]", align: "lg:self-end" },
  { w: "lg:w-[44vw]", aspect: "aspect-[16/11]", align: "lg:self-center" },
];

/**
 * 02 · Imóveis em destaque.
 * Desktop: a seção fica fixa e a rolagem vertical move o trilho na horizontal;
 * também dá para arrastar com o mouse. Celular e reduced-motion: carrossel
 * nativo com scroll-snap (arrastável com o dedo, sem rolar a página de lado).
 */
export function FeaturedGallery() {
  const wrap = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const trigger = useRef<ScrollTrigger | null>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: 0 });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            },
          },
        });
        trigger.current = tween.scrollTrigger ?? null;
        return () => {
          trigger.current = null;
        };
      });
    },
    { scope: wrap },
  );

  // Arrastar no desktop = rolar a página (o trilho acompanha pelo ScrollTrigger)
  const onPointerDown = (e: React.PointerEvent) => {
    if (!trigger.current || e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { active: true, startX: e.clientX, startScroll: window.scrollY, moved: 0 };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active || !trigger.current) return;
    const dx = e.clientX - d.startX;
    d.moved = Math.max(d.moved, Math.abs(dx));
    const st = trigger.current;
    const target = Math.min(st.end, Math.max(st.start, d.startScroll - dx * 1.2));
    if (lenis) lenis.scrollTo(target, { immediate: true });
    else window.scrollTo(0, target);
  };
  const endDrag = () => {
    drag.current.active = false;
  };
  // Evita abrir o imóvel ao soltar depois de arrastar
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved > 6) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = 0;
    }
  };

  const total = featuredProperties.length;

  return (
    <div ref={wrap}>
      <section ref={section} id="imoveis" className="relative overflow-hidden lg:motion-safe:flex lg:motion-safe:h-[100svh] lg:motion-safe:flex-col lg:motion-safe:pt-20" aria-labelledby="destaques-title" data-wa-context="search">
        {/* Cabeçalho acima do carrossel (celular / reduced-motion) */}
        <div className="mx-auto w-full max-w-[1600px] px-5 pt-24 md:px-10 lg:motion-safe:hidden">
          <SectionHeading index="02" eyebrow="Imóveis em destaque" id="destaques-title" title={["Seleção", "*assinada*"]} aside={<p>{intro}</p>} />
        </div>

        <div
          ref={track}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 md:gap-8 md:px-10 lg:motion-safe:mt-0 lg:motion-safe:flex-1 lg:motion-safe:snap-none lg:motion-safe:gap-[5vw] lg:motion-safe:overflow-visible lg:motion-safe:py-6 lg:motion-safe:pl-10 lg:motion-safe:pr-[8vw] lg:motion-safe:will-change-transform"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={onClickCapture}
          onDragStart={(e) => e.preventDefault()}
          aria-label="Imóveis em destaque. No celular, deslize para o lado."
          role="region"
        >
          {/* Cabeçalho como primeiro “painel” do trilho horizontal (desktop) */}
          <div className="hidden w-[38vw] shrink-0 flex-col justify-between py-4 lg:motion-safe:flex">
            <div className="flex items-center gap-4 border-t border-line pt-5 text-[0.75rem] uppercase tracking-[0.22em] text-mute">
              <span className="font-display text-base italic tracking-normal text-champagne">02</span>
              <span aria-hidden className="h-px w-8 bg-line" />
              <span>Imóveis em destaque</span>
            </div>
            <RevealText lines={["Seleção", "*assinada*"]} className="font-display text-[clamp(4rem,8.5vw,9rem)] font-light leading-[0.9] tracking-[-0.02em]" />
            <p className="max-w-sm text-mute">{intro}</p>
          </div>

          {featuredProperties.map((p, i) => {
            const l = layout[i % layout.length];
            return (
              <PropertyCard
                key={p.slug}
                property={p}
                index={i}
                total={total}
                aspect={`${l.aspect} lg:motion-safe:aspect-auto lg:motion-safe:h-[min(56svh,36vw)]`}
                sizes="(min-width: 1024px) 46vw, 85vw"
                className={`w-[82vw] shrink-0 snap-center sm:w-[60vw] ${l.w} ${l.align} lg:motion-reduce:w-[40vw]`}
              />
            );
          })}

          <div className="flex w-[70vw] shrink-0 snap-center items-center sm:w-[45vw] lg:w-[28vw] lg:self-center">
            <Link href="/imoveis" className="group flex aspect-square w-full flex-col justify-between border border-line p-8 transition-colors hover:border-champagne" data-cursor="Abrir">
              <span className="text-[0.7rem] uppercase tracking-[0.22em] text-mute">Todos os imóveis</span>
              <span className="font-display text-[clamp(2.2rem,3.6vw,3.6rem)] leading-none">
                Ver a coleção <span className="italic text-champagne">completa</span>
              </span>
              <span className="flex size-12 items-center justify-center rounded-full border border-champagne text-champagne transition-transform duration-500 group-hover:translate-x-2">
                <ArrowRight />
              </span>
            </Link>
          </div>
        </div>

        <div aria-hidden className="mx-auto hidden w-full max-w-[1600px] px-10 pb-10 lg:motion-safe:block">
          <div className="flex items-center gap-6 text-[0.7rem] uppercase tracking-[0.22em] text-mute">
            <span>Role ou arraste</span>
            <div className="h-px flex-1 bg-line">
              <div ref={bar} className="h-px origin-left scale-x-0 bg-champagne" />
            </div>
            <span>{String(total).padStart(2, "0")} imóveis</span>
          </div>
        </div>
      </section>
    </div>
  );
}
