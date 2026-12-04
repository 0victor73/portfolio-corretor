"use client";

import { AnimatePresence, animate, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { markIntroDone } from "@/lib/intro";
import { useScrollLock } from "@/components/providers/SmoothScroll";

const EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Preloader curto (≈1,6 s) exibido só na primeira visita da sessão.
 * Ele é renderizado no servidor (sem “flash” do site por baixo) e escondido
 * via CSS antes da hidratação quando a sessão já viu a abertura.
 */
export function Preloader() {
  const [visible, setVisible] = useState(true);
  const count = useRef<HTMLSpanElement>(null);
  useScrollLock(visible);

  useEffect(() => {
    if (document.documentElement.dataset.intro === "seen") {
      setVisible(false);
      markIntroDone();
      return;
    }
    try {
      sessionStorage.setItem("ma-intro", "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = reduce ? 0.2 : 1.5;
    const ctrl = animate(0, 100, {
      duration: total,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        if (count.current) count.current.textContent = String(Math.round(v)).padStart(3, "0");
      },
    });
    const t1 = window.setTimeout(() => setVisible(false), total * 1000 + 150);
    // O hero começa a revelar enquanto a cortina sobe.
    const t2 = window.setTimeout(markIntroDone, total * 1000 + 450);
    return () => {
      ctrl.stop();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  const [first, ...rest] = site.name.split(" ");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          data-preloader
          role="status"
          aria-label="Carregando"
          className="fixed inset-0 z-[150] flex flex-col justify-between bg-ink px-6 py-8 md:px-12 md:py-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: EASE }}
        >
          <div className="flex justify-between text-[0.7rem] uppercase tracking-[0.25em] text-mute">
            <span>{site.tagline}</span>
            <span>
              {site.address.city} · {site.address.state}
            </span>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="overflow-hidden">
              <motion.p
                className="font-display text-[clamp(2.75rem,9vw,7rem)] font-light leading-none"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              >
                {first} <span className="italic text-champagne">{rest.join(" ")}</span>
              </motion.p>
            </div>
            <div className="mt-8 h-px w-40 overflow-hidden bg-line">
              <motion.div className="h-full origin-left bg-champagne" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }} />
            </div>
          </div>

          <div className="flex items-end justify-between">
            <span className="text-[0.7rem] uppercase tracking-[0.25em] text-mute">{site.creci}</span>
            <span ref={count} className="font-display text-5xl font-light tabular-nums text-champagne md:text-6xl" aria-hidden>
              000
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
