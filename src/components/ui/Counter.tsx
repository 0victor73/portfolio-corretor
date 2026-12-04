"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

type Props = { value: number; decimals?: number; prefix?: string; suffix?: string; duration?: number; className?: string };

const fmt = (v: number, d: number) => v.toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d });

/**
 * Número que conta até o valor final ao entrar na tela.
 * O HTML do servidor já traz o valor final (bom para SEO e sem JS).
 */
export function Counter({ value, decimals = 0, prefix = "", suffix = "", duration = 2.2, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (!inView) {
      el.textContent = `${prefix}${fmt(0, decimals)}${suffix}`;
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = `${prefix}${fmt(v, decimals)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, reduce, value, decimals, prefix, suffix, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {`${prefix}${fmt(value, decimals)}${suffix}`}
    </span>
  );
}
