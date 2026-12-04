"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Property } from "@/data/properties";
import { formatPrice, typeLabel, purposeLabel } from "@/lib/format";
import { RevealText } from "@/components/ui/RevealText";

export function PropertyHero({ property: p }: { property: Property }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={ref} className="relative flex min-h-[88svh] flex-col justify-end overflow-hidden" aria-labelledby="imovel-title">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y }}>
        <motion.div className="absolute inset-0" initial={reduce ? false : { scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}>
          <Image src={p.images[0].src} alt={p.images[0].alt} fill priority sizes="100vw" className="object-cover" />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/35 to-ink" />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-10 pt-32 md:px-10 md:pb-14">
        <nav aria-label="Trilha de navegação" className="text-[0.72rem] uppercase tracking-[0.2em] text-bone/80">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="inline-flex min-h-11 items-center hover:text-champagne">
                Início
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/imoveis" className="inline-flex min-h-11 items-center hover:text-champagne">
                Imóveis
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-champagne">
              {p.ref}
            </li>
          </ol>
        </nav>

        <p className="mt-4 text-[0.75rem] uppercase tracking-[0.22em] text-bone/85">
          {typeLabel[p.type]} · {purposeLabel[p.purpose]} · {p.neighborhood}, Salvador
        </p>
        <RevealText as="h1" id="imovel-title" lines={[p.title]} play delay={0.3} className="mt-4 font-display text-[clamp(3rem,10vw,10rem)] font-light leading-[0.9] tracking-[-0.03em]" />
        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-lg font-display text-2xl italic text-bone/90 md:text-3xl">{p.tagline}</p>
          <p className="font-display text-4xl text-champagne md:text-5xl">{formatPrice(p)}</p>
        </div>
      </div>
    </section>
  );
}
