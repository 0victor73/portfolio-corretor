"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { site } from "@/config/site";

let hasMounted = false;

/**
 * Transição entre páginas: uma cortina sobe revelando a nova página.
 * Na primeira carga quem faz esse papel é o Preloader.
 * Só opacity/transform; o conteúdo recebe apenas opacity para não
 * quebrar elementos fixos e o pin do ScrollTrigger.
 */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [withCurtain] = useState(() => hasMounted);

  useEffect(() => {
    hasMounted = true;
  }, []);

  if (!withCurtain || reduce) return <>{children}</>;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[120] flex origin-top items-center justify-center bg-ink-2"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
      >
        <motion.span
          className="font-display text-3xl italic text-champagne"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {site.name}
        </motion.span>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.35 }}>
        {children}
      </motion.div>
    </>
  );
}
