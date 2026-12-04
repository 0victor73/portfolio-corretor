"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import type { PropertyImage } from "@/data/properties";
import { Lightbox } from "./Lightbox";
import { Expand } from "@/components/ui/icons";

// Grade editorial que alterna tamanhos (não são todos iguais)
const spans = ["md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto", "md:col-span-5 aspect-[4/3]", "md:col-span-5 aspect-[4/3]", "md:col-span-4 aspect-[3/4]", "md:col-span-8 aspect-[16/10]"];

export function PropertyGallery({ images, title }: { images: PropertyImage[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <>
      <ul className="grid gap-4 md:grid-cols-12 md:gap-6" aria-label="Fotos do imóvel">
        {images.map((img, i) => (
          <motion.li
            key={img.src}
            className={`relative ${spans[i % spans.length]}`}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.08 }}
          >
            <button type="button" onClick={() => setOpen(i)} data-cursor="Ampliar" className="group absolute inset-0 block overflow-hidden bg-ink-2" aria-label={`Ampliar foto ${i + 1} de ${images.length}: ${img.alt}`}>
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-105" />
              <span aria-hidden className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-ink/60 text-bone backdrop-blur transition-opacity md:opacity-0 md:group-hover:opacity-100">
                <Expand width={18} height={18} />
              </span>
            </button>
          </motion.li>
        ))}
      </ul>
      <Lightbox images={images} index={open} title={title} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}
