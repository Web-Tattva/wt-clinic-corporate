# wt-base

The base starter for every Web Tattva website. Foundation (niche) templates are created from this repo, and client sites are created from those.

- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 4 · shadcn/ui · next/font · zod · react-hook-form · motion · pnpm
- **Output:** static export (`out/`) that runs on Vercel or any static host. An opt-in server build is available for when the backend arrives.
- **Content:** all text lives in `content/*.json` and `data/*.json`, validated by zod. Components contain no business text.
- **Built in:** responsive header with mobile menu, footer, floating WhatsApp button with a prefilled message, sticky mobile call bar, contact form (stub or any HTTPS endpoint), click-to-load Google Map, lite YouTube embed, cookie notice, 404, legal pages, light/dark mode, per-page SEO metadata, Open Graph image, LocalBusiness JSON-LD, sitemap and robots, reduced-motion-aware animations, optional Lenis smooth scroll, a "lite" mode, and a demo badge.

Rules for working in this repo (for people and AI agents) are in [CLAUDE.md](CLAUDE.md).

## Requirements

- Node.js 22 or newer
- pnpm (the version is pinned in `package.json` → `packageManager`; run `corepack enable` once, or `npm i -g pnpm`)

## Create a new site from this template

### 1. Create the repository

On GitHub: open [Web-Tattva/wt-base](https://github.com/Web-Tattva/wt-base) → **Use this template** → **Create a new repository**.

Or with the GitHub CLI:

```bash
gh repo create Web-Tattva/<new-repo> --template Web-Tattva/wt-base --public --clone
cd <new-repo>
pnpm install
pnpm dev
```

Open http://localhost:3000.

### 2. Fill in the content

| File | What goes in it |
| --- | --- |
| `content/site.json` | Business name, tagline, category, contact (phone, WhatsApp, email, address, lat/lng, hours), social links, YouTube, navigation, footer, SEO defaults, compliance and feature flags, page copy (`pages`), UI labels (`ui`) |
| `content/legal.json` | Privacy, terms, refund and shipping templates. `{{business.name}}`, `{{contact.email}}` and similar placeholders are filled from site.json. |
| `data/services.json` | Services (each gets its own page at `/services/<slug>/`) |
| `data/team.json`, `data/testimonials.json`, `data/stats.json` | Lists. Placeholder items carry `"sample": true` and show a "Sample" badge. |
| `data/faqs.json`, `data/gallery.json` | FAQs and gallery images |
| `public/images/` | Images. Drop JPG/PNG files in and run `pnpm images` to get WebP, then use the printed `width`/`height` in the JSON. |
| `src/theme/tokens.ts`, `src/theme/fonts.ts` | Colours, radius, shadows, spacing, fonts |

Run `pnpm validate` after editing. It checks every file against its schema and catches broken internal links, missing images, duplicate slugs, unknown legal placeholders and invalid opening hours.

### 3. Go live checklist

- [ ] `url` is the real domain (no trailing slash)
- [ ] `demoBadge.enabled: false` (this turns on the strict live-site checks)
- [ ] `seo.noindex: false`
- [ ] No `"sample": true` items left; no example.com email or sample phone number
- [ ] `compliance` reviewed: legal pages, `jurisdiction`, `gstin`, `grievanceOfficer`, `legalLastUpdated`. The legal text is a generic starting point, not legal advice.
- [ ] `forms.endpoint` set to a form-handling HTTPS endpoint, or leave it empty and rely on phone/WhatsApp
- [ ] `pnpm check && pnpm build` pass
- [ ] Lighthouse mobile is 90+ for Performance, Accessibility, Best Practices and SEO

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Dev server |
| `pnpm validate` | Validate all content (also runs before every build) |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | Generate route types + `tsc --noEmit` |
| `pnpm check` | validate + lint + typecheck |
| `pnpm build` | Validate, then static export to `out/` |
| `pnpm build:server` | Validate, then a regular Next.js server build (`WT_OUTPUT=server`) |
| `pnpm preview` | Serve `out/` locally after a build |
| `pnpm images` | Convert JPG/PNG in `public/images` to optimised WebP |

## Deploy

### Vercel

Import the repo. The defaults work (Framework: Next.js, Build command: `pnpm build`). Vercel serves the static export.
If the install step complains about the pnpm version, add the environment variable `ENABLE_EXPERIMENTAL_COREPACK=1` so Vercel uses the version pinned in `packageManager`.

### Any static host (Netlify, Cloudflare Pages, S3, cPanel...)

Run `pnpm build` and upload the `out/` folder. Every page is a folder with an `index.html` (`trailingSlash: true`), so no rewrite rules are needed. Serve `404.html` as the not-found page.

### Server mode (later, with a backend)

Set `WT_OUTPUT=server` (or run `pnpm build:server`) to build a normal Next.js app with image optimisation. Then swap the function bodies in `src/lib/data.ts` for API/database calls. Pages and components do not change.

## How the data layer works

Pages only call async functions from `src/lib/data.ts`: `getSite()`, `getPage()`, `getServices()`, `getService()`, `getItem()`, `getTeam()`, `getTestimonials()`, `getFaqs()`, `getGallery()`, `getStats()`, `getLegalPages()`, `getLegalPage()`. Today they read and validate the JSON files. Later a backend replaces their bodies with the same return types. The contact form calls `submitForm()` from the client-safe `src/lib/forms.ts` (endpoint passed in as a prop), so content JSON never ships to the browser.

## Adapting to a niche

See **How to adapt this template to a niche** in [CLAUDE.md](CLAUDE.md).

## Credits

Brand icons: [Simple Icons](https://simpleicons.org) (CC0-1.0) and [Bootstrap Icons](https://icons.getbootstrap.com) (MIT). UI icons: [Lucide](https://lucide.dev) (ISC).
