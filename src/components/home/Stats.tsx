import { stats } from "@/data/content";
import { Counter } from "@/components/ui/Counter";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** 04 · Resultados: contadores animados. */
export function Stats() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40" aria-labelledby="resultados-title">
      <SectionHeading index="04" eyebrow="Resultados" id="resultados-title" title={["Números que", "*inspiram* confiança"]} />
      <dl className="mt-16 grid border-t border-line md:mt-24 md:grid-cols-2 lg:grid-cols-12">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col justify-between gap-10 border-b border-line py-10 md:px-6 md:odd:border-r lg:border-r-0 lg:py-14 ${
              ["lg:col-span-5 lg:pr-12", "lg:col-span-4 lg:border-l lg:px-10", "lg:col-span-3 lg:border-l lg:px-10", "lg:col-span-12 lg:flex-row lg:items-end lg:justify-between"][i]
            }`}
          >
            <dt className="order-2 max-w-xs">
              <span className="block text-lg text-bone">{s.label}</span>
              <span className="mt-1 block text-sm text-mute">{s.note}</span>
            </dt>
            <dd className={`order-1 whitespace-nowrap font-display font-light leading-[0.85] tracking-[-0.03em] text-champagne ${i === 3 ? "text-[clamp(4.5rem,12vw,11rem)]" : "text-[clamp(3.6rem,7vw,7.5rem)]"}`}>
              <Counter value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
