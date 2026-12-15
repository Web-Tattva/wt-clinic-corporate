/**
 * zod schemas for every content file (content/*.json, data/*.json) and for form input.
 *
 * - Objects are strict: an unknown or misspelled key is an error, not silently ignored.
 * - `pnpm validate` (scripts/validate-content.ts) runs these plus cross-file checks.
 * - src/lib/data.ts parses with these too, so `pnpm build` fails on invalid content.
 *
 * This file is imported by client components (contact and booking forms), so keep it
 * free of heavy imports: only zod and plain string lists.
 */
import { z } from "zod";

import { ICON_NAMES } from "@/components/primitives/icon-names";
import { BUSINESS_CATEGORIES } from "@/lib/seo/categories";
import { COLOR_PRESET_NAMES } from "@/theme/presets";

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

export const time24 = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use 24h HH:MM, e.g. 09:30");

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

/** Opening hours / work schedule row: the same hours on several weekdays. */
export const hoursSchema = z.strictObject({
  days: z.array(daySchema).min(1),
  opens: time24,
  closes: time24,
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
  /** Short weekday names for date pickers and schedules. */
  daysShort: z.strictObject({
    Mo: text,
    Tu: text,
    We: text,
    Th: text,
    Fr: text,
    Sa: text,
    Su: text,
  }),
  /** "Open now" widget. {time} = formatted time, {day} = weekday name. */
  openNow: z.strictObject({
    open: text,
    closed: text,
    /** e.g. "Closes at {time}" */
    closesAt: text,
    /** e.g. "Opens at {time}" (later today) */
    opensToday: text,
    /** e.g. "Opens {day} at {time}" */
    opensOn: text,
    /** Shown before the browser has worked out the status (and without JS). */
    checking: text,
    today: text,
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
      invalidAge: text,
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
  /** Service cards and detail pages. {mins} = duration in minutes. */
  services: z.strictObject({
    duration: text,
    fee: text,
    book: text,
    /** e.g. "{mins} min" */
    minutes: text,
  }),
  /** Staff cards and profile pages. {years} = years of experience. */
  team: z.strictObject({
    /** {years} */
    experience: text,
    experienceLabel: text,
    languages: text,
    qualifications: text,
    specialities: text,
    availability: text,
    services: text,
    book: text,
    viewProfile: text,
    backToTeam: text,
    finder: z.strictObject({
      searchPlaceholder: text,
      allDepartments: text,
      departmentLabel: text,
      noResults: text,
      clearFilters: text,
    }),
  }),
  packages: z.strictObject({
    includes: text,
    book: text,
    /** {amount} = saving vs MRP. */
    save: text,
    mrp: text,
  }),
  fees: z.strictObject({
    service: text,
    duration: text,
    fee: text,
  }),
  payments: z.strictObject({
    payment: text,
    insurance: text,
  }),
  gallery: z.strictObject({
    all: text,
    /** aria-label of the category filter group. */
    filterLabel: text,
    enlarge: text,
  }),
  /** Before/after results with the medical-compliance toggle. */
  results: z.strictObject({
    show: text,
    hide: text,
    hiddenTitle: text,
    hiddenMessage: text,
    disclaimer: text,
  }),
  slider: z.strictObject({
    /** aria-label of the range input. */
    label: text,
    before: text,
    after: text,
  }),
  reviews: z.strictObject({
    average: text,
    /** {count} */
    basedOn: text,
    /** {count} */
    starRow: text,
    service: text,
  }),
  blog: z.strictObject({
    readMore: text,
    /** {mins} */
    readTime: text,
    by: text,
    published: text,
    backToBlog: text,
    disclaimer: text,
  }),
  booking: z.strictObject({
    steps: z.array(text).length(5),
    /** {current} {total} */
    stepOf: text,
    next: text,
    back: text,
    submit: text,
    submitting: text,
    edit: text,
    serviceLegend: text,
    staffLegend: text,
    anyStaff: text,
    anyStaffHint: text,
    dateLegend: text,
    timeLegend: text,
    today: text,
    tomorrow: text,
    closedDay: text,
    /** Date with no free slots left. */
    fullDay: text,
    noSlots: text,
    /** {count} */
    slotsFree: text,
    periods: z.strictObject({
      morning: text,
      afternoon: text,
      evening: text,
    }),
    /** aria-label of a booked (unavailable) slot. {time} */
    slotTaken: text,
    labels: z.strictObject({
      age: text,
      patientType: text,
      reason: text,
    }),
    placeholders: z.strictObject({
      age: z.string(),
      reason: z.string(),
    }),
    patientTypes: z.strictObject({
      new: text,
      returning: text,
    }),
    summaryTitle: text,
    summary: z.strictObject({
      service: text,
      staff: text,
      date: text,
      time: text,
      duration: text,
      fee: text,
    }),
    reviewTitle: text,
    successTitle: text,
    /** {name} {reference} {date} {time} {staff} */
    successMessage: text,
    referenceLabel: text,
    startOver: text,
    /** Hero card link to the full slot picker. */
    seeAllTimes: text,
    /** "Next available" card in the hero. {staff} */
    nextSlot: z.strictObject({
      title: text,
      with: text,
      none: text,
      book: text,
      checking: text,
    }),
  }),
});

/* Section keys. Each page lists the sections it renders, in order, in site.json
 * (pages.<page>.sections). Shared sections can appear on any page; page sections only
 * on their own page. See src/components/sections/registry.tsx. */
export const SHARED_SECTION_KEYS = [
  "certifications",
  "trustBadges",
  "services",
  "process",
  "stats",
  "team",
  "clients",
  "packages",
  "payments",
  "gallery",
  "results",
  "reviews",
  "hours",
  "blog",
  "faq",
  "cta",
] as const;
export type SharedSectionKey = (typeof SHARED_SECTION_KEYS)[number];

export const PAGE_SECTION_KEYS = {
  home: ["hero"],
  about: ["story", "values"],
  services: [],
  serviceDetail: ["detail"],
  team: [],
  teamProfile: ["profile"],
  book: ["booking"],
  pricing: ["feeTable"],
  gallery: ["galleryGrid"],
  reviews: ["reviewSummary", "reviewList"],
  faq: ["faqList"],
  blog: ["postList"],
  post: ["postBody", "relatedPosts"],
  contact: ["contactMain", "map"],
} as const satisfies Record<string, readonly string[]>;
export type PageSectionsKey = keyof typeof PAGE_SECTION_KEYS;
export type SectionKeyFor<P extends PageSectionsKey> =
  | SharedSectionKey
  | (typeof PAGE_SECTION_KEYS)[P][number];

/** Ordered, unique list of section keys allowed on page P. */
function sectionsFor<P extends PageSectionsKey>(page: P) {
  const allowed = [...SHARED_SECTION_KEYS, ...PAGE_SECTION_KEYS[page]] as unknown as [
    SectionKeyFor<P>,
    ...SectionKeyFor<P>[],
  ];
  return z
    .array(z.enum(allowed))
    .min(1)
    .refine((keys) => new Set(keys).size === keys.length, "Each section may appear only once per page");
}

/** A simple page: SEO, header and section order. */
const simplePage = <P extends PageSectionsKey>(page: P) =>
  z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor(page),
  });

const pagesSchema = z.strictObject({
  home: z.strictObject({
    seo: pageSeoSchema,
    sections: sectionsFor("home"),
    hero: z.strictObject({
      eyebrow: text.optional(),
      title: text,
      subtitle: text,
      primaryCta: linkSchema,
      secondaryCta: linkSchema.optional(),
      phoneLabel: text.optional(),
      highlights: z.array(text).max(4),
      /** Booking card beside the headline: open-now status + next free slot. */
      showBookingCard: z.boolean(),
      /** Framed photo on the right when showBookingCard is false (or beside it). */
      image: imageSchema.optional(),
      /** Small credential badge overlaid on the hero photo. */
      badge: z.strictObject({ title: text, detail: text.optional() }).optional(),
    }),
  }),
  about: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("about"),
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
  }),
  services: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("services"),
    detail: z.strictObject({
      sections: sectionsFor("serviceDetail"),
      featuresTitle: text,
      priceTitle: text,
      priceNote: text,
      ctaTitle: text,
      ctaSubtitle: text.optional(),
      staffTitle: text,
    }),
  }),
  team: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("team"),
    profile: z.strictObject({
      sections: sectionsFor("teamProfile"),
      aboutTitle: text,
      scheduleTitle: text,
      ctaTitle: text,
      ctaSubtitle: text.optional(),
    }),
  }),
  book: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("book"),
    /** Short note beside the summary, e.g. how to cancel. */
    note: text,
  }),
  pricing: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("pricing"),
    feeTable: sectionCopySchema.extend({ note: text.optional() }),
  }),
  gallery: simplePage("gallery"),
  reviews: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("reviews"),
    /** Optional "Review us on Google" link. */
    writeReview: linkSchema.optional(),
  }),
  faq: simplePage("faq"),
  blog: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("blog"),
    post: z.strictObject({
      sections: sectionsFor("post"),
      relatedTitle: text,
    }),
  }),
  contact: z.strictObject({
    seo: pageSeoSchema,
    header: pageHeaderSchema,
    sections: sectionsFor("contact"),
    form: sectionCopySchema,
    info: sectionCopySchema,
    map: sectionCopySchema,
  }),
});

/** Copy for shared sections, used on every page that lists them. */
const blocksSchema = z.strictObject({
  certifications: sectionCopySchema,
  trustBadges: sectionCopySchema,
  services: sectionCopySchema,
  process: sectionCopySchema,
  stats: sectionCopySchema,
  team: sectionCopySchema,
  clients: sectionCopySchema,
  packages: sectionCopySchema,
  payments: sectionCopySchema,
  gallery: sectionCopySchema,
  results: sectionCopySchema,
  reviews: sectionCopySchema,
  hours: sectionCopySchema,
  blog: sectionCopySchema,
  faq: sectionCopySchema,
  cta: z.strictObject({
    title: text,
    subtitle: text.optional(),
    primary: linkSchema,
    secondary: linkSchema.optional(),
  }),
});

export const siteSchema = z.strictObject({
  /** Canonical production origin, no trailing slash. Used for canonical URLs, sitemap, OG. */
  url: z
    .url({ protocol: /^https?$/ })
    .refine((v) => !v.endsWith("/"), "No trailing slash, e.g. https://example.com"),
  /** BCP 47 locale for <html lang>, Open Graph and number/date formatting, e.g. en-IN. */
  locale: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/, "e.g. en or en-IN"),
  /** ISO 4217 currency for fees and packages, e.g. INR. */
  currency: z.string().regex(/^[A-Z]{3}$/),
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
    /** IANA time zone of the business, e.g. Asia/Kolkata. Drives "Open now" and booking slots. */
    timeZone: text,
    hours: z.array(hoursSchema),
    /** Optional free text under the hours, e.g. "Closed on national holidays". */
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
    /** 11-character YouTube video id. */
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
    /**
     * Before/after result photos (medical advertising rules):
     * "hidden" = never rendered, "toggle" = hidden behind a notice until the visitor
     * chooses to see them, "shown" = always visible (salons, garages, detailing).
     */
    resultsPhotos: z.enum(["hidden", "toggle", "shown"]),
    /** Short notice in the footer, booking page and blog posts, e.g. "In an emergency call 108". Omit for non-medical niches. */
    medicalNotice: text.optional(),
  }),
  features: z.strictObject({
    /** Lite mode: disables smooth scroll and reveal animations (for low-end/fast sites). */
    lite: z.boolean(),
    smoothScroll: z.boolean(),
    emergencyBar: z.boolean(),
    whatsappButton: z.boolean(),
    /** Sticky bottom bar on phones with Book, Call and WhatsApp. */
    stickyBook: z.boolean(),
    themeToggle: z.boolean(),
  }),
  /** Copy for the 24x7 emergency strip above the header (features.emergencyBar). */
  emergency: z.strictObject({
    label: text,
    message: text,
    callLabel: text,
  }),
  theme: z.strictObject({
    defaultMode: z.enum(["light", "dark", "system"]),
    /** Colour preset from src/theme/tokens.ts COLOR_PRESETS (teal | rose | blue). Font pairing: src/theme/fonts.ts. */
    colorPreset: z.enum(COLOR_PRESET_NAMES),
  }),
  demoBadge: z.strictObject({
    enabled: z.boolean(),
    label: text,
    href: z.url({ protocol: /^https$/ }),
  }),
  forms: z.strictObject({
    /**
     * Optional HTTPS endpoint that receives contact and booking JSON via POST
     * (e.g. a form service). Empty = mock mode: nothing is sent.
     */
    endpoint: z.union([z.literal(""), z.url({ protocol: /^https$/ })]),
  }),
  blocks: blocksSchema,
  pages: pagesSchema,
  ui: uiSchema,
});

export type Site = z.infer<typeof siteSchema>;
export type Blocks = Site["blocks"];
export type UiStrings = Site["ui"];
export type Link = z.infer<typeof linkSchema>;
export type ImageData = z.infer<typeof imageSchema>;
export type SectionCopy = z.infer<typeof sectionCopySchema>;
export type Day = z.infer<typeof daySchema>;
export type Hours = z.infer<typeof hoursSchema>;
export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

/* -------------------------------------------------------------------------- */
/* data/*.json                                                                */
/* -------------------------------------------------------------------------- */

/** `sample: true` marks placeholder content that must be replaced before a site goes live. */
const sample = z.boolean();

export const serviceSchema = z
  .strictObject({
    slug,
    title: text,
    summary: text.max(200),
    description: z.array(text).min(1),
    icon: iconName,
    image: imageSchema.optional(),
    features: z.array(text),
    /** Display string, e.g. "₹600 per visit". Omit to hide. */
    price: text.optional(),
    /** Fee as a number, shown in the booking summary and fee table. */
    fee: z.number().nonnegative().optional(),
    /** Appointment length; required when bookable. */
    durationMins: z.number().int().min(5).max(480).optional(),
    /** Can be booked online (shows in the booking flow). */
    bookable: z.boolean(),
    featured: z.boolean(),
    seo: pageSeoSchema.optional(),
  })
  .refine((s) => !s.bookable || s.durationMins !== undefined, "A bookable service needs durationMins");

export const teamMemberSchema = z.strictObject({
  slug,
  name: text,
  role: text,
  /** e.g. "MBBS, MD (General Medicine)" or "Senior stylist, 10 yrs". */
  qualifications: text.optional(),
  experienceYears: z.number().int().min(0).max(70).optional(),
  specialities: z.array(text),
  languages: z.array(text),
  bio: text.optional(),
  /** Longer profile text for /team/<slug>. */
  about: z.array(text),
  image: imageSchema.optional(),
  /** Service slugs this person can be booked for. Empty = shown on the team page only. */
  services: z.array(slug),
  /** Weekly working hours for booking. Must fit inside the business hours. */
  schedule: z.array(hoursSchema),
  sample,
});

export const testimonialSchema = z.strictObject({
  name: text,
  location: text.optional(),
  quote: text,
  rating: z.number().int().min(1).max(5),
  /** Optional links to data/services.json and data/team.json slugs (filters per page). */
  service: slug.optional(),
  staff: slug.optional(),
  /** Display date, e.g. "Oct 2026". */
  date: text.optional(),
  sample,
});

export const faqSchema = z.strictObject({
  question: text,
  answer: text,
  /** Service slugs this question also appears on (service detail pages). */
  services: z.array(slug).optional(),
});

export const trustBadgeSchema = z.strictObject({
  icon: iconName,
  title: text,
  detail: text.optional(),
});

export const processStepSchema = z.strictObject({
  icon: iconName,
  title: text,
  description: text,
});

export const statSchema = z.strictObject({
  /** Numeric target for CountUp (e.g. 250 or 4.9). */
  value: z.number().nonnegative(),
  prefix: text.optional(),
  suffix: text.optional(),
  decimals: z.number().int().min(0).max(2).optional(),
  icon: iconName.optional(),
  label: text,
  detail: text.optional(),
  sample,
});

export const certificationSchema = z.strictObject({
  icon: iconName,
  title: text,
  issuer: text,
  detail: text.optional(),
  sample,
});

export const clientSchema = z.strictObject({
  name: text,
  sector: text.optional(),
  icon: iconName,
  logo: imageSchema.optional(),
  sample,
});

/** Mock availability rules for the slot picker (data/availability.json). */
export const availabilitySchema = z.strictObject({
  /** Length of one slot in minutes. Services longer than a slot take several in a row. */
  slotMinutes: z.number().int().min(5).max(120),
  /** How many days ahead can be booked (including today). */
  bookingWindowDays: z.number().int().min(1).max(60),
  /** No slot starts sooner than this many minutes from now. */
  minNoticeMinutes: z.number().int().min(0).max(1440),
  /** Share of slots shown as already booked (0..0.9). Deterministic per date+time+staff, so it looks real. */
  busyRate: z.number().min(0).max(0.9),
  /** Holidays: no slots on these dates (YYYY-MM-DD). */
  closedDates: z.array(z.iso.date()),
  /** Times that start the afternoon and evening groups in the slot picker. */
  periods: z.strictObject({
    afternoon: time24,
    evening: time24,
  }),
});

export const packageSchema = z.strictObject({
  slug,
  name: text,
  summary: text.max(200),
  price: z.number().nonnegative(),
  /** Optional "MRP" / list price, shown struck through with the saving. */
  mrp: z.number().nonnegative().optional(),
  /** e.g. "per person", "per month". */
  priceNote: text.optional(),
  includes: z.array(text).min(1),
  /** Visually emphasised card (one per list). */
  highlight: z.boolean(),
  /** Small label on the card, e.g. "Most booked". */
  badge: text.optional(),
  /** Service slug the "Book" button preselects in the booking flow. */
  bookService: slug.optional(),
});

export const paymentSchema = z.strictObject({
  name: text,
  group: z.enum(["payment", "insurance"]),
  icon: iconName.optional(),
  /** Optional logo image (use only logos you have the right to show). Text tile otherwise. */
  logo: imageSchema.optional(),
  detail: text.optional(),
});

export const galleryPhotoSchema = z.strictObject({
  image: imageSchema,
  caption: text.optional(),
  /** id from gallery.json categories. */
  category: slug,
  featured: z.boolean(),
});

export const resultSchema = z.strictObject({
  slug,
  title: text,
  summary: text.max(240),
  service: slug.optional(),
  /** e.g. "8 weeks". */
  duration: text.optional(),
  before: imageSchema,
  after: imageSchema,
  featured: z.boolean(),
  sample,
});

export const gallerySchema = z.strictObject({
  categories: z.array(z.strictObject({ id: slug, label: text })).min(1),
  photos: z.array(galleryPhotoSchema),
  /** Before/after pairs. Shown according to site.json compliance.resultsPhotos. */
  results: z.array(resultSchema),
});

const postBlockSchema = z.discriminatedUnion("type", [
  z.strictObject({ type: z.literal("p"), text }),
  z.strictObject({ type: z.literal("h2"), text }),
  z.strictObject({ type: z.literal("ul"), items: z.array(text).min(1) }),
  /** Highlighted tip / key takeaway box. */
  z.strictObject({ type: z.literal("tip"), text }),
]);

export const postSchema = z.strictObject({
  slug,
  title: text,
  excerpt: text.max(240),
  /** Publish date, YYYY-MM-DD. */
  date: z.iso.date(),
  /** Team member slug (data/team.json). */
  author: slug.optional(),
  category: text,
  readMinutes: z.number().int().min(1).max(60),
  image: imageSchema.optional(),
  body: z.array(postBlockSchema).min(1),
  seo: pageSeoSchema.optional(),
  sample,
});

export const servicesSchema = z.array(serviceSchema);
export const teamSchema = z.array(teamMemberSchema);
export const testimonialsSchema = z.array(testimonialSchema);
export const faqsSchema = z.array(faqSchema);
export const statsSchema = z.array(statSchema);
export const certificationsSchema = z.array(certificationSchema);
export const clientsSchema = z.array(clientSchema);
export const trustBadgesSchema = z.array(trustBadgeSchema);
export const processSchema = z.array(processStepSchema);
export const packagesSchema = z.array(packageSchema);
export const paymentsSchema = z.array(paymentSchema);
export const postsSchema = z.array(postSchema);

export type Service = z.infer<typeof serviceSchema>;
export type TeamMember = z.infer<typeof teamMemberSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type Stat = z.infer<typeof statSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type Client = z.infer<typeof clientSchema>;
export type TrustBadge = z.infer<typeof trustBadgeSchema>;
export type ProcessStep = z.infer<typeof processStepSchema>;
export type Availability = z.infer<typeof availabilitySchema>;
export type Package = z.infer<typeof packageSchema>;
export type Payment = z.infer<typeof paymentSchema>;
export type Gallery = z.infer<typeof gallerySchema>;
export type GalleryPhoto = z.infer<typeof galleryPhotoSchema>;
export type Result = z.infer<typeof resultSchema>;
export type Post = z.infer<typeof postSchema>;
export type PostBlock = z.infer<typeof postBlockSchema>;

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

/** "any" = first free staff member. */
export const ANY_STAFF = "any";

export const bookingFormSchema = z.object({
  service: z.string().min(1, err("required")),
  staff: z.string().min(1, err("required")),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, err("required")),
  time: z.string().regex(/^\d{2}:\d{2}$/, err("required")),
  name: contactFormSchema.shape.name,
  phone: contactFormSchema.shape.phone,
  email: contactFormSchema.shape.email,
  /** Optional; digits only, 0-120. */
  age: z.union([z.literal(""), z.string().regex(/^\d{1,3}$/, err("invalidAge")).refine((v) => Number(v) <= 120, err("invalidAge"))]),
  patientType: z.enum(["new", "returning"], err("required")),
  reason: z.string().trim().max(1000, err("tooLong")),
  consent: contactFormSchema.shape.consent,
  company: z.string().max(0).optional(),
});

export type BookingFormInput = z.input<typeof bookingFormSchema>;
export type BookingFormValues = z.output<typeof bookingFormSchema>;

export type FormKind = "contact" | "booking";
export type SubmitFormResult =
  | { ok: true; reference: string }
  | { ok: false; error: "invalid" | "network" };
