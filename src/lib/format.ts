import type { Property } from "@/data/properties";

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("pt-BR");

export const formatBRL = (value: number) => brl.format(value);
export const formatNumber = (value: number) => num.format(value);

/** R$ 8,9 mi · R$ 750 mil */
export function formatCompactBRL(value: number) {
  if (value >= 1_000_000) {
    const mi = value / 1_000_000;
    return `R$ ${mi.toLocaleString("pt-BR", { maximumFractionDigits: mi >= 10 ? 1 : 2 })} mi`;
  }
  if (value >= 1_000) return `R$ ${Math.round(value / 1_000).toLocaleString("pt-BR")} mil`;
  return formatBRL(value);
}

export function formatPrice(p: Pick<Property, "price" | "purpose">) {
  return p.purpose === "locacao" ? `${formatBRL(p.price)}/mês` : formatBRL(p.price);
}

export const typeLabel: Record<Property["type"], string> = {
  casa: "Casa",
  apartamento: "Apartamento",
  cobertura: "Cobertura",
};

export const purposeLabel: Record<Property["purpose"], string> = {
  venda: "Venda",
  locacao: "Locação",
};

export const pad = (n: number) => String(n).padStart(2, "0");
