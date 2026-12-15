/**
 * pnpm validate
 *
 * Validates content/*.json and data/*.json against the zod schemas in src/lib/schema.ts,
 * then runs cross-file checks. Exits with code 1 on any error. Runs before every build.
 *
 * "Live mode" = demoBadge.enabled is false (a real client site). Live mode adds checks
 * that block shipping placeholder content (sample reviews, example.com, ...).
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { z } from "zod";

import { postPath, servicePath, STATIC_ROUTES, teamPath } from "../src/lib/routes";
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
  type ImageData,
} from "../src/lib/schema";
import { fillTemplate } from "../src/lib/template";

const root = process.cwd();
const errors: string[] = [];
const warnings: string[] = [];

function load<T extends z.ZodType>(file: string, schema: T): z.output<T> | undefined {
  const path = join(root, file);
  if (!existsSync(path)) {
    errors.push(`${file}: file is missing`);
    return undefined;
  }
  let json: unknown;
  try {
    json = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    errors.push(`${file}: invalid JSON: ${(error as Error).message}`);
    return undefined;
  }
  const result = schema.safeParse(json);
  if (!result.success) {
    errors.push(`${file}:\n${z.prettifyError(result.error)}`);
    return undefined;
  }
  return result.data;
}

const site = load("content/site.json", siteSchema);
const legal = load("content/legal.json", legalSchema);
const services = load("data/services.json", servicesSchema);
const team = load("data/team.json", teamSchema);
const testimonials = load("data/testimonials.json", testimonialsSchema);
const faqs = load("data/faqs.json", faqsSchema);
const stats = load("data/stats.json", statsSchema);
const certifications = load("data/certifications.json", certificationsSchema);
const clients = load("data/clients.json", clientsSchema);
const badges = load("data/trust-badges.json", trustBadgesSchema);
const process_ = load("data/process.json", processSchema);
const availability = load("data/availability.json", availabilitySchema);
const packages = load("data/packages.json", packagesSchema);
const payments = load("data/payments.json", paymentsSchema);
const gallery = load("data/gallery.json", gallerySchema);
const posts = load("data/posts.json", postsSchema);

function duplicates(values: string[]): string[] {
  return [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];
}

function checkImage(file: string, image: ImageData | undefined) {
  if (!image || !image.src.startsWith("/")) return;
  if (!existsSync(join(root, "public", image.src))) {
    errors.push(`${file}: image not found in /public: ${image.src}`);
  }
}

if (
  site &&
  legal &&
  services &&
  team &&
  testimonials &&
  faqs &&
  stats &&
  certifications &&
  clients &&
  badges &&
  process_ &&
  availability &&
  packages &&
  payments &&
  gallery &&
  posts
) {
  const live = !site.demoBadge.enabled;

  // Slugs and uniqueness
  for (const slug of duplicates(services.map((s) => s.slug))) {
    errors.push(`data/services.json: duplicate slug "${slug}"`);
  }
  for (const slug of duplicates(team.map((t) => t.slug))) {
    errors.push(`data/team.json: duplicate slug "${slug}"`);
  }
  for (const slug of duplicates(packages.map((p) => p.slug))) {
    errors.push(`data/packages.json: duplicate slug "${slug}"`);
  }
  for (const slug of duplicates(gallery.results.map((r) => r.slug))) {
    errors.push(`data/gallery.json results: duplicate slug "${slug}"`);
  }
  for (const id of duplicates(gallery.categories.map((c) => c.id))) {
    errors.push(`data/gallery.json categories: duplicate id "${id}"`);
  }
  for (const slug of duplicates(posts.map((p) => p.slug))) {
    errors.push(`data/posts.json: duplicate slug "${slug}"`);
  }
  for (const slug of duplicates(legal.pages.map((p) => p.slug))) {
    errors.push(`content/legal.json: duplicate slug "${slug}"`);
  }
  for (const q of duplicates(faqs.map((f) => f.question))) {
    errors.push(`data/faqs.json: duplicate question "${q}"`);
  }

  // Cross-references between data files
  const serviceSlugs = new Set(services.map((s) => s.slug));
  const staffSlugs = new Set(team.map((t) => t.slug));
  const galleryCategories = new Set(gallery.categories.map((c) => c.id));

  const refService = (file: string, value: string | undefined) => {
    if (value !== undefined && !serviceSlugs.has(value)) {
      errors.push(`${file}: unknown service slug "${value}"`);
    }
  };
  const refStaff = (file: string, value: string | undefined) => {
    if (value !== undefined && !staffSlugs.has(value)) {
      errors.push(`${file}: unknown team slug "${value}"`);
    }
  };

  team.forEach((m) => m.services?.forEach((s) => refService(`data/team.json (${m.slug})`, s)));
  testimonials.forEach((t) => {
    refService(`data/testimonials.json (${t.name})`, t.service);
    refStaff(`data/testimonials.json (${t.name})`, t.staff);
  });
  faqs.forEach((f) => f.services?.forEach((s) => refService(`data/faqs.json ("${f.question}")`, s)));
  packages.forEach((p) => refService(`data/packages.json (${p.slug})`, p.bookService));
  gallery.photos.forEach((p, i) => {
    if (!galleryCategories.has(p.category)) {
      errors.push(`data/gallery.json photos[${i}]: unknown category "${p.category}"`);
    }
  });
  gallery.results.forEach((r) => refService(`data/gallery.json results (${r.slug})`, r.service));
  posts.forEach((p) => refStaff(`data/posts.json (${p.slug})`, p.author));

  // Internal links must point at real pages
  const enabledLegal = legal.pages.filter((p) => site.compliance.legalPages[p.key]);
  const knownRoutes = new Set<string>([
    ...STATIC_ROUTES,
    ...services.map((s) => servicePath(s.slug)),
    ...team.map((t) => teamPath(t.slug)),
    ...posts.map((p) => postPath(p.slug)),
    ...enabledLegal.map((p) => `/legal/${p.slug}`),
  ]);
  const normalize = (href: string) => {
    const path = href.split(/[?#]/)[0] ?? "/";
    return path === "/" ? "/" : path.replace(/\/+$/, "");
  };
  const links = [
    ...site.nav.main.map((l) => ["nav.main", l.href] as const),
    ["nav.cta", site.nav.cta.href] as const,
    ...site.footer.columns.flatMap((c) => c.links.map((l) => [`footer.columns "${c.title}"`, l.href] as const)),
    ["pages.home.hero.primaryCta", site.pages.home.hero.primaryCta.href] as const,
    ...(site.pages.home.hero.secondaryCta
      ? [["pages.home.hero.secondaryCta", site.pages.home.hero.secondaryCta.href] as const]
      : []),
    ["blocks.cta.primary", site.blocks.cta.primary.href] as const,
    ...(site.blocks.cta.secondary ? [["blocks.cta.secondary", site.blocks.cta.secondary.href] as const] : []),
    ...(site.pages.reviews.writeReview ? [["pages.reviews.writeReview", site.pages.reviews.writeReview.href] as const] : []),
  ];
  for (const [where, href] of links) {
    if (href.startsWith("/") && !knownRoutes.has(normalize(href))) {
      errors.push(
        `content/site.json ${where}: "${href}" is not a page. Known pages: ${[...knownRoutes].join(", ")} (add new pages to src/lib/routes.ts)`,
      );
    }
  }

  // Legal placeholders must all resolve
  const a = site.contact.address;
  const vars: Record<string, string> = {
    url: site.url,
    year: "2000",
    name: site.business.name,
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    address: [a.street, a.locality, a.city].join(", "),
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "grievance.name": "x",
    "grievance.email": "x",
  };
  for (const page of legal.pages) {
    const texts = [
      page.title,
      page.description,
      ...page.intro,
      ...page.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...s.list]),
    ];
    for (const text of texts) {
      try {
        fillTemplate(text, vars, `content/legal.json (${page.key})`);
      } catch (error) {
        errors.push((error as Error).message);
      }
    }
  }

  // Images exist in /public
  checkImage("content/site.json business.logo", site.business.logo);
  checkImage("content/site.json pages.about.story.image", site.pages.about.story.image);
  services.forEach((s) => checkImage(`data/services.json (${s.slug})`, s.image));
  team.forEach((t) => checkImage(`data/team.json (${t.name})`, t.image));
  payments.forEach((p) => checkImage(`data/payments.json (${p.name})`, p.logo));
  clients.forEach((c) => checkImage(`data/clients.json (${c.name})`, c.logo));
  gallery.photos.forEach((p, i) => checkImage(`data/gallery.json photos[${i}]`, p.image));
  gallery.results.forEach((r) => {
    checkImage(`data/gallery.json results (${r.slug}).before`, r.before);
    checkImage(`data/gallery.json results (${r.slug}).after`, r.after);
  });
  posts.forEach((p) => checkImage(`data/posts.json (${p.slug})`, p.image));

  // Opening hours sanity (closing after midnight, e.g. 18:00-02:00, is allowed but flagged)
  site.contact.hours.forEach((h, i) => {
    if (h.opens === h.closes) {
      errors.push(`content/site.json contact.hours[${i}]: opens and closes are both ${h.opens}`);
    } else if (h.opens > h.closes) {
      warnings.push(`content/site.json contact.hours[${i}]: closes (${h.closes}) before opens (${h.opens}); treated as closing after midnight.`);
    }
  });

  // SEO length hints (warnings only)
  const seoPages = [
    ["seo", site.seo.defaultTitle, site.seo.description],
    ...Object.entries(site.pages).map(([key, p]) => [`pages.${key}.seo`, p.seo.title, p.seo.description]),
  ] as const;
  for (const [where, title, description] of seoPages) {
    if (title.length > 60) warnings.push(`content/site.json ${where}: title is ${title.length} chars (aim for <= 60)`);
    if (description.length > 160) {
      warnings.push(`content/site.json ${where}: description is ${description.length} chars (aim for <= 160)`);
    }
  }

  // Live-site guard rails
  const samples = [
    ...testimonials.filter((t) => t.sample).map((t) => `testimonial "${t.name}"`),
    ...team.filter((t) => t.sample).map((t) => `team member "${t.name}"`),
    ...stats.filter((s) => s.sample).map((s) => `stat "${s.label}"`),
    ...certifications.filter((c) => c.sample).map((c) => `certification "${c.title}"`),
    ...clients.filter((c) => c.sample).map((c) => `client "${c.name}"`),
    ...gallery.results.filter((r) => r.sample).map((r) => `result "${r.title}"`),
    ...posts.filter((p) => p.sample).map((p) => `post "${p.title}"`),
  ];
  const placeholders = [
    site.url.includes("example.com") && "url uses example.com",
    site.contact.email.endsWith("@example.com") && "contact.email uses example.com",
    site.contact.phone.includes("98765 43210") && "contact.phone is the sample number",
    JSON.stringify(site).includes("919876543210") && "a link still uses the sample number (tel:/WhatsApp)",
  ].filter(Boolean) as string[];

  if (live) {
    for (const s of samples) errors.push(`Live site (demoBadge.enabled=false) still has sample ${s}. Replace it or remove it.`);
    for (const p of placeholders) errors.push(`Live site (demoBadge.enabled=false): ${p}.`);
    if (site.seo.noindex) warnings.push("Live site has seo.noindex=true: search engines will not index it.");
  } else if (samples.length || placeholders.length) {
    warnings.push(
      `Demo mode: ${samples.length} sample item(s) and ${placeholders.length} placeholder value(s) present. They become errors when demoBadge.enabled is false.`,
    );
  }
}

for (const w of warnings) console.warn(`⚠ ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`✖ ${e}`);
  console.error(`\nContent validation failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`✔ Content is valid${warnings.length ? ` (${warnings.length} warning(s))` : ""}.`);
