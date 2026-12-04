"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ElementType } from "react";

type Props = {
  /** Cada item é uma linha. Palavras entre *asteriscos* ficam em itálico champanhe. */
  lines: string[];
  as?: ElementType;
  className?: string;
  id?: string;
  delay?: number;
  stagger?: number;
  /** Quando definido, ignora o viewport e anima só quando `play` for true. */
  play?: boolean;
};

/**
 * Título revelado palavra por palavra (máscara + translateY).
 * O texto completo fica disponível para leitores de tela em um span sr-only.
 */
export function RevealText({ lines, as: Tag = "h2", className = "", id, delay = 0, stagger = 0.07, play }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const show = play ?? inView;
  const plain = lines.join(" ").replace(/\*/g, "");
  let index = 0;

  return (
    <Tag ref={ref} id={id} className={className}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.split(" ").map((raw, wi) => {
              const emphasis = raw.startsWith("*") && raw.replace(/[.,;!?]$/, "").endsWith("*");
              const word = raw.replace(/\*/g, "");
              const i = index++;
              return (
                <span key={wi} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                  <motion.span
                    className={`inline-block will-change-transform ${emphasis ? "italic text-champagne" : ""}`}
                    initial={reduce ? false : { y: "110%" }}
                    animate={show || reduce ? { y: "0%" } : undefined}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: delay + i * stagger }}
                  >
                    {word}
                  </motion.span>
                  {wi < line.split(" ").length - 1 ? " " : null}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </Tag>
  );
}
