import { site } from "@/config/site";
import type { Property } from "@/data/properties";
import { neighborhoods } from "@/data/neighborhoods";

const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);

export function agentSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${site.url}/#agent`,
    name: site.brand,
    description: site.description,
    url: site.url,
    image: site.images.portrait,
    telephone: site.phoneDisplay,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    areaServed: site.areas.map((name) => ({ "@type": "Place", name: `${name}, ${site.address.city} - ${site.address.state}` })),
    identifier: site.creci,
    sameAs: [site.instagram, site.linkedin].filter(Boolean),
  };
}

export function listingSchema(p: Property) {
  const n = neighborhoods[p.neighborhood];
  const residence = p.type === "casa" ? "SingleFamilyResidence" : "Apartment";
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: p.title,
    description: p.description[0],
    url: abs(`/imoveis/${p.slug}`),
    image: p.images.map((i) => i.src),
    identifier: p.ref,
    offers: {
      "@type": "Offer",
      price: p.price,
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
      businessFunction: p.purpose === "venda" ? "http://purl.org/goodrelations/v1#Sell" : "http://purl.org/goodrelations/v1#LeaseOut",
      seller: { "@id": `${site.url}/#agent` },
    },
    about: {
      "@type": residence,
      name: p.title,
      numberOfRooms: p.bedrooms,
      numberOfBedrooms: p.bedrooms,
      numberOfBathroomsTotal: p.bathrooms,
      floorSize: { "@type": "QuantitativeValue", value: p.area, unitCode: "MTK" },
      address: {
        "@type": "PostalAddress",
        addressLocality: site.address.city,
        addressRegion: site.address.state,
        addressCountry: "BR",
        streetAddress: p.neighborhood,
      },
      geo: { "@type": "GeoCoordinates", latitude: n.geo.lat, longitude: n.geo.lng },
    },
  };
}
