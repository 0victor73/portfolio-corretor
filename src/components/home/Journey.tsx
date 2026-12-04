"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRef } from "react";
import { journey } from "@/data/content";
import { DESKTOP_MOTION, gsap, useGSAP } from "@/lib/gsap";
import { pad } from "@/lib/format";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * 03 · A jornada (scroll storytelling).
 * Desktop: seção fixada; cada etapa revela uma nova imagem por máscara
 * (yPercent) e troca o texto. Celular e reduced-motion: etapas empilhadas.
 */
export function Journey() {
  const wrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        const q = gsap.utils.selector(wrap);
        const frames = q<HTMLElement>("[data-frame]");
        const inners = q<HTMLElement>("[data-frame-inner]");
        const texts = q<HTMLElement>("[data-step-text]");
        const ticks = q<HTMLElement>("[data-tick]");
        const counter = q<HTMLElement>("[data-counter]")[0];

        gsap.set(frames.slice(1), { yPercent: 100 });
        gsap.set(inners.slice(1), { yPercent: -100, scale: 1.15 });
        gsap.set(texts.slice(1), { autoAlpha: 0, y: 60 });
        gsap.set(ticks, { scaleY: 0 });
        gsap.set(ticks[0], { scaleY: 1 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut", duration: 1 },
          scrollTrigger: {
            trigger: q("[data-pin]")[0],
            start: "top top",
            end: `+=${journey.length * 90}%`,
            pin: true,
            scrub: 1,
            onUpdate: (self) => {
              const i = Math.min(journey.length - 1, Math.round(self.progress * (journey.length - 1)));
              if (counter) counter.textContent = pad(i + 1);
            },
          },
        });

        for (let i = 1; i < journey.length; i++) {
          const at = i - 1 + 0.15;
          tl.to(frames[i], { yPercent: 0 }, at)
            .to(inners[i], { yPercent: 0, scale: 1 }, at)
            .to(inners[i - 1], { scale: 0.92, yPercent: -12 }, at)
            .to(texts[i - 1], { autoAlpha: 0, y: -60, duration: 0.6 }, at)
            .to(texts[i], { autoAlpha: 1, y: 0, duration: 0.7 }, at + 0.35)
            .to(ticks[i], { scaleY: 1, duration: 0.8 }, at);
        }
        tl.to({}, { duration: 0.3 }); // respiro no fim antes de soltar o pin
      });
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} id="jornada" data-wa-context="default">
      <div className="mx-auto max-w-[1600px] px-5 pt-28 md:px-10 md:pt-40">
        <SectionHeading
          index="03"
          eyebrow="A jornada"
          id="jornada-title"
          title={["Do primeiro café", "às *chaves.*"]}
          aside={<p>Comprar um imóvel de alto padrão é uma decisão de vida. Por isso o processo é desenhado em quatro etapas, sem pressa e sem surpresas.</p>}
        />
      </div>

      {/* Desktop: fixado */}
      <section data-pin aria-labelledby="jornada-title" className="relative hidden h-[100svh] overflow-hidden lg:motion-safe:block">
        <div className="mx-auto grid h-full max-w-[1600px] grid-cols-12 items-center gap-10 px-10 pt-16">
          <div className="relative col-span-7 h-[72svh] overflow-hidden">
            {journey.map((s, i) => (
              <div key={s.title} data-frame className="absolute inset-0 overflow-hidden" style={{ zIndex: i }}>
                <div data-frame-inner className="absolute inset-0 will-change-transform">
                  <Image src={s.image} alt={s.alt} fill sizes="58vw" className="object-cover" />
                </div>
              </div>
            ))}
            <div aria-hidden className="absolute inset-x-0 bottom-0 z-[5] h-2/5 bg-gradient-to-t from-ink/75 to-transparent" />
            <div className="absolute bottom-6 left-6 z-10 font-display text-[7rem] font-light leading-none text-bone/90">
              <span data-counter>01</span>
              <span className="text-3xl text-bone/50"> / {pad(journey.length)}</span>
            </div>
          </div>

          <div className="relative col-span-4 col-start-9 flex h-[72svh] gap-8">
            <div aria-hidden className="flex flex-col gap-2 py-2">
              {journey.map((s) => (
                <span key={s.title} className="relative block w-px flex-1 bg-line">
                  <span data-tick className="absolute inset-0 origin-top bg-champagne" />
                </span>
              ))}
            </div>
            <ol className="relative flex-1">
              {journey.map((s, i) => (
                <li key={s.title} data-step-text className="absolute inset-0 flex flex-col justify-center">
                  <span className="text-[0.75rem] uppercase tracking-[0.22em] text-champagne">Etapa {pad(i + 1)}</span>
                  <h3 className="mt-6 font-display text-[clamp(3.5rem,5.5vw,6rem)] font-light leading-none">{s.title}</h3>
                  <p className="mt-8 max-w-md text-lg leading-relaxed text-bone/80">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Celular / reduced-motion: empilhado */}
      <ol className="mx-auto mt-16 max-w-[1600px] space-y-20 px-5 pb-8 md:px-10 lg:motion-safe:hidden" aria-label="Etapas da jornada">
        {journey.map((s, i) => (
          <motion.li key={s.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="grid gap-8 md:grid-cols-2 md:items-center">
            <div className={`relative aspect-[4/3] overflow-hidden ${i % 2 ? "md:order-2" : ""}`}>
              <Image src={s.image} alt={s.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div>
              <span className="text-[0.75rem] uppercase tracking-[0.22em] text-champagne">Etapa {pad(i + 1)}</span>
              <h3 className="mt-4 font-display text-5xl font-light md:text-6xl">{s.title}</h3>
              <p className="mt-5 max-w-md leading-relaxed text-bone/80">{s.text}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
