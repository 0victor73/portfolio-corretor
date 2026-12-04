import { site } from "@/config/site";
import type { Property } from "@/data/properties";
import { formatPrice } from "./format";

/** Gera o link wa.me com a mensagem já preenchida. */
export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * Mensagens pré-preenchidas. EDITAR o tom se quiser, mas mantenha a
 * referência do imóvel: ela ajuda o corretor a responder mais rápido.
 */
export const waMessages = {
  default: `Olá, ${site.name.split(" ")[0]}! Vim pelo seu site e gostaria de conversar sobre imóveis de alto padrão em Salvador.`,
  search: `Olá, ${site.name.split(" ")[0]}! Estou procurando um imóvel e gostaria da sua curadoria. Posso contar o que procuro?`,
  finance: `Olá, ${site.name.split(" ")[0]}! Fiz uma simulação de financiamento no seu site e gostaria de conversar sobre as condições.`,
  sell: `Olá, ${site.name.split(" ")[0]}! Tenho um imóvel de alto padrão e gostaria de conversar sobre uma avaliação.`,
  property: (p: Property) =>
    `Olá, ${site.name.split(" ")[0]}! Tenho interesse no imóvel "${p.title}" (ref. ${p.ref}), em ${p.neighborhood}, anunciado por ${formatPrice(p)}. Podemos conversar?`,
  visit: (p: Property) =>
    `Olá, ${site.name.split(" ")[0]}! Gostaria de agendar uma visita ao imóvel "${p.title}" (ref. ${p.ref}), em ${p.neighborhood}. Quais horários você tem disponíveis?`,
};

/** Contextos que as seções podem declarar com data-wa-context="..." */
export type WaContext = "default" | "search" | "finance" | "sell";
