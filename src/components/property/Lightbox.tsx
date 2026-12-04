"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { PropertyImage } from "@/data/properties";
import { pad } from "@/lib/format";
import { useScrollLock } from "@/components/providers/SmoothScroll";
import { ArrowLeft, ArrowRight, Close } from "@/components/ui/icons";

type Props = { images: PropertyImage[]; index: number | null; title: string; onClose: () => void; onIndex: (i: number) => void };

/**
 * Galeria em tela cheia: teclado (← → Esc), arraste no celular,
 * foco preso no diálogo e devolvido ao fechar.
 */
export function Lightbox({ images, index, title, onClose, onIndex }: Props) {
  const open = index !== null;
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const dir = useRef(1);
  useScrollLock(open);

  const go = (d: number) => {
    if (index === null) return;
    dir.current = d;
    onIndex((index + d + images.length) % images.length);
  };

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab" && dialog.current) {
        const f = dialog.current.querySelectorAll<HTMLElement>("button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index]);

  return (
    <AnimatePresence>
      {open && index !== null && (
        <motion.div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label={`Galeria de fotos: ${title}`}
          className="fixed inset-0 z-[200] flex flex-col bg-ink/[0.97]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-10">
            <p className="font-display text-xl tabular-nums" aria-live="polite">
              {pad(index + 1)} <span className="text-mute">/ {pad(images.length)}</span>
            </p>
            <button ref={closeBtn} type="button" onClick={onClose} aria-label="Fechar galeria" className="flex size-12 items-center justify-center rounded-full border border-line hover:border-champagne hover:text-champagne">
              <Close />
            </button>
          </div>

          <div className="relative flex-1 overflow-hidden">
            <AnimatePresence initial={false} custom={dir.current} mode="popLayout">
              <motion.div
                key={index}
                className="absolute inset-0 px-2 md:px-24"
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: `${dir.current * 8}%` }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: `${dir.current * -8}%` }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                drag={reduce ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.3}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(1);
                  else if (info.offset.x > 70) go(-1);
                }}
              >
                <div className="relative h-full w-full">
                  <Image src={images[index].src} alt={images[index].alt} fill sizes="100vw" quality={80} className="pointer-events-none object-contain" draggable={false} />
                </div>
              </motion.div>
            </AnimatePresence>

            <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className="absolute left-3 top-1/2 z-10 hidden size-14 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-ink/60 backdrop-blur hover:border-champagne md:flex">
              <ArrowLeft />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Próxima foto" className="absolute right-3 top-1/2 z-10 hidden size-14 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-ink/60 backdrop-blur hover:border-champagne md:flex">
              <ArrowRight />
            </button>
          </div>

          <p className="px-5 pt-4 text-center text-sm text-mute md:px-10">{images[index].alt}</p>
          <div className="no-scrollbar flex justify-start gap-2 overflow-x-auto px-5 py-4 md:justify-center">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => {
                  dir.current = i > index ? 1 : -1;
                  onIndex(i);
                }}
                aria-label={`Ver foto ${i + 1}`}
                aria-current={i === index}
                className={`relative h-14 w-20 shrink-0 overflow-hidden transition-opacity ${i === index ? "opacity-100 outline outline-1 outline-champagne" : "opacity-45 hover:opacity-80"}`}
              >
                <Image src={img.src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
