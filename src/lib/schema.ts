/**
 * zod schemas for every content file (content/*.json, data/*.json) and for form input.
 *
 * - Objects are strict: an unknown or misspelled key is an error, not silently ignored.
 * - `pnpm validate` (scripts/validate-content.ts) runs these plus cross-file checks.
 * - src/lib/data.ts parses with these too, so `pnpm build` fails on invalid content.
 *
 * This file is imported by client components (contact form), so keep it free of
 * heavy imports: only zod and plain string lists.
 */
import { z } from "zod";

import { ICON_NAMES } from "@/components/primitives/icon-names";
import { BUSINESS_CATEGORIES } from "@/lib/seo/categories";

/* -------------------------------------------------------------------------- */
/* Building blocks                                                            */
/* -------------------------------------------------------------------------- */

export const text = z.string().trim().min(1, "Must not be empty");

/** Internal path ("/about"), in-page anchor ("#contact"), or absolute http(s)/mailto/tel URL. */
export const href = text.refine(
  (v) => /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/.test(v),
  "Must start with '/', '#', 'https://', 'http://', 'mailto:' or 'tel:'",
);

/** Image path in /public (starts with "/") or an absolute https URL. */
export const imageSrc = text.refine(
  (v) => /^(\/(?!\/)|https:\/\/)/.test(v),
  "Must be a /public path (starting with '/') or an https:// URL",
);

export const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens");

const time24 = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use 24h HH:MM, e.g. 09:30");

export const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;
export const daySchema = z.enum(DAYS);

export const iconName = z.enum(ICON_NAMES);

export const SOCIAL_PLATFORMS = [
  "facebook",
  "instagram",
  "youtube",
  "whatsapp",
  "x",
  "linkedin",
  "pinterest",
  "google",
  "threads",
  "telegram",
] as const;

export const linkSchema = z.strictObject({
  label: text,
  href,
});

export const imageSchema = z.strictObject({
  src: imageSrc,
  alt: z.string().trim(), // "" is allowed for purely decorative images
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  /** Optional tiny base64 placeholder. If omitted, a neutral shimmer is used. */
  blurDataURL: z.string().startsWith("data:image/").optional(),
});

export const sectionCopySchema = z.strictObject({
  eyebrow: text.optional(),
  title: text,
  subtitle: text.optional(),
});

export const pageSeoSchema = z.strictObject({
  title: text,
  description: text.max(300),
});

const pageHeaderSchema = z.strictObject({
  title: text,
  subtitle: text.optional(),
});

/* -------------------------------------------------------------------------- */
/* content/site.json                                                          */
/* -------------------------------------------------------------------------- */

const addressSchema = z.strictObject({
  street: text,
  locality: z.string().trim(), // area / neighbourhood, may be ""
  city: text,
  region: text, // state / province
  postalCode: text,
  country: text,
  countryCode: z.string().regex(/^[A-Z]{2}$/, "ISO 3166-1 alpha-2, e.g. IN"),
});

const hoursSchema = z.strictObject({
  days: z.array(daySchema).min(1),
  opens: time24,
  closes: time24,
});

const uiSchema = z.strictObject({
  skipToContent: text,
  home: text,
  openMenu: text,
  closeMenu: text,
  close: text,
  breadcrumb: text,
  menuTitle: text,
  toggleTheme: text,
  callNow: text,
  whatsapp: text,
  whatsappAria: text,
  email: text,
  getDirections: text,
  learnMore: text,
  viewAll: text,
  backToServices: text,
  sampleBadge: text,
  externalLinkSuffix: text,
  contactInfo: z.strictObject({
    phone: text,
    email: text,
    address: text,
    hours: text,
    closed: text,
  }),
  days: z.strictObject({
    Mo: text,
    Tu: text,
    We: text,
    Th: text,
    Fr: text,
    Sa: text,
    Su: text,
  }),
  map: z.strictObject({
    load: text,
    note: text,
    iframeTitle: text,
  }),
  video: z.strictObject({
    play: text,
  }),
  cookie: z.strictObject({
    message: text,
    accept: text,
    decline: text,
    policyLink: text,
  }),
  form: z.strictObject({
    labels: z.strictObject({
      name: text,
      phone: text,
      email: text,
      service: text,
      message: text,
      consent: text,
    }),
    placeholders: z.strictObject({
      name: z.string(),
      phone: z.string(),
      email: z.string(),
      message: z.string(),
    }),
    optional: text,
    selectService: text,
    submit: text,
    submitting: text,
    successTitle: text,
    successMessage: text,
    errorMessage: text,
    errors: z.strictObject({
      required: text,
      invalidEmail: text,
      invalidPhone: text,
      tooShort: text,
      tooLong: text,
      consent: text,
    }),
  }),
  footer: z.strictObject({
    contact: text,
    legal: text,
    followUs: text,
    gstin: text,
  }),
  legal: z.strictObject({
    lastUpdated: text,
  }),
  notFound: z.strictObject({
    code: text,
    title: text,
    message: text,
    cta: text,
  }),
});

const pagesSchema = z.strictObject({
  home: z.strictObject({
    seo: pageSeoSchema,
    hero: z.strictObject({
      eyebrow: text.optional(),
      title: text,
      subtitle: text,
      primaryCta: linkSchema,
      secondaryCta: linkSchema.optional(),
      highlights: z.array(text).max(4),
      image: imageSchema.optional(),
    }),
    services: sectionCopySchema,
    stats: sectionCopySchema,
    testimonials: sectionCopySchema,
    video: sectionCopySchema,
    faq: sectionCopySchema,
    cta: z.strictObject({
      title: text,
      subtitle: text.optional(),
      primary: linkSchema,
      secondary: linkSchema.optional(),
    }),
  }),
  about: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    story: z.strictObject({
      title: text,
      paragraphs: z.array(text).min(1),
      image: imageSchema.optional(),
    }),
    values: sectionCopySchema.extend({
      items: z
        .array(z.strictObject({ icon: iconName, title: text, description: text }))
        .max(6),
    }),
    team: sectionCopySchema,
    stats: sectionCopySchema,
  }),
  services: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    detail: z.strictObject({
      featuresTitle: text,
      ctaTitle: text,
      ctaSubtitle: text.optional(),
    }),
  }),
  gallery: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
  }),
  faq: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
  }),
  contact: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    form: sectionCopySchema,
    info: sectionCopySchema,
    map: sectionCopySchema,
  }),
});

export const siteSchema = z.strictObject({
  /** Canonical production origin, no trailing slash. Used for canonical URLs, sitemap, OG. */
  url: z
    .url({ protocol: /^https?$/ })
    .refine((v) => !v.endsWith("/"), "No trailing slash, e.g. https://example.com"),
  /** BCP 47 locale for <html lang> and Open Graph, e.g. en-IN. */
  locale: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/, "e.g. en or en-IN"),
  business: z.strictObject({
    name: text,
    legalName: text,
    tagline: text,
    description: text.max(500),
    category: z.enum(BUSINESS_CATEGORIES),
    /** Optional schema.org type override, e.g. "Dentist". Wins over the category mapping. */
    schemaType: text.optional(),
    foundedYear: z.number().int().min(1800).max(2100).optional(),
    /** schema.org priceRange, e.g. "₹₹" */
    priceRange: text.optional(),
    /** Optional logo. If omitted, the business name is shown as text. */
    logo: imageSchema.optional(),
  }),
  contact: z.strictObject({
    /** Display format, e.g. "+91 98765 43210". tel: link is derived from it. */
    phone: text.regex(/^\+?[\d\s\-()]{7,20}$/, "Digits, spaces, +, -, ( ) only"),
    /** Digits only with country code, no +, e.g. 919876543210. */
    whatsapp: z.string().regex(/^\d{8,15}$/, "Digits only incl. country code, no +"),
    /** Prefilled WhatsApp message. {name} is replaced with the business name. */
    whatsappMessage: text,
    email: z.email(),
    address: addressSchema,
    geo: z.strictObject({
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
    }),
    hours: z.array(hoursSchema),
    /** Optional free text under the hours, e.g. "Open on public holidays by appointment". */
    hoursNote: text.optional(),
  }),
  social: z.array(
    z.strictObject({
      platform: z.enum(SOCIAL_PLATFORMS),
      url: z.url({ protocol: /^https$/ }),
      label: text,
    }),
  ),
  youtube: z.strictObject({
    channelUrl: z.url({ protocol: /^https$/ }).optional(),
    /** 11-character YouTube video id shown on the home page. Omit to hide the video section. */
    featuredVideoId: z
      .string()
      .regex(/^[\w-]{11}$/, "11-character YouTube video id")
      .optional(),
    featuredVideoTitle: text.optional(),
  }),
  nav: z.strictObject({
    main: z.array(linkSchema).min(1).max(8),
    cta: linkSchema,
  }),
  footer: z.strictObject({
    about: text,
    columns: z.array(z.strictObject({ title: text, links: z.array(linkSchema).min(1) })).max(3),
    /** {year} and {name} are replaced at build time. */
    copyright: text,
  }),
  seo: z.strictObject({
    /** Must contain %s, e.g. "%s | Business Name". */
    titleTemplate: text.refine((v) => v.includes("%s"), "Must contain %s"),
    defaultTitle: text,
    description: text.max(300),
    keywords: z.array(text),
    twitterHandle: z
      .string()
      .regex(/^@\w{1,15}$/, "e.g. @business")
      .optional(),
    /** true = ask search engines not to index (demo / staging sites). */
    noindex: z.boolean(),
  }),
  compliance: z.strictObject({
    cookieNotice: z.boolean(),
    legalPages: z.strictObject({
      privacy: z.boolean(),
      terms: z.boolean(),
      refund: z.boolean(),
      shipping: z.boolean(),
    }),
    legalLastUpdated: z.iso.date(),
    /** City/state whose courts have jurisdiction, used in the terms page. */
    jurisdiction: text,
    gstin: text.optional(),
    grievanceOfficer: z
      .strictObject({
        name: text,
        email: z.email(),
      })
      .optional(),
  }),
  features: z.strictObject({
    /** Lite mode: disables smooth scroll and reveal animations (for low-end/fast sites). */
    lite: z.boolean(),
    smoothScroll: z.boolean(),
    whatsappButton: z.boolean(),
    mobileCallBar: z.boolean(),
    themeToggle: z.boolean(),
  }),
  theme: z.strictObject({
    defaultMode: z.enum(["light", "dark", "system"]),
  }),
  demoBadge: z.strictObject({
    enabled: z.boolean(),
    label: text,
    href: z.url({ protocol: /^https$/ }),
  }),
  forms: z.strictObject({
    /**
     * Optional HTTPS endpoint that receives contact form JSON via POST
     * (e.g. a form service). Empty = stub mode: nothing is sent.
     */
    endpoint: z.union([z.literal(""), z.url({ protocol: /^https$/ })]),
  }),
  pages: pagesSchema,
  ui: uiSchema,
});

export type Site = z.infer<typeof siteSchema>;
export type UiStrings = Site["ui"];
export type Link = z.infer<typeof linkSchema>;
export type ImageData = z.infer<typeof imageSchema>;
export type SectionCopy = z.infer<typeof sectionCopySchema>;
export type Day = z.infer<typeof daySchema>;
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

/* -------------------------------------------------------------------------- */
/* data/*.json                                                                */
/* -------------------------------------------------------------------------- */

/** `sample: true` marks placeholder content that must be replaced before a site goes live. */
const sample = z.boolean();

export const serviceSchema = z.strictObject({
  slug,
  title: text,
  summary: text.max(200),
  description: z.array(text).min(1),
  icon: iconName,
  image: imageSchema.optional(),
  features: z.array(text),
  /** Display string, e.g. "From ₹999". Omit to hide. */
  price: text.optional(),
  featured: z.boolean(),
  seo: pageSeoSchema.optional(),
});

export const teamMemberSchema = z.strictObject({
  name: text,
  role: text,
  bio: text.optional(),
  image: imageSchema.optional(),
  sample,
});

export const testimonialSchema = z.strictObject({
  name: text,
  location: text.optional(),
  quote: text,
  rating: z.number().int().min(1).max(5),
  sample,
});

export const faqSchema = z.strictObject({
  question: text,
  answer: text,
});

export const galleryItemSchema = imageSchema.extend({
  caption: text.optional(),
});

export const statSchema = z.strictObject({
  value: text,
  label: text,
  sample,
});

export const servicesSchema = z.array(serviceSchema);
export const teamSchema = z.array(teamMemberSchema);
export const testimonialsSchema = z.array(testimonialSchema);
export const faqsSchema = z.array(faqSchema);
export const gallerySchema = z.array(galleryItemSchema);
export const statsSchema = z.array(statSchema);

export type Service = z.infer<typeof serviceSchema>;
export type TeamMember = z.infer<typeof teamMemberSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type GalleryItem = z.infer<typeof galleryItemSchema>;
export type Stat = z.infer<typeof statSchema>;

/* -------------------------------------------------------------------------- */
/* content/legal.json                                                         */
/* -------------------------------------------------------------------------- */

export const LEGAL_KEYS = ["privacy", "terms", "refund", "shipping"] as const;
export type LegalKey = (typeof LEGAL_KEYS)[number];

export const legalSchema = z.strictObject({
  pages: z
    .array(
      z.strictObject({
        key: z.enum(LEGAL_KEYS),
        slug,
        title: text,
        description: text.max(300),
        intro: z.array(text),
        sections: z
          .array(
            z.strictObject({
              heading: text,
              paragraphs: z.array(text).default([]),
              list: z.array(text).default([]),
            }),
          )
          .min(1),
      }),
    )
    .refine(
      (pages) => LEGAL_KEYS.every((k) => pages.filter((p) => p.key === k).length === 1),
      `Exactly one page per key: ${LEGAL_KEYS.join(", ")}`,
    ),
});

export type Legal = z.infer<typeof legalSchema>;
export type LegalPage = Legal["pages"][number];

/* -------------------------------------------------------------------------- */
/* Forms                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Error messages are codes (keys of ui.form.errors in site.json), not text,
 * so the same schema works on client and server and copy stays in JSON.
 */
export type FormErrorCode = keyof UiStrings["form"]["errors"];
const err = (code: FormErrorCode) => ({ error: code });

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, err("required")).min(2, err("tooShort")).max(80, err("tooLong")),
  phone: z
    .string()
    .trim()
    .min(1, err("required"))
    .regex(/^\+?[\d\s\-()]{7,20}$/, err("invalidPhone")),
  email: z.union([z.literal(""), z.email(err("invalidEmail")).max(120, err("tooLong"))]),
  service: z.string().max(120, err("tooLong")),
  message: z.string().trim().min(1, err("required")).min(10, err("tooShort")).max(2000, err("tooLong")),
  consent: z.boolean().refine((v) => v, err("consent")),
  /** Honeypot: real users never fill this hidden field. */
  company: z.string().max(0).optional(),
});

export type ContactFormInput = z.input<typeof contactFormSchema>;
export type ContactFormValues = z.output<typeof contactFormSchema>;

export type FormKind = "contact";
export type SubmitFormResult = { ok: true } | { ok: false; error: "invalid" | "network" };
