"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { testimonials } from "@/data/content";
import { pad } from "@/lib/format";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";

const AUTOPLAY = 8000;

/** 05 · Depoimentos: carrossel com troca fluida, arraste no celular e autoplay pausável. */
export function Testimonials() {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const [announce, setAnnounce] = useState(false);
  const reduce = useReducedMotion();
  const t = testimonials[index];

  const go = useCallback((d: number, fromUser = true) => {
    setAnnounce(fromUser);
    setState(([i]) => [(i + d + testimonials.length) % testimonials.length, d]);
  }, []);

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setTimeout(() => go(1, false), AUTOPLAY);
    return () => window.clearTimeout(id);
  }, [index, paused, reduce, go]);

  return (
    <section
      className="relative mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40"
      aria-roledescription="carrossel"
      aria-labelledby="depoimentos-title"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="flex items-center gap-4 border-t border-line pt-5 text-[0.75rem] uppercase tracking-[0.22em] text-mute">
        <span className="font-display text-base italic tracking-normal text-champagne">05</span>
        <span aria-hidden className="h-px w-8 bg-line" />
        <h2 id="depoimentos-title">Quem já encontrou o seu endereço</h2>
      </div>

      <div className="relative mt-14 grid gap-12 md:mt-20 lg:grid-cols-12">
        <span aria-hidden className="pointer-events-none font-display text-[10rem] leading-[0.6] text-champagne/30 lg:col-span-2 lg:text-[16rem]">
          “
        </span>

        <div className="lg:col-span-9" aria-live={announce ? "polite" : "off"}>
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.figure
              key={index}
              custom={dir}
              className="touch-pan-y"
              drag={reduce ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -80 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              aria-roledescription="slide"
              aria-label={`${index + 1} de ${testimonials.length}`}
            >
              <blockquote className="font-display text-[clamp(1.9rem,4.4vw,4.2rem)] font-light leading-[1.1] tracking-[-0.01em]">
                <p>{t.quote}</p>
              </blockquote>
              <figcaption className="mt-10 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-display text-2xl italic text-champagne">{t.author}</span>
                <span className="text-sm uppercase tracking-[0.18em] text-mute">{t.context}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-16 flex items-center gap-6 lg:ml-[calc(2/12*100%)]">
        <span className="font-display text-xl tabular-nums">
          {pad(index + 1)} <span className="text-mute">/ {pad(testimonials.length)}</span>
        </span>
        <div className="relative h-px flex-1 overflow-hidden bg-line" aria-hidden>
          {!reduce && (
            <motion.div
              key={`${index}-${paused}`}
              className="absolute inset-0 origin-left bg-champagne"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: paused ? 0 : 1 }}
              transition={{ duration: paused ? 0.3 : AUTOPLAY / 1000, ease: "linear" }}
            />
          )}
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Depoimento anterior" className="flex size-12 items-center justify-center rounded-full border border-line transition-colors hover:border-champagne hover:text-champagne">
            <ArrowLeft />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Próximo depoimento" className="flex size-12 items-center justify-center rounded-full border border-line transition-colors hover:border-champagne hover:text-champagne">
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
