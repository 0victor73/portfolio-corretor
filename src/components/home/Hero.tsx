"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/config/site";
import { useIntroDone } from "@/lib/intro";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { RevealText } from "@/components/ui/RevealText";
import { Magnetic } from "@/components/ui/Magnetic";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsApp } from "@/components/ui/icons";

// Shader WebGL leve: só em desktop, carregado depois da hidratação.
const HeroShader = dynamic(() => import("./HeroShader").then((m) => m.HeroShader), { ssr: false });

const fade = (delay: number, play: boolean) => ({
  initial: { opacity: 0, y: 16 },
  animate: play ? { opacity: 1, y: 0 } : undefined,
  transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const, delay },
});

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const intro = useIntroDone();
  const desktopMotion = useMediaQuery("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const play = intro || Boolean(reduce);

  return (
    <section ref={ref} className="relative flex h-[100svh] min-h-[620px] flex-col overflow-hidden" aria-labelledby="hero-title" data-wa-context="default">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y, scale }}>
        <motion.div className="absolute inset-0" initial={reduce ? false : { scale: 1.15 }} animate={play ? { scale: 1 } : undefined} transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}>
          <Image src={site.images.hero} alt={site.images.heroAlt} fill priority sizes="100vw" quality={70} className="object-cover" />
        </motion.div>
      </motion.div>
      {desktopMotion && <HeroShader />}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/25 to-ink" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/60 to-transparent" />

      <motion.div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-end px-5 pb-10 pt-28 md:px-10 md:pb-14" style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}>
        <motion.p {...fade(0.1, play)} className="mb-6 flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.28em] text-bone/85 md:mb-8">
          <span aria-hidden className="h-px w-10 bg-champagne" />
          Imóveis de alto padrão em Salvador
        </motion.p>

        <RevealText
          as="h1"
          id="hero-title"
          play={play}
          delay={0.15}
          stagger={0.09}
          lines={["Endereços raros,", "histórias *singulares.*"]}
          className="font-display text-[clamp(3.1rem,11.5vw,12rem)] font-light leading-[0.88] tracking-[-0.03em]"
        />

        <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
          <motion.p {...fade(0.9, play)} className="max-w-md text-base leading-relaxed text-bone/85 md:text-lg">
            Curadoria de casas, coberturas e apartamentos no Horto Florestal, Barra, Pituba e Vilas do Atlântico, com a discrição que o seu momento pede.
          </motion.p>
          <motion.div {...fade(1.05, play)} className="flex flex-wrap items-center gap-4">
            <Magnetic strength={0.4}>
              <ButtonLink href={whatsappLink(waMessages.default)} external icon={<WhatsApp width={18} height={18} />} className="px-8 py-4" data-cursor="Falar">
                Falar no WhatsApp
              </ButtonLink>
            </Magnetic>
            <ButtonLink href="/imoveis" variant="outline">
              Ver imóveis
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div {...fade(1.3, play)} className="mt-12 hidden items-center justify-between border-t border-line pt-5 text-[0.7rem] uppercase tracking-[0.25em] text-mute md:flex">
          <span>12°58′S · 38°30′O</span>
          <span className="flex items-center gap-3">
            Role para descobrir
            <span aria-hidden className="relative block h-8 w-px overflow-hidden bg-line">
              <span className="absolute inset-0 bg-champagne animate-scroll-line" />
            </span>
          </span>
          <span>{site.creci}</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
