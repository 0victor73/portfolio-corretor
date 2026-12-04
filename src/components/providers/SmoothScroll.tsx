"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const LenisContext = createContext<Lenis | null>(null);
/** Acesso à instância do Lenis (null em reduced-motion ou antes de montar). */
export const useLenis = () => useContext(LenisContext);

/** Trava/destrava a rolagem (menu mobile, lightbox), com ou sem Lenis. */
export function useScrollLock(locked: boolean) {
  const lenis = useLenis();
  useEffect(() => {
    if (!locked) return;
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = prev;
    };
  }, [locked, lenis]);
}

/**
 * Rolagem suave com Lenis, sincronizada ao ticker do GSAP para que
 * ScrollTrigger (pin, scrub) e Lenis andem no mesmo quadro.
 * Com prefers-reduced-motion, a rolagem nativa é mantida.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    if (process.env.NODE_ENV === "development") (window as unknown as { __lenis: Lenis }).__lenis = instance;
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // Ao trocar de página: volta ao topo (ou vai até a âncora) e recalcula os triggers.
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) {
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    }
    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (hash) {
        const el = document.querySelector<HTMLElement>(hash);
        if (el) {
          if (lenis) lenis.scrollTo(el, { immediate: true, force: true });
          else el.scrollIntoView();
        }
      }
    }, 120);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
