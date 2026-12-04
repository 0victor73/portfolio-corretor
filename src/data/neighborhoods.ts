/**
 * Bairros usados no mapa estilizado e no schema.org.
 * EDITAR: para outra cidade, troque os nomes, as coordenadas reais (geo)
 * e a posição aproximada no desenho do mapa (map, em um viewBox de 400 × 300).
 */
export const neighborhoods = {
  "Horto Florestal": {
    blurb: "Ruas arborizadas, silêncio e lotes generosos no coração verde de Salvador.",
    map: { x: 176, y: 128 },
    geo: { lat: -12.9946, lng: -38.4859 },
  },
  Barra: {
    blurb: "O pôr do sol mais famoso da cidade, o Farol e a vida à beira-mar.",
    map: { x: 88, y: 222 },
    geo: { lat: -13.0096, lng: -38.5322 },
  },
  Pituba: {
    blurb: "Orla urbana, serviços completos e edifícios de alto padrão a passos da praia.",
    map: { x: 244, y: 164 },
    geo: { lat: -12.9987, lng: -38.4563 },
  },
  "Vilas do Atlântico": {
    blurb: "Casas com quintal, condomínios à beira-mar e ritmo de praia o ano inteiro.",
    map: { x: 356, y: 58 },
    geo: { lat: -12.8963, lng: -38.3087 },
  },
} as const;

export type NeighborhoodName = keyof typeof neighborhoods;
export const neighborhoodNames = Object.keys(neighborhoods) as NeighborhoodName[];
