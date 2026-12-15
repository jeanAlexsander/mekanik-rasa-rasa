import { site } from "@/content/site";
import { services } from "@/content/services";

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName: `${site.name} — ${site.altName}`,
    description: site.shortDescription,
    url: site.url,
    telephone: `+${site.whatsapp.number}`,
    image: `${site.url}/images/logo.png`,
    logo: `${site.url}/images/logo.png`,
    priceRange: `Rp ${Math.min(...services.map((service) => service.price)).toLocaleString("id-ID")} – Rp ${Math.max(...services.map((service) => service.price)).toLocaleString("id-ID")}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.street}, ${site.address.village}, ${site.address.district}`,
      addressLocality: site.address.city,
      addressRegion: site.address.province,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    hasMap: site.maps.shortUrl,
    openingHoursSpecification: site.hours.map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: entry.days,
      opens: entry.opens,
      closes: entry.closes,
    })),
    areaServed: [
      { "@type": "City", name: "Purwokerto" },
      { "@type": "AdministrativeArea", name: "Kabupaten Banyumas" },
    ],
    sameAs: [site.social.instagram, site.social.tiktok],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Layanan M2R Garage",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
        },
      })),
    },
  };
}

export function localBusinessJsonLdString() {
  return JSON.stringify(buildLocalBusinessJsonLd()).replace(/</g, "\\u003c");
}
