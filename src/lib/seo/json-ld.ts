import type { Day, Faq, Service, Site } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site-utils";

import { CATEGORY_SCHEMA_TYPES } from "./categories";

const SCHEMA_DAYS: Record<Day, string> = {
  Mo: "Monday",
  Tu: "Tuesday",
  We: "Wednesday",
  Th: "Thursday",
  Fr: "Friday",
  Sa: "Saturday",
  Su: "Sunday",
};

type JsonLdObject = Record<string, unknown>;

export function businessId(site: Site): string {
  return `${site.url}/#business`;
}

/** schema.org type for the business: explicit override, else mapped from the category. */
export function businessSchemaType(site: Site): string | readonly string[] {
  return site.business.schemaType ?? CATEGORY_SCHEMA_TYPES[site.business.category];
}

/** LocalBusiness (subtype from category) for the whole site. Rendered once in the root layout. */
export function localBusinessJsonLd(site: Site, imageUrl: string): JsonLdObject {
  const { business, contact } = site;
  const a = contact.address;
  return {
    "@context": "https://schema.org",
    "@type": businessSchemaType(site),
    "@id": businessId(site),
    name: business.name,
    legalName: business.legalName,
    description: business.description,
    slogan: business.tagline,
    url: absoluteUrl(site, "/"),
    image: imageUrl,
    ...(business.logo ? { logo: new URL(business.logo.src, `${site.url}/`).toString() } : {}),
    telephone: contact.phone.replace(/[^\d+]/g, ""),
    email: contact.email,
    ...(business.priceRange ? { priceRange: business.priceRange } : {}),
    ...(business.foundedYear ? { foundingDate: String(business.foundedYear) } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: [a.street, a.locality].filter(Boolean).join(", "),
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: contact.geo.lat,
      longitude: contact.geo.lng,
    },
    hasMap: `https://www.google.com/maps?q=${contact.geo.lat},${contact.geo.lng}`,
    areaServed: { "@type": "City", name: a.city },
    openingHoursSpecification: contact.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => `https://schema.org/${SCHEMA_DAYS[d]}`),
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: site.social.map((s) => s.url),
  };
}

export function websiteJsonLd(site: Site): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.business.name,
    url: absoluteUrl(site, "/"),
    inLanguage: site.locale,
    publisher: { "@id": businessId(site) },
  };
}

export function breadcrumbJsonLd(site: Site, items: { name: string; path: string }[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(site, item.path),
    })),
  };
}

export function serviceJsonLd(site: Site, service: Service): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: absoluteUrl(site, `/services/${service.slug}`),
    provider: { "@id": businessId(site) },
    areaServed: { "@type": "City", name: site.contact.address.city },
  };
}

export function faqJsonLd(faqs: Faq[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
