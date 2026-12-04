"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { site } from "@/config/site";
import { about } from "@/data/content";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  // Opacidade mínima de 0.4 mantém o contraste AA de texto grande antes de “acender”.
  const opacity = useTransform(progress, range, [0.4, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{" "}
    </motion.span>
  );
}

/** 01 · Sobre: retrato com revelação por cortina e texto que “acende” com a rolagem. */
export function About() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: textRef, offset: ["start 0.85", "end 0.45"] });
  const { scrollYProgress: imgProgress } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const imgY = useTransform(imgProgress, [0, 1], ["-8%", "8%"]);
  const words = about.lead.split(" ");

  return (
    <section className="relative mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-44" aria-labelledby="sobre-title">
      <div className="flex items-center gap-4 border-t border-line pt-5 text-[0.75rem] uppercase tracking-[0.22em] text-mute">
        <span className="font-display text-base italic tracking-normal text-champagne">01</span>
        <span aria-hidden className="h-px w-8 bg-line" />
        <h2 id="sobre-title">A corretora</h2>
      </div>

      <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-10">
        <div ref={imgRef} className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden">
            <motion.div className="absolute inset-[-8%_0]" style={reduce ? undefined : { y: imgY }}>
              <Image src={site.images.portrait} alt={site.images.portraitAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-top" />
            </motion.div>
            {/* cortina que revela a foto (transform) */}
            <motion.div
              aria-hidden
              className="absolute inset-0 origin-top bg-ink"
              initial={reduce ? false : { scaleY: 1 }}
              whileInView={{ scaleY: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
            />
          </div>
          <p className="mt-4 flex justify-between text-xs uppercase tracking-[0.2em] text-mute">
            <span>{site.name}</span>
            <span>{site.creci}</span>
          </p>
        </div>

        <div className="flex flex-col justify-between lg:col-span-6 lg:col-start-7">
          <p ref={textRef} className="font-display text-[clamp(1.85rem,3.6vw,3.4rem)] font-light leading-[1.12] tracking-[-0.01em]">
            {reduce ? about.lead : words.map((w, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}
          </p>

          <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-10 text-sm">
            {[
              ["Desde", String(site.since)],
              ["Especialidade", "Alto padrão e off-market"],
              ["Atuação", "Salvador e Litoral Norte"],
              ["Idiomas", "Português, inglês e espanhol"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[0.7rem] uppercase tracking-[0.22em] text-mute">{k}</dt>
                <dd className="mt-2 font-display text-2xl">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 font-display text-4xl italic text-champagne" aria-label={`Assinatura: ${about.signature}`}>
            {about.signature}
          </p>
        </div>
      </div>
    </section>
  );
}
