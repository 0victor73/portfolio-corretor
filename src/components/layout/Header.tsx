"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/config/site";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { useScrollLock } from "@/components/providers/SmoothScroll";
import { WhatsApp } from "@/components/ui/icons";

const EASE = [0.76, 0, 0.24, 1] as const;

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hiddenBar, setHiddenBar] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  useScrollLock(open);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 60);
    setHiddenBar(y > 400 && y > prev);
  });

  // Fecha o menu ao navegar
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const [first, ...rest] = site.name.split(" ");

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-[80] transition-colors duration-500 ${solid && !open ? "border-b border-line bg-ink/80 backdrop-blur-md" : "border-b border-transparent"}`}
        animate={{ y: hiddenBar && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:h-20 md:px-10">
          <Link href="/" className="group flex min-h-11 flex-col justify-center leading-none">
            <span className="font-display text-[1.35rem] md:text-2xl">
              {first} <span className="italic text-champagne">{rest.join(" ")}</span>
            </span>
            <span className="mt-1 text-[0.6rem] uppercase tracking-[0.3em] text-mute">{site.tagline}</span>
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
            {nav.map((item) => {
              const active = item.href === pathname || (item.href === "/imoveis" && pathname.startsWith("/imoveis"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="group relative py-3 text-[0.8rem] uppercase tracking-[0.18em] text-bone/85 transition-colors hover:text-bone"
                >
                  {item.label}
                  <span className={`absolute inset-x-0 bottom-2 h-px origin-left bg-champagne transition-transform duration-500 ease-[var(--ease-out-expo)] ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </Link>
              );
            })}
            <a
              href={whatsappLink(waMessages.default)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-champagne/60 px-5 text-[0.75rem] uppercase tracking-[0.16em] text-champagne transition-colors hover:bg-champagne hover:text-ink"
            >
              <WhatsApp width={18} height={18} /> Falar no WhatsApp
            </a>
          </nav>

          <button
            ref={menuButton}
            type="button"
            className="relative z-[90] flex size-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-7">
              <span className={`absolute left-0 top-0 h-px w-full bg-bone transition-transform duration-500 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-px w-full bg-bone transition-transform duration-500 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[75] flex flex-col justify-between bg-ink px-5 pb-10 pt-28 lg:hidden"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <nav aria-label="Menu móvel">
              <ul className="space-y-2">
                {[{ href: "/", label: "Início" }, ...nav].map((item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.06 }}>
                      <Link
                        ref={i === 0 ? firstLink : undefined}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex min-h-11 items-baseline gap-4 py-1 font-display text-5xl font-light"
                      >
                        <span className="font-sans text-xs text-champagne">0{i + 1}</span>
                        {item.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="space-y-4 border-t border-line pt-6 text-sm text-mute">
              <a
                href={whatsappLink(waMessages.default)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-champagne text-[0.8rem] font-medium uppercase tracking-[0.16em] text-ink"
              >
                <WhatsApp /> Falar no WhatsApp
              </a>
              <p>
                {site.phoneDisplay} · {site.creci}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
