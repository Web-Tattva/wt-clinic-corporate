import { postPath, teamPath } from "@/lib/routes";
import type { Day, Faq, Post, Service, Site, TeamMember } from "@/lib/schema";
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

/** Service JSON-LD. */
export function serviceJsonLd(site: Site, service: Service, options: { path?: string; name?: string } = {}): JsonLdObject {
  const city = site.contact.address.city;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: options.name ?? service.title,
    serviceType: service.title,
    description: service.summary,
    url: absoluteUrl(site, options.path ?? `/services/${service.slug}`),
    provider: { "@id": businessId(site) },
    areaServed: { "@type": "City", name: city },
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

/** Person JSON-LD for a staff profile. Not emitted for sample (placeholder) people. */
export function personJsonLd(site: Site, member: TeamMember): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.role,
    ...(member.qualifications ? { hasCredential: member.qualifications } : {}),
    ...(member.languages.length ? { knowsLanguage: member.languages } : {}),
    url: absoluteUrl(site, teamPath(member.slug)),
    worksFor: { "@id": businessId(site) },
    ...(member.image ? { image: new URL(member.image.src, `${site.url}/`).toString() } : {}),
  };
}

/** BlogPosting JSON-LD. Not emitted for sample posts. */
export function articleJsonLd(site: Site, post: Post, author?: TeamMember): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    url: absoluteUrl(site, postPath(post.slug)),
    ...(post.image ? { image: new URL(post.image.src, `${site.url}/`).toString() } : {}),
    author: author ? { "@type": "Person", name: author.name, url: absoluteUrl(site, teamPath(author.slug)) } : { "@id": businessId(site) },
    publisher: { "@id": businessId(site) },
  };
}
