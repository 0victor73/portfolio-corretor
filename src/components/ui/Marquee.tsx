/**
 * Faixa infinita em CSS puro (transform). A segunda cópia é decorativa
 * (aria-hidden) e a animação para com prefers-reduced-motion.
 */
export function Marquee({ items, label, duration = 45 }: { items: readonly string[]; label: string; duration?: number }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} aria-label={hidden ? undefined : label} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <li key={item} className="flex items-center">
          <span className={`px-6 font-display text-[clamp(2.75rem,8vw,7.5rem)] font-light italic leading-none md:px-10 ${i % 2 ? "text-outline" : "text-bone"}`}>{item}</span>
          <span aria-hidden className="size-2.5 rotate-45 bg-champagne" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative overflow-hidden border-y border-line py-8 md:py-12">
      <div className="flex w-max animate-marquee motion-reduce:animate-none" style={{ ["--marquee-duration" as string]: `${duration}s` }}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
