"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { properties, type Property, type PropertyType, type Purpose } from "@/data/properties";
import { neighborhoodNames } from "@/data/neighborhoods";
import { typeLabel } from "@/lib/format";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { PropertyCard } from "./PropertyCard";
import { ButtonLink } from "@/components/ui/Button";

type Range = { id: string; label: string; min: number; max: number };

/** EDITAR: faixas de preço por finalidade. */
const priceRanges: Record<Purpose, Range[]> = {
  venda: [
    { id: "ate-3mi", label: "Até R$ 3 mi", min: 0, max: 3_000_000 },
    { id: "3-6mi", label: "R$ 3 a 6 mi", min: 3_000_000, max: 6_000_000 },
    { id: "6-10mi", label: "R$ 6 a 10 mi", min: 6_000_000, max: 10_000_000 },
    { id: "10mi", label: "Acima de R$ 10 mi", min: 10_000_000, max: Infinity },
  ],
  locacao: [
    { id: "ate-20mil", label: "Até R$ 20 mil/mês", min: 0, max: 20_000 },
    { id: "20mil", label: "Acima de R$ 20 mil/mês", min: 20_000, max: Infinity },
  ],
};

const sorts = {
  relevancia: { label: "Relevância", fn: (a: Property, b: Property) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) },
  "menor-preco": { label: "Menor preço", fn: (a: Property, b: Property) => a.price - b.price },
  "maior-preco": { label: "Maior preço", fn: (a: Property, b: Property) => b.price - a.price },
  "maior-area": { label: "Maior área", fn: (a: Property, b: Property) => b.area - a.area },
} as const;
type SortKey = keyof typeof sorts;

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`relative min-h-11 rounded-full border px-5 text-[0.8rem] tracking-[0.04em] transition-colors duration-300 ${active ? "border-champagne text-ink" : "border-line text-bone/85 hover:border-bone/50"}`}
    >
      {active && <motion.span className="absolute inset-0 rounded-full bg-champagne" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} />}
      <span className="relative">{children}</span>
    </button>
  );
}

function Group({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 text-[0.7rem] uppercase tracking-[0.22em] text-mute">{legend}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

/**
 * Lista com filtros (tipo, bairro, finalidade, faixa de preço) e ordenação.
 * O estado fica na URL (compartilhável) e os cards se reorganizam com layout animations.
 */
export function PropertyExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const tipo = params.get("tipo") as PropertyType | null;
  const bairro = params.get("bairro");
  const finalidade = params.get("finalidade") as Purpose | null;
  const preco = params.get("preco");
  const ordem = (params.get("ordem") as SortKey) in sorts ? (params.get("ordem") as SortKey) : "relevancia";

  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value === null || next.get(key) === value) next.delete(key);
    else next.set(key, value);
    if (key === "finalidade") next.delete("preco");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const range = finalidade ? priceRanges[finalidade].find((r) => r.id === preco) : undefined;

  const list = useMemo(
    () =>
      properties
        .filter((p) => (!tipo || p.type === tipo) && (!bairro || p.neighborhood === bairro) && (!finalidade || p.purpose === finalidade) && (!range || (p.price >= range.min && p.price < range.max)))
        .sort(sorts[ordem].fn),
    [tipo, bairro, finalidade, range, ordem],
  );

  const activeCount = [tipo, bairro, finalidade, preco].filter(Boolean).length;

  return (
    <div>
      <div className="grid gap-8 border-y border-line py-8 md:grid-cols-2 xl:grid-cols-4" role="search" aria-label="Filtrar imóveis">
        <Group legend="Finalidade">
          <Chip active={!finalidade} onClick={() => set("finalidade", null)}>
            Todas
          </Chip>
          <Chip active={finalidade === "venda"} onClick={() => set("finalidade", "venda")}>
            Comprar
          </Chip>
          <Chip active={finalidade === "locacao"} onClick={() => set("finalidade", "locacao")}>
            Alugar
          </Chip>
        </Group>
        <Group legend="Tipo">
          <Chip active={!tipo} onClick={() => set("tipo", null)}>
            Todos
          </Chip>
          {(Object.keys(typeLabel) as PropertyType[]).map((t) => (
            <Chip key={t} active={tipo === t} onClick={() => set("tipo", t)}>
              {typeLabel[t]}
            </Chip>
          ))}
        </Group>
        <Group legend="Bairro">
          <Chip active={!bairro} onClick={() => set("bairro", null)}>
            Todos
          </Chip>
          {neighborhoodNames.map((n) => (
            <Chip key={n} active={bairro === n} onClick={() => set("bairro", n)}>
              {n}
            </Chip>
          ))}
        </Group>
        <Group legend="Faixa de preço">
          {finalidade ? (
            priceRanges[finalidade].map((r) => (
              <Chip key={r.id} active={preco === r.id} onClick={() => set("preco", r.id)}>
                {r.label}
              </Chip>
            ))
          ) : (
            <p className="text-sm leading-relaxed text-mute">Escolha comprar ou alugar para filtrar por preço.</p>
          )}
        </Group>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-mute" aria-live="polite">
          <span className="font-display text-2xl text-bone">{list.length}</span> {list.length === 1 ? "imóvel encontrado" : "imóveis encontrados"}
          {activeCount > 0 && (
            <button type="button" onClick={() => router.replace(pathname, { scroll: false })} className="ml-4 inline-flex min-h-11 items-center underline decoration-line underline-offset-4 hover:text-champagne">
              Limpar filtros
            </button>
          )}
        </p>
        <label className="flex items-center gap-3 text-sm text-mute">
          Ordenar por
          <select
            value={ordem}
            onChange={(e) => set("ordem", e.target.value === "relevancia" ? null : e.target.value)}
            className="min-h-11 rounded-full border border-line bg-ink px-4 text-bone"
          >
            {Object.entries(sorts).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <h2 className="sr-only">Resultados</h2>
      <LayoutGroup>
        <motion.ul layout={!reduce} className="mt-12 grid grid-flow-dense gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => {
              const wide = i % 5 === 0; // ritmo editorial: um card largo a cada cinco
              return (
                <motion.li
                  key={p.slug}
                  layout={!reduce}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className={wide ? "md:col-span-2" : ""}
                >
                  <PropertyCard property={p} aspect={wide ? "aspect-[4/5] md:aspect-[16/9]" : "aspect-[4/5]"} sizes={wide ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"} priority={i < 2} />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      {list.length === 0 && (
        <div className="mt-6 border border-line px-6 py-16 text-center md:py-24">
          <p className="font-display text-4xl font-light md:text-5xl">
            Nenhum imóvel com esses filtros <span className="italic text-champagne">por enquanto.</span>
          </p>
          <p className="mx-auto mt-4 max-w-md text-mute">Boa parte da minha carteira é apresentada só em conversa. Conte o que procura e eu faço a curadoria para você.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href={whatsappLink(waMessages.search)} external>
              Descrever o que procuro
            </ButtonLink>
            <button type="button" onClick={() => router.replace(pathname, { scroll: false })} className="min-h-11 rounded-full border border-line px-6 text-[0.8125rem] uppercase tracking-[0.14em] hover:border-champagne hover:text-champagne">
              Limpar filtros
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
