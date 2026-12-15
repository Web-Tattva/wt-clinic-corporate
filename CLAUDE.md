# wt-clinic-corporate: Clinics, Salons & Appointment Businesses, "Corporate Trust"

A Web Tattva **foundation template**, created from [wt-base](https://github.com/Web-Tattva/wt-base). It covers the "Clinics, Salons & Appointment Businesses" family in the **Corporate Trust** style: calm navy/neutral palette, deep `band` sections for stat counters and footer, 24×7 emergency number bar, accreditation seals, TPA/empanelment logos, departments grid, interactive doctor/staff finder, and 5-step appointment booking.

Signature moment: **Departments grid, interactive doctor finder, 24×7 emergency number bar, and accreditation badges** (plus `CountUp` stat counters and empanelled partner logos).

The demo is a fictional multispeciality hospital (**"Sahyadri Multispeciality Hospital"**, Deccan Gymkhana, Pune, INR prices). Client sites and other niches are made by editing only `content/*.json`, `data/*.json`, `public/images/` and the theme tokens.

Frontend only. Bookings and contact forms are UI-only with mock responses (see `src/lib/forms.ts` and `src/lib/booking.ts`). A backend will replace the data layer later.

Also read `AGENTS.md`: this project uses Next.js 16, which differs from older Next.js. Check `node_modules/next/dist/docs/` before using an API you are unsure of.

## Niches this template suits

Any established clinic, hospital, diagnostic lab, or appointment-based brand that wants institutional credibility, accreditations, and a searchable specialist/staff directory:

- **Hospitals & Medical Centres:** multispeciality hospitals, dental hospitals, eye hospitals & optical stores, fertility & IVF clinics, orthopaedic clinics, paediatric clinics, veterinary hospitals, physiotherapy centres.
- **Diagnostics & Wellness:** diagnostic & pathology laboratories, dermatologists, skin clinics, hair transplant clinics, Ayurveda & homeopathy centres, wellness centres, nutritionists & dieticians, counselling & mental wellness professionals.
- **Salons, Personal Care & Workshops:** premium beauty & hair salons, spas, nail studios, bridal makeup & mehendi artists, personal trainers, automobile garages, car service & detailing studios, bike repair shops, driving schools, tailors, laundry & dry cleaners, pet grooming & training centres.

For medical/aesthetic clinics with before/after photos, set `compliance.resultsPhotos` (`"toggle"` shows a compliance toggle to hide/show results; `"hidden"` hides them completely; `"shown"` displays them without toggle) and configure `compliance.medicalNotice`. For non-medical businesses (salons, garages), clear `medicalNotice` or tailor it, and set `features.emergencyBar: false` if a 24×7 emergency strip is not needed.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript strict · Tailwind CSS 4 · shadcn/ui (Radix only where needed) · next/font · zod 4 · react-hook-form · Lenis (optional) · pnpm. Motion is CSS-only (`<Reveal>` scroll-driven fade) plus `<CountUp>` (`requestAnimationFrame` for stat counters, off under `lite` and `prefers-reduced-motion`).

## Rules (do not break these)

1. **No business text inside components.** Every word a visitor can read comes from JSON (`content/site.json`, `content/legal.json`, `data/*.json`). If you need a new string, add it to JSON **and** to the zod schema in `src/lib/schema.ts`, then pass it in as a prop.
2. **All data access goes through `src/lib/data.ts`.** Pages and components never import JSON directly and never `fetch` content. `data.ts` is server-only. Form submission is `submitForm({ kind, input }, endpoint)` in the client-safe `src/lib/forms.ts`.
3. **Every content file has a strict zod schema** in `src/lib/schema.ts`. Unknown keys are errors. Run `pnpm validate` after editing JSON.
4. **Keep the template generic within its family.** Nothing hospital-specific in components: hospital copy lives only in JSON and images.
5. **Visual values live in `src/theme/tokens.ts`** (`COLOR_PRESETS`, radius, shadow, spacing) and `src/theme/fonts.ts`. Use Tailwind utilities (`bg-primary`, `bg-band`, `text-band-accent`, `bg-emergency`, `bg-surface`, `py-section`, `max-w-site`, `font-heading`).
6. **Static-export safe.** No cookies/headers/request-time APIs, no server actions, no API routes. Every dynamic route has `generateStaticParams` and `dynamicParams = false`.
7. **Performance budget.** Lighthouse mobile performance 85+ (90+ with `features.lite`):
   - `<Reveal>` uses CSS scroll-driven animation; `<CountUp>` shows final values on SSR and is off under `lite` and `prefers-reduced-motion`.
   - Heavy effects go through `<HeavyEffect>` (`src/components/motion/heavy-effect.tsx`) with static/poster fallbacks.
   - No `backdrop-blur` on fixed/sticky elements.
   - Images are WebP (`pnpm images`); maps and video load on click (`MapEmbed`).
   - Only the active font pairing is imported in `src/theme/fonts.ts`.
8. **Accessibility.** One `<h1>` per page. Interactive elements >= 40px tall. `<dl>` contains only `div > dt + dd`.
9. **Honest content.** Sample items carry `"sample": true` and show a visible "Sample" badge. `pnpm validate` blocks shipping a live site (`demoBadge.enabled: false`) with sample items or placeholder domains/phones.

## Switching the colour preset and font pairing

- **Colour:** `content/site.json` → `theme.colorPreset`:
  - `"navy"` (default): multispeciality hospitals, diagnostic labs, dental hospitals, eye hospitals, auto service centres.
  - `"teal"`: physiotherapy, wellness, Ayurveda, paediatrics, pet care, spas.
  - `"maroon"`: heritage clinics, bridal makeup, specialist centres, premium salons.
  Presets live in `COLOR_PRESETS` in `src/theme/tokens.ts`, and their names in `COLOR_PRESET_NAMES` in `src/theme/presets.ts`.
- **Fonts:** change the one import in `src/theme/fonts.ts`:
  - `./font-pairings/corporate` (default): IBM Plex Sans headings + Inter body (hospitals, clinics, diagnostics, garages).
  - `./font-pairings/classic`: Source Serif 4 headings + Source Sans 3 body (ayurveda, counselling, heritage salons, spas).

## Sections

Every section is a component in `src/components/sections/` taking data and copy as props. Each page lists its section order in `content/site.json` → `pages.<page>.sections`. `SectionList` (`src/components/sections/registry.tsx`) alternates `default` / `surface` backgrounds automatically (`stats` always uses `tone="band"`).

### Shared sections (`sharedSections` in `src/components/sections/registry.tsx`)

| Key | Component | Props (besides `tone`, `id`) | Data |
| --- | --- | --- | --- |
| `certifications` | `CertificationsStrip` | `copy`, `certifications`, `sampleLabel` | `data/certifications.json` |
| `trustBadges` | `TrustBadges` | `copy`, `badges` | `data/trust-badges.json` |
| `services` | `ServicesSection` | `copy`, `services`, `learnMoreLabel`, `minutesLabel`, `showImages?`, `viewAll?` | `data/services.json` |
| `process` | `ProcessSteps` | `copy`, `steps` | `data/process.json` |
| `stats` | `StatsSection` | `copy`, `stats`, `locale`, `sampleLabel` | `data/stats.json` |
| `team` | `TeamSection` | `copy`, `team`, `labels`, `departments?`, `limit?`, `viewAll?` | `data/team.json` |
| `clients` | `ClientLogos` | `copy`, `clients`, `sampleLabel` | `data/clients.json` |
| `packages` | `PackagesSection` | `copy`, `packages`, `labels`, `money`, `viewAll?` | `data/packages.json` |
| `payments` | `PaymentsRow` | `copy`, `items`, `labels` | `data/payments.json` |
| `gallery` | `GallerySection` | `copy?`, `photos`, `categories?`, `labels`, `viewAll?` | `data/gallery.json` |
| `results` | `ResultsSection` | `copy`, `results`, `mode`, `labels`, `serviceNames`, `lite?` | `data/gallery.json` |
| `reviews` | `ReviewsSection` | `copy?`, `reviews`, `sampleLabel`, `limit?`, `viewAll?`, `serviceNames?` | `data/testimonials.json` |
| `hours` | `HoursSection` | `copy`, `site` | `content/site.json` |
| `blog` | `BlogSection` | `copy`, `posts`, `labels`, `locale`, `viewAll?` | `data/posts.json` |
| `faq` | `FaqSection` | `copy?`, `faqs`, `limit?`, `viewAll?` | `data/faqs.json` |
| `cta` | `CtaSection` | `copy`, `externalLabel` | `content/site.json` → `blocks.cta` |

### Page-only sections & Family UI blocks

- **Page-only sections:** `HeroSection` (`home`, supports framed photo + badge or `NextSlotCard` via `showBookingCard`), `StorySection` & `ValuesSection` (`about`), `ServiceDetail` (`services.detail`), `TeamProfile` (`team.detail`), `FeeTable` (`pricing`), `ReviewSummary` (`reviews`), `PostGrid` & `PostBody` (`blog`), `ContactMain` & `MapSection` (`contact`), `ViewAll` (`gallery`).
- **Family & Corporate UI blocks (`src/components/features/`):**
  - `EmergencyBar`: 24×7 emergency/helpline bar above the header (`features.emergencyBar`).
  - `DoctorFinder`: interactive search + department filter for doctors/staff (`TeamSection` when `departments` are passed).
  - `CountUp`: animated numeric counters for `StatsSection` (`requestAnimationFrame`, off under `lite` / reduced motion).
  - `OpenNow`: live open/closed status from `contact.hours` + `contact.timeZone`.
  - `NextSlotCard`: hero widget showing open-now status, service selector, and next available slot (toggleable via `pages.home.hero.showBookingCard`).
  - `StickyBookBar`: mobile sticky bottom bar with Book CTA, Call, and WhatsApp (`features.stickyBook`).
  - `BookingFlow` + `SlotPicker`: 5-step appointment booking (department → doctor or "any available" → date & slot → details → confirmation) driven by `data/availability.json` and `src/lib/booking.ts`.
  - `ResultsToggle` + `BeforeAfterSlider`: compliance toggle to hide/show before/after results, with accessible range-input slider (static side-by-side under `lite`).
  - `GalleryGrid`: filterable facility photo grid with lightbox.

## Pages and routes

`/` · `/services/` · `/services/[slug]/` · `/team/` · `/team/[slug]/` · `/book/` · `/pricing/` · `/gallery/` · `/reviews/` · `/blog/` · `/blog/[slug]/` · `/about/` · `/faq/` · `/contact/` · `/legal/[slug]/` · 404.

## JSON files to edit when adapting to a new niche

| File | What to edit |
| --- | --- |
| `content/site.json` | Business name, tagline, address, hours, timeZone, emergency bar copy, nav, footer, SEO, `theme.colorPreset`, `features`, `compliance`, `blocks` copy, `pages.<page>.sections` order, `ui` strings |
| `content/legal.json` | Privacy, terms, and refund page templates (`{{placeholders}}`) |
| `data/certifications.json` | Accreditation badges / certifications (NABH, NABL, ISO, etc.) |
| `data/clients.json` | Empanelled TPAs, insurers, government schemes, or corporate partners |
| `data/services.json` | Departments/services, durations (`durationMins`), fees, descriptions |
| `data/team.json` | Doctors / consultants / stylists / mechanics, roles, credentials, schedules, departments offered |
| `data/availability.json` | Slot duration (`slotMinutes`), booking window, min notice, busy rate, closed dates, morning/afternoon/evening cutoffs |
| `data/packages.json` | Health checkup / membership / service packages, MRP vs offer price, included items |
| `data/payments.json` | Accepted payment methods (UPI, cards, EMI) and insurance/TPA partners |
| `data/gallery.json` | Categories, facility photos, and before/after results pairs |
| `data/testimonials.json` | Patient/client reviews (`sample: true` for demo items) |
| `data/faqs.json` | Frequently asked questions (optionally linked to service slugs) |
| `data/posts.json` | Blog / health tips articles with structured blocks (`p`, `h2`, `ul`, `tip`) |
| `data/stats.json` | Numeric `CountUp` counters (`value`, `prefix`, `suffix`, `decimals`, `icon`, `label`, `detail`) |
| `data/trust-badges.json` | 4 short trust highlights |
| `data/process.json` | 4-step "How it works" flow |

## Commands

- `pnpm dev` — local dev server
- `pnpm validate` — validate all JSON against zod schemas + cross-file checks
- `pnpm check` — `validate` + `lint` + `typecheck`
- `pnpm build` — `validate` + Next.js static export to `out/` + postbuild cleanup
- `pnpm preview` — serve `out/` locally
- `pnpm images` — convert JPG/PNG in `public/images/` to optimised WebP
