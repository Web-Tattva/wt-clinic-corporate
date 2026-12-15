/**
 * Data access layer. THE ONLY place that knows where content comes from.
 *
 * Today every function reads local JSON (content/*.json, data/*.json) and validates it
 * with the zod schemas in ./schema.ts. Later a backend can replace the bodies of these
 * functions (fetch from an API/CMS/DB) without touching any page or component,
 * as long as the return types stay the same.
 *
 * Rules:
 * - Pages and components never import JSON directly. They call these functions.
 * - Every getter is async, even though JSON is synchronous today.
 * - Server-only. Never import this file from a client component: it would bundle the
 *   content JSON into browser JS. Form submission lives in ./forms.ts (client-safe).
 */
import { z } from "zod";

import {
  availabilitySchema,
  certificationsSchema,
  clientsSchema,
  faqsSchema,
  gallerySchema,
  legalSchema,
  packagesSchema,
  paymentsSchema,
  postsSchema,
  processSchema,
  servicesSchema,
  siteSchema,
  statsSchema,
  teamSchema,
  testimonialsSchema,
  trustBadgesSchema,
  type Availability,
  type Certification,
  type Client,
  type Faq,
  type Gallery,
  type LegalKey,
  type LegalPage,
  type Package,
  type Payment,
  type Post,
  type ProcessStep,
  type Service,
  type Site,
  type Stat,
  type TeamMember,
  type Testimonial,
  type TrustBadge,
  type UiStrings,
} from "./schema";
import { fillTemplate } from "./template";

/* -------------------------------------------------------------------------- */
/* Loading + validation                                                       */
/* -------------------------------------------------------------------------- */

function parse<T extends z.ZodType>(file: string, schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid content in ${file}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

/** Load + validate once per process. */
function once<T>(load: () => Promise<T>): () => Promise<T> {
  let cached: Promise<T> | undefined;
  return () => {
    cached ??= load().catch((error: unknown) => {
      cached = undefined; // do not cache failures
      throw error;
    });
    return cached;
  };
}

const loadSite = once(async () =>
  parse("content/site.json", siteSchema, (await import("@content/site.json")).default),
);
const loadLegal = once(async () =>
  parse("content/legal.json", legalSchema, (await import("@content/legal.json")).default),
);
const loadServices = once(async () =>
  parse("data/services.json", servicesSchema, (await import("@data/services.json")).default),
);
const loadTeam = once(async () =>
  parse("data/team.json", teamSchema, (await import("@data/team.json")).default),
);
const loadTestimonials = once(async () =>
  parse(
    "data/testimonials.json",
    testimonialsSchema,
    (await import("@data/testimonials.json")).default,
  ),
);
const loadFaqs = once(async () =>
  parse("data/faqs.json", faqsSchema, (await import("@data/faqs.json")).default),
);
const loadTrustBadges = once(async () =>
  parse("data/trust-badges.json", trustBadgesSchema, (await import("@data/trust-badges.json")).default),
);
const loadProcess = once(async () =>
  parse("data/process.json", processSchema, (await import("@data/process.json")).default),
);
const loadAvailability = once(async () =>
  parse("data/availability.json", availabilitySchema, (await import("@data/availability.json")).default),
);
const loadPackages = once(async () =>
  parse("data/packages.json", packagesSchema, (await import("@data/packages.json")).default),
);
const loadPayments = once(async () =>
  parse("data/payments.json", paymentsSchema, (await import("@data/payments.json")).default),
);
const loadGallery = once(async () =>
  parse("data/gallery.json", gallerySchema, (await import("@data/gallery.json")).default),
);
const loadPosts = once(async () =>
  parse("data/posts.json", postsSchema, (await import("@data/posts.json")).default),
);
const loadStats = once(async () =>
  parse("data/stats.json", statsSchema, (await import("@data/stats.json")).default),
);
const loadCertifications = once(async () =>
  parse("data/certifications.json", certificationsSchema, (await import("@data/certifications.json")).default),
);
const loadClients = once(async () =>
  parse("data/clients.json", clientsSchema, (await import("@data/clients.json")).default),
);

/* -------------------------------------------------------------------------- */
/* Site                                                                       */
/* -------------------------------------------------------------------------- */

export async function getSite(): Promise<Site> {
  return loadSite();
}

export async function getUi(): Promise<UiStrings> {
  return (await loadSite()).ui;
}

export async function getPage<K extends keyof Site["pages"]>(key: K): Promise<Site["pages"][K]> {
  return (await loadSite()).pages[key];
}

/** Values available to {{placeholders}} in legal.json and {name}/{year} in site.json strings. */
export async function getTemplateVars(): Promise<Record<string, string>> {
  const site = await loadSite();
  const a = site.contact.address;
  const address = [a.street, a.locality, `${a.city} ${a.postalCode}`, a.region, a.country]
    .filter(Boolean)
    .join(", ");
  return {
    url: site.url,
    year: String(new Date().getFullYear()),
    name: site.business.name,
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    address,
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "grievance.name": site.compliance.grievanceOfficer?.name ?? site.business.legalName,
    "grievance.email": site.compliance.grievanceOfficer?.email ?? site.contact.email,
  };
}

/* -------------------------------------------------------------------------- */
/* Collections                                                                */
/* -------------------------------------------------------------------------- */

export async function getServices(): Promise<Service[]> {
  return loadServices();
}

export async function getFeaturedServices(): Promise<Service[]> {
  return (await loadServices()).filter((s) => s.featured);
}

export async function getService(slug: string): Promise<Service | undefined> {
  return (await loadServices()).find((s) => s.slug === slug);
}

export async function getBookableServices(): Promise<Service[]> {
  return (await loadServices()).filter((s) => s.bookable);
}

export async function getTeam(): Promise<TeamMember[]> {
  return loadTeam();
}

export async function getTeamMember(slug: string): Promise<TeamMember | undefined> {
  return (await loadTeam()).find((m) => m.slug === slug);
}

/** Staff who can be booked for a service (all bookable staff without a slug). */
export async function getStaffFor(service?: string): Promise<TeamMember[]> {
  return (await loadTeam()).filter((m) => (service ? m.services.includes(service) : m.services.length > 0));
}

/** Reviews, optionally only those tagged with a service and/or staff slug. */
export async function getTestimonials(filter: { service?: string; staff?: string } = {}): Promise<Testimonial[]> {
  return (await loadTestimonials()).filter(
    (t) => (!filter.service || t.service === filter.service) && (!filter.staff || t.staff === filter.staff),
  );
}

/** All FAQs, or (with a service slug) the ones tagged for that service. */
export async function getFaqs(service?: string): Promise<Faq[]> {
  const faqs = await loadFaqs();
  return service ? faqs.filter((f) => f.services?.includes(service)) : faqs;
}

export async function getTrustBadges(): Promise<TrustBadge[]> {
  return loadTrustBadges();
}

export async function getProcessSteps(): Promise<ProcessStep[]> {
  return loadProcess();
}

export async function getStats(): Promise<Stat[]> {
  return loadStats();
}

export async function getCertifications(): Promise<Certification[]> {
  return loadCertifications();
}

export async function getClients(): Promise<Client[]> {
  return loadClients();
}

/** Mock availability rules for the slot picker. A backend would return real free slots instead. */
export async function getAvailability(): Promise<Availability> {
  return loadAvailability();
}

export async function getPackages(): Promise<Package[]> {
  return loadPackages();
}

export async function getPayments(): Promise<Payment[]> {
  return loadPayments();
}

export async function getGallery(): Promise<Gallery> {
  return loadGallery();
}

/** Blog posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  return [...(await loadPosts())].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await loadPosts()).find((p) => p.slug === slug);
}

/** Collections whose items have a slug and can be fetched one by one. */
type SluggedCollections = {
  services: Service;
  team: TeamMember;
  posts: Post;
};

const itemResolvers: {
  [C in keyof SluggedCollections]: (slug: string) => Promise<SluggedCollections[C] | undefined>;
} = {
  services: getService,
  team: getTeamMember,
  posts: getPost,
};

/** Generic single-item lookup by slug. Returns undefined when not found. */
export async function getItem<C extends keyof SluggedCollections>(
  collection: C,
  slug: string,
): Promise<SluggedCollections[C] | undefined> {
  const resolve: (slug: string) => Promise<SluggedCollections[C] | undefined> = itemResolvers[collection];
  return resolve(slug);
}

/* -------------------------------------------------------------------------- */
/* Legal pages                                                                */
/* -------------------------------------------------------------------------- */

function fillLegalPage(page: LegalPage, vars: Record<string, string>): LegalPage {
  const fill = (s: string) => fillTemplate(s, vars, `content/legal.json (${page.key})`);
  return {
    ...page,
    title: fill(page.title),
    description: fill(page.description),
    intro: page.intro.map(fill),
    sections: page.sections.map((section) => ({
      heading: fill(section.heading),
      paragraphs: section.paragraphs.map(fill),
      list: section.list.map(fill),
    })),
  };
}

/** Legal pages enabled in site.json compliance.legalPages, with placeholders filled in. */
export async function getLegalPages(): Promise<LegalPage[]> {
  const [site, legal, vars] = await Promise.all([loadSite(), loadLegal(), getTemplateVars()]);
  const enabled = site.compliance.legalPages;
  return legal.pages
    .filter((page) => enabled[page.key as LegalKey])
    .map((page) => fillLegalPage(page, vars));
}

export async function getLegalPage(slug: string): Promise<LegalPage | undefined> {
  return (await getLegalPages()).find((p) => p.slug === slug);
}
