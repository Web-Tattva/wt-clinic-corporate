# wt-base: Web Tattva base template

The starter every Web Tattva foundation (niche) template is created from, and through those, every client site.
Frontend only for now. A backend will replace the data layer later.

Also read `AGENTS.md`: this project uses Next.js 16, which differs from older Next.js. Check `node_modules/next/dist/docs/` before using an API you are unsure of.

## Stack

Next.js 16 (App Router, static export by default) · React 19 · TypeScript strict · Tailwind CSS 4 · shadcn/ui (Radix) · next/font · zod 4 · react-hook-form · motion (LazyMotion) · Lenis (optional) · pnpm.

## Rules (do not break these)

1. **No business text inside components.** Every word a visitor can read comes from JSON:
   - `content/site.json`: business info, contact, nav, footer, SEO, compliance flags, feature flags, page copy (`pages`), and UI microcopy (`ui`: button labels, form labels, error messages, aria-labels, 404 text).
   - `content/legal.json`: legal page templates with `{{placeholders}}`.
   - `data/*.json`: lists (services, team, testimonials, faqs, gallery, stats).
   - If you need a new string, add it to the JSON **and** to the zod schema in `src/lib/schema.ts`, then pass it in as a prop.
2. **All data access goes through `src/lib/data.ts`.** Pages and components never import JSON files and never `fetch` content. They call `getSite()`, `getServices()`, `getItem()`, and so on. `data.ts` is server-only. Form submission is `submitForm()` in the client-safe `src/lib/forms.ts`; the page passes `site.forms.endpoint` to the form as a prop. Keep these functions async and keep their return types stable: the backend will swap their bodies, not their signatures.
3. **Every content file has a strict zod schema** in `src/lib/schema.ts`. Unknown keys are errors. When you add a field, update the schema, the JSON, and (if needed) `scripts/validate-content.ts`. `pnpm validate` must pass.
4. **Keep the template generic.** No niche-specific wording, layouts, colours or features in wt-base. Niche ideas belong in a foundation template created from wt-base.
5. **Visual values live in `src/theme/tokens.ts`** (colours, radius, shadow, spacing, motion) and `src/theme/fonts.ts`. Do not hard-code brand colours in components. Use the Tailwind utilities mapped in `src/app/globals.css` (`bg-primary`, `text-muted-foreground`, `bg-surface`, `py-section`, `max-w-site`, `font-heading`...).
6. **Static-export safe.** No cookies/headers/request-time APIs, no server actions, no API routes, no `next.config` redirects/rewrites/headers. Every dynamic route has `generateStaticParams` and `dynamicParams = false`. Metadata routes use `export const dynamic = "force-static"`.
7. **Performance budget: Lighthouse mobile 90+ on every page.** Do not add `<Reveal>` or any animation to above-the-fold content (it delays LCP). Never use `backdrop-blur`/`backdrop-filter` on fixed or sticky elements: measured on this template it added about 1.5 s of Total Blocking Time and cost 20+ Lighthouse points. Use a near-opaque background instead. Content images must be WebP/AVIF (run `pnpm images`), never large SVG illustrations: rasterising the old SVG hero placeholder alone cost about 1 s of main-thread time. Third-party embeds (maps, video, chat widgets) load on click, like `MapEmbed` and `YouTubeLite`. Client components import only what they need: never import `src/lib/site-utils.ts`, `schema.ts` values or `data.ts` from a client component unless that page really needs zod (only the contact form does). Use `src/lib/paths.ts` for client-safe helpers.
8. **Accessibility.** One `<h1>` per page (Hero or PageHeader). Icons are decorative unless given a `label`. Interactive elements are at least 40px tall. External links open in a new tab and include `ui.externalLinkSuffix` for screen readers.
9. **Honest content.** Placeholder testimonials, team members and stats carry `"sample": true` and show a visible "Sample" badge. Sample reviews are never emitted as structured data. `pnpm validate` blocks a live site (`demoBadge.enabled: false`) that still has sample items, example.com addresses or the sample phone number.

## Map of the code

```
content/site.json          business + page copy + UI strings + flags (single source of text)
content/legal.json         privacy / terms / refund / shipping templates ({{placeholders}})
data/*.json                services, team, testimonials, faqs, gallery, stats
public/images/             images (ship pre-optimised WebP/AVIF/SVG: no optimiser in static export)
scripts/validate-content.ts  `pnpm validate`: schemas + cross-file checks
scripts/postbuild.ts       flattens prefetch files in out/ (works around a Next.js export bug on Windows)
scripts/optimize-images.ts `pnpm images`: JPG/PNG -> WebP
src/lib/schema.ts          zod schemas + types for all content and forms
src/lib/data.ts            data access layer, server-only (the only thing a backend replaces, with forms.ts)
src/lib/forms.ts           client-safe submitForm(kind, input, endpoint)
src/lib/site-utils.ts      server helpers: tel/WhatsApp/maps links, hours, absolute URLs
src/lib/paths.ts           client-safe helpers (no imports)
src/lib/routes.ts          static routes list (sitemap + link validation)
src/lib/seo/               metadata builder, JSON-LD builders, category -> schema.org type
src/theme/                 tokens.ts (design tokens -> CSS variables), fonts.ts (next/font)
src/components/ui/         shadcn/ui source (edit sparingly; keep shadcn conventions)
src/components/primitives/ Container, Section, Grid, Heading, Button, Card, Badge, Icon, Image, Modal, Drawer, Tabs, Accordion, SmartLink
src/components/forms/      react-hook-form + zod fields (TextField, TextareaField, SelectField, CheckboxField)
src/components/layout/     Header, MobileMenu, NavLinks, Footer, SiteLogo
src/components/features/   WhatsAppButton, MobileCallBar, ContactForm, MapEmbed, YouTubeLite, CookieNotice, DemoBadge, JsonLd
src/components/sections/   Hero, PageHeader, ServicesGrid, StatsBand, Testimonials, TeamGrid, FaqList, GalleryGrid, ContactDetails, CtaBand, ValuesGrid
src/components/motion/     MotionProvider (reduced motion + lite flag), Reveal, SmoothScrollProvider (Lenis)
src/components/theme/      ThemeScript (no-flash light/dark), ThemeToggle
src/app/                   routes: / about services services/[slug] gallery faq contact legal/[slug] 404, sitemap.xml, robots.txt, og.png
```

## Commands

```bash
pnpm dev          # local dev server
pnpm validate     # validate all content (runs automatically before build)
pnpm lint         # ESLint
pnpm typecheck    # route types + tsc --noEmit
pnpm check        # validate + lint + typecheck
pnpm build        # validate + static export to out/
pnpm preview      # serve out/ locally (after build)
pnpm images       # convert public/images/*.jpg|png to optimised WebP
```

Before you finish any change: `pnpm check && pnpm build` must pass.

## Feature flags (content/site.json)

| Flag | Effect |
| --- | --- |
| `features.lite` | Turns off reveal animations and smooth scroll (fastest possible site). |
| `features.smoothScroll` | Lenis smooth scrolling (off by default; ignored when `lite` or reduced motion). |
| `features.whatsappButton` | Floating WhatsApp button with the prefilled `contact.whatsappMessage`. |
| `features.mobileCallBar` | Sticky Call + WhatsApp bar on phones (the floating WhatsApp button then hides on phones). |
| `features.themeToggle` | Light/dark switch in the header. `theme.defaultMode` sets the starting mode. |
| `demoBadge.enabled` | "Demo website by Web Tattva" pill. **false = live client site** (stricter validation). |
| `compliance.cookieNotice` | Cookie/storage notice. |
| `compliance.legalPages.*` | Which legal pages are built and linked in the footer. |
| `seo.noindex` | Keeps the site out of search engines (robots.txt disallow, meta noindex, empty sitemap). Use for demos. |
| `forms.endpoint` | Empty = stub. An https URL = the contact form POSTs JSON there. |

## How to adapt this template to a niche

Goal: a foundation template (e.g. `wt-dentist`, `wt-restaurant`) that still follows every rule above.

1. **Create the repo from the template.** On GitHub use "Use this template" on Web-Tattva/wt-base, or `gh repo create Web-Tattva/wt-<niche> --template Web-Tattva/wt-base --public --clone`. Then `pnpm install`.
2. **Set the category.** `business.category` in `content/site.json` (see `src/lib/seo/categories.ts` for the list and the schema.org type each one maps to). Add a new key there if the niche is missing. Use `business.schemaType` only for one-off overrides.
3. **Write niche sample content.** Replace the copy in `content/site.json` (`pages`, `nav`, `footer`, `seo`) and the lists in `data/*.json` with realistic, niche-specific sample content. Keep `"sample": true` on testimonials, team and stats. Keep `demoBadge.enabled: true` and `seo.noindex: true` in the foundation template.
4. **Re-skin.** Change colours, radius and shadows in `src/theme/tokens.ts` (check AA contrast for every foreground/background pair), fonts in `src/theme/fonts.ts`, and `tokens.og` for the share image. Replace `public/images/*` with optimised images (drop JPG/PNG in, run `pnpm images`, use the .webp with the printed `width`/`height` in JSON; aim for at most about 200 KB each) and `src/app/icon.svg`.
5. **Pick icons.** Content references icons by key. Add any missing lucide icon to `src/components/primitives/icon-names.ts` and `icon-registry.ts`.
6. **Add niche data or pages, the right way.**
   - New list (e.g. `data/menu.json`): add a zod schema in `schema.ts`, a getter in `data.ts` (validated, async), checks in `scripts/validate-content.ts`, then a section component that receives data and copy as props.
   - New page (e.g. `src/app/menu/page.tsx`): copy in `site.json` → `pages.menu` (schema too), metadata via `pageMetadata()`, breadcrumbs JSON-LD, add the path to `src/lib/routes.ts` so the sitemap and link checks include it.
   - New UI strings go in `site.json` → `ui` (and the schema).
7. **Keep it shared.** If a change would help every niche (a bug fix, a better primitive), make it in wt-base first and pull it into the foundation templates.
8. **Verify.** `pnpm check && pnpm build`, then run Lighthouse (mobile) on the home page and one inner page: 90+ on Performance, Accessibility, Best Practices and SEO.

## Making a client site from a foundation template

1. Create the repo from the foundation template.
2. Replace all of `content/site.json` and `data/*.json` with the client's real details. Remove or replace every `"sample": true` item.
3. Set `url` to the real domain, `seo.noindex: false`, `demoBadge.enabled: false`, check `compliance` (legal pages, `jurisdiction`, `gstin`, `grievanceOfficer`, `legalLastUpdated`). Have the client review the legal text: it is a generic starting point, not legal advice.
4. `pnpm build` (validation will refuse placeholders on a live site), then deploy.
