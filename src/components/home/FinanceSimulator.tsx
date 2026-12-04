"use client";

import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useId, useMemo, useState } from "react";
import { simulate, type AmortizationSystem } from "@/lib/finance";
import { formatBRL, formatCompactBRL } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

function AnimatedMoney({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const spring = useSpring(value, { stiffness: 90, damping: 20 });
  const text = useTransform(spring, (v) => formatBRL(Math.round(v)));
  useEffect(() => {
    if (reduce) spring.jump(value);
    else spring.set(value);
  }, [value, spring, reduce]);
  return <motion.span className="tabular-nums">{text}</motion.span>;
}

type SliderProps = { label: string; value: number; min: number; max: number; step: number; display: string; onChange: (v: number) => void; hint?: string };

function Slider({ label, value, min, max, step, display, onChange, hint }: SliderProps) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="border-b border-line pb-3">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[0.75rem] uppercase tracking-[0.2em] text-mute">
          {label}
        </label>
        <output htmlFor={id} className="font-display text-2xl tabular-nums md:text-3xl">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ ["--p" as string]: `${pct}%` }}
        aria-valuetext={display}
      />
      {hint && <p className="-mt-1 text-xs text-mute">{hint}</p>}
    </div>
  );
}

/** 06 · Simulador de financiamento (SAC ou Price) com gráfico animado. */
export function FinanceSimulator() {
  const [value, setValue] = useState(3_000_000);
  const [down, setDown] = useState(30);
  const [years, setYears] = useState(30);
  const [rate, setRate] = useState(11.5);
  const [system, setSystem] = useState<AmortizationSystem>("sac");
  const [hover, setHover] = useState<number | null>(null);
  const reduce = useReducedMotion();

  // Permite chegar da página do imóvel com o valor preenchido: /?valor=8900000#simulador
  useEffect(() => {
    const v = Number(new URLSearchParams(window.location.search).get("valor"));
    if (v >= 300_000 && v <= 20_000_000) setValue(Math.round(v / 50_000) * 50_000);
  }, []);

  const r = useMemo(() => simulate({ propertyValue: value, downPaymentPct: down, years, annualRatePct: rate, system }), [value, down, years, rate, system]);
  const max = Math.max(...r.years.map((y) => y.avgInstallment));
  const shown = hover !== null ? r.years[hover] : null;

  const message = `Olá, ${site.name.split(" ")[0]}! Fiz uma simulação no seu site: imóvel de ${formatBRL(value)}, entrada de ${down}% (${formatBRL(r.downPayment)}), ${years} anos, taxa de ${rate.toLocaleString("pt-BR")}% a.a., sistema ${system.toUpperCase()}. Primeira parcela estimada de ${formatBRL(Math.round(r.firstInstallment))}. Podemos conversar?`;

  return (
    <section id="simulador" data-wa-context="finance" className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40" aria-labelledby="simulador-title">
      <SectionHeading
        index="06"
        eyebrow="Simulador de financiamento"
        id="simulador-title"
        title={["Planeje com", "*clareza*"]}
        aside={<p>Ajuste os valores e veja, em segundos, como fica a parcela. Depois, eu apresento as melhores condições dos bancos parceiros.</p>}
      />

      <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-16">
        <form className="space-y-6 lg:col-span-5" onSubmit={(e) => e.preventDefault()} aria-label="Parâmetros da simulação">
          <Slider label="Valor do imóvel" value={value} min={500_000} max={15_000_000} step={50_000} display={formatCompactBRL(value)} onChange={setValue} />
          <Slider label="Entrada" value={down} min={20} max={80} step={5} display={`${down}%`} hint={formatBRL(r.downPayment)} onChange={setDown} />
          <Slider label="Prazo" value={years} min={5} max={35} step={1} display={`${years} anos`} onChange={setYears} />
          <Slider label="Taxa de juros" value={rate} min={8} max={14} step={0.1} display={`${rate.toLocaleString("pt-BR", { minimumFractionDigits: 1 })}% a.a.`} onChange={setRate} />

          <fieldset>
            <legend className="text-[0.75rem] uppercase tracking-[0.2em] text-mute">Sistema de amortização</legend>
            <div className="mt-3 grid grid-cols-2 rounded-full border border-line p-1">
              {(["sac", "price"] as const).map((s) => (
                <label key={s} className="relative flex min-h-11 cursor-pointer items-center justify-center rounded-full text-[0.8rem] uppercase tracking-[0.16em] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-champagne">
                  <input type="radio" name="sistema" value={s} checked={system === s} onChange={() => setSystem(s)} className="sr-only" />
                  {system === s && <motion.span layoutId="sys-pill" className="absolute inset-0 rounded-full bg-champagne" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                  <span className={`relative transition-colors ${system === s ? "text-ink" : "text-bone"}`}>{s === "sac" ? "SAC" : "Price"}</span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-mute">
              {system === "sac" ? "SAC: parcelas começam maiores e diminuem com o tempo." : "Price: parcelas iguais do início ao fim."}
            </p>
          </fieldset>
        </form>

        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 gap-px border border-line bg-line">
            {[
              { k: "Primeira parcela", v: r.firstInstallment, big: true },
              { k: system === "sac" ? "Última parcela" : "Parcela fixa", v: r.lastInstallment },
              { k: "Valor financiado", v: r.financed },
              { k: "Total de juros", v: r.totalInterest },
            ].map((item) => (
              <div key={item.k} className="bg-ink p-5 md:p-7">
                <p className="text-[0.7rem] uppercase tracking-[0.2em] text-mute">{item.k}</p>
                <p className={`mt-3 font-display ${item.big ? "text-[clamp(1.9rem,3.6vw,3.2rem)] text-champagne" : "text-[clamp(1.4rem,2.4vw,2.1rem)]"}`}>
                  <AnimatedMoney value={Math.round(item.v)} />
                </p>
              </div>
            ))}
          </div>

          <figure className="mt-10" aria-labelledby="grafico-legenda">
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-mute">
              <figcaption id="grafico-legenda" className="uppercase tracking-[0.2em]">
                Parcela média mensal por ano
              </figcaption>
              <div className="flex gap-5" aria-hidden>
                <span className="flex items-center gap-2">
                  <span className="size-2.5 bg-champagne" /> Amortização
                </span>
                <span className="flex items-center gap-2">
                  <span className="size-2.5 bg-bone/30" /> Juros
                </span>
              </div>
            </div>

            <p className="mt-4 min-h-6 text-sm" aria-hidden>
              {shown ? (
                <>
                  Ano {shown.year}: <span className="text-champagne">{formatBRL(Math.round(shown.avgInstallment))}</span> por mês · amortização {formatBRL(Math.round(shown.amortization))} · juros{" "}
                  {formatBRL(Math.round(shown.interest))}
                </>
              ) : (
                <span className="text-mute">Passe o mouse ou toque nas barras para ver cada ano.</span>
              )}
            </p>

            <div className="mt-4 flex h-56 items-end gap-[3px] md:h-72" aria-hidden onPointerLeave={() => setHover(null)}>
              {r.years.map((y, i) => {
                const h = y.avgInstallment / max;
                const amortShare = y.amortization / y.avgInstallment;
                return (
                  <div key={y.year} className="relative flex h-full flex-1 items-end" onPointerEnter={() => setHover(i)} onPointerDown={() => setHover(i)}>
                    <motion.div
                      className={`flex w-full origin-bottom flex-col ${hover === i ? "opacity-100" : hover !== null ? "opacity-50" : ""}`}
                      style={{ height: "100%" }}
                      initial={false}
                      animate={{ scaleY: h }}
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 20, delay: i * 0.012 }}
                    >
                      <span className="w-full bg-bone/30" style={{ flexGrow: 1 - amortShare }} />
                      <span className="w-full bg-champagne" style={{ flexGrow: amortShare }} />
                    </motion.div>
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex justify-between text-xs text-mute" aria-hidden>
              <span>Ano 1</span>
              <span>Ano {years}</span>
            </div>

            {/* Versão acessível do gráfico */}
            <p className="sr-only">
              Primeira parcela de {formatBRL(Math.round(r.firstInstallment))} e última de {formatBRL(Math.round(r.lastInstallment))}, ao longo de {years} anos, com {formatBRL(Math.round(r.totalInterest))} de juros no total.
            </p>
          </figure>

          <div className="mt-10 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
            <p className="max-w-sm text-sm text-mute">
              Renda familiar sugerida: <strong className="font-medium text-bone">{formatBRL(Math.round(r.suggestedIncome))}</strong>. Simulação ilustrativa, sem seguros, taxas e CET.
            </p>
            <ButtonLink href={whatsappLink(message)} external>
              Simular com a Marina
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
