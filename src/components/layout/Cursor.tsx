"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Cursor customizado (ponto + rótulo contextual). Use data-cursor="Ver"
 * em qualquer elemento para exibir um rótulo. Só em mouse/trackpad e
 * sem prefers-reduced-motion; o cursor nativo volta nos demais casos.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hover, setHover] = useState(false);
  const [hidden, setHidden] = useState(true);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 45, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 600, damping: 45, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches) return;
    setEnabled(true);
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
    };
    const over = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-cursor], a, button, [role='button'], input, select, label");
      setLabel(el?.getAttribute("data-cursor") ?? null);
      setHover(Boolean(el));
    };
    const leave = () => setHidden(true);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const scale = label ? 1 : hover ? 0.5 : 0.12;

  return (
    <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[400]" style={{ x: sx, y: sy }}>
      <motion.div
        className={`-ml-12 -mt-12 flex size-24 items-center justify-center rounded-full ${label ? "bg-champagne" : hover ? "border border-champagne bg-transparent" : "bg-bone"}`}
        animate={{ scale, opacity: hidden ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
      >
        <span className={`text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink transition-opacity duration-200 ${label ? "opacity-100" : "opacity-0"}`}>{label}</span>
      </motion.div>
    </motion.div>
  );
}
