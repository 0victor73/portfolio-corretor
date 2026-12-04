import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/data/properties";
import { formatPrice, typeLabel, pad } from "@/lib/format";
import { ArrowUpRight } from "@/components/ui/icons";

type Props = {
  property: Property;
  index?: number;
  total?: number;
  /** Proporção da foto; varia para não deixar todos os cards iguais. */
  aspect?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  draggable?: boolean;
};

/**
 * Card editorial: zoom suave e troca para a segunda foto no hover,
 * botão “Ver imóvel” que surge (no touch ele já aparece).
 */
export function PropertyCard({ property: p, index, total, aspect = "aspect-[4/5]", sizes = "(min-width: 1024px) 40vw, 85vw", className = "", priority, draggable = true }: Props) {
  const [cover, second] = p.images;
  return (
    <article className={`group relative ${className}`}>
      <Link href={`/imoveis/${p.slug}`} data-cursor="Ver" className="block" draggable={draggable}>
        <div className={`relative overflow-hidden bg-ink-2 ${aspect}`}>
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes={sizes}
            priority={priority}
            draggable={false}
            className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06] motion-reduce:transition-none"
          />
          {second && (
            <Image
              src={second.src}
              alt=""
              fill
              sizes={sizes}
              draggable={false}
              className="object-cover opacity-0 transition-[opacity,transform] duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06] group-hover:opacity-100 motion-reduce:hidden [@media(hover:none)]:hidden"
            />
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-ink/20" />

          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 text-[0.7rem] uppercase tracking-[0.22em] text-bone/90">
            <span>{index !== undefined && total ? `${pad(index + 1)} / ${pad(total)}` : p.ref}</span>
            <span className="rounded-full border border-bone/30 px-3 py-1 backdrop-blur-sm">{p.purpose === "venda" ? "Venda" : "Locação"}</span>
          </div>

          <span
            aria-hidden
            className="absolute bottom-5 right-5 flex min-h-11 items-center gap-2 rounded-full bg-champagne px-5 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-ink transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)] [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
          >
            Ver imóvel <ArrowUpRight width={16} height={16} />
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <p className="text-[0.7rem] uppercase tracking-[0.22em] text-mute">
              {typeLabel[p.type]} · {p.neighborhood}
            </p>
            <h3 className="mt-2 font-display text-[clamp(1.6rem,2.4vw,2.3rem)] leading-tight transition-colors group-hover:text-champagne">{p.title}</h3>
          </div>
          <div className="shrink-0 text-right">
            <p className="font-display text-xl text-champagne md:text-2xl">{formatPrice(p)}</p>
            <p className="mt-1 text-xs text-mute">
              {p.area} m² · {p.suites} suítes
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
