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
 * - JSON is loaded with dynamic import() inside the functions, so a client component
 *   that imports submitForm() does not bundle the content files.
 */
import { z } from "zod";

import {
  contactFormSchema,
  faqsSchema,
  gallerySchema,
  legalSchema,
  servicesSchema,
  siteSchema,
  statsSchema,
  teamSchema,
  testimonialsSchema,
  type ContactFormInput,
  type Faq,
  type FormKind,
  type GalleryItem,
  type LegalKey,
  type LegalPage,
  type Service,
  type Site,
  type Stat,
  type SubmitFormResult,
  type TeamMember,
  type Testimonial,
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
const loadGallery = once(async () =>
  parse("data/gallery.json", gallerySchema, (await import("@data/gallery.json")).default),
);
const loadStats = once(async () =>
  parse("data/stats.json", statsSchema, (await import("@data/stats.json")).default),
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

export async function getTeam(): Promise<TeamMember[]> {
  return loadTeam();
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return loadTestimonials();
}

export async function getFaqs(): Promise<Faq[]> {
  return loadFaqs();
}

export async function getGallery(): Promise<GalleryItem[]> {
  return loadGallery();
}

export async function getStats(): Promise<Stat[]> {
  return loadStats();
}

/** Collections whose items have a slug and can be fetched one by one. */
type SluggedCollections = {
  services: Service;
};

const itemResolvers: {
  [C in keyof SluggedCollections]: (slug: string) => Promise<SluggedCollections[C] | undefined>;
} = {
  services: getService,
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

/* -------------------------------------------------------------------------- */
/* Forms                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Submit a form. Today:
 * - if site.json forms.endpoint is set, POSTs JSON to it;
 * - otherwise it is a stub that validates and resolves successfully (nothing is sent).
 * A backend can replace this body later; the contact form UI does not change.
 */
export async function submitForm(kind: FormKind, input: ContactFormInput): Promise<SubmitFormResult> {
  const parsed = contactFormSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };

  const { company, ...values } = parsed.data;
  if (company) return { ok: true }; // honeypot filled: silently drop spam

  const site = await loadSite();
  const endpoint = site.forms.endpoint;

  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[submitForm stub] ${kind}`, values);
    }
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { ok: true };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form: kind, ...values }),
    });
    return res.ok ? { ok: true } : { ok: false, error: "network" };
  } catch {
    return { ok: false, error: "network" };
  }
}
