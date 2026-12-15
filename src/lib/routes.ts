/**
 * Static (non-dynamic) routes of the site. Used by the sitemap and by `pnpm validate`
 * to check that nav/footer links point at real pages.
 * When a niche adds a page (e.g. src/app/menu/page.tsx), add "/menu" here.
 */
export const STATIC_ROUTES = [
  "/",
  "/services",
  "/team",
  "/book",
  "/pricing",
  "/gallery",
  "/reviews",
  "/blog",
  "/about",
  "/faq",
  "/contact",
] as const;

export const servicePath = (slug: string) => `/services/${slug}`;
export const teamPath = (slug: string) => `/team/${slug}`;
export const postPath = (slug: string) => `/blog/${slug}`;

/**
 * Static export refuses a dynamic route whose generateStaticParams() returns [].
 * When a list is empty (e.g. a site with no services) we emit this one placeholder
 * slug instead; the page calls notFound() for it and scripts/postbuild.ts deletes
 * the generated folder, so nothing is published.
 */
export const EMPTY_STATIC_PARAM = "__empty";

export function slugParams(slugs: string[]): { slug: string }[] {
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: EMPTY_STATIC_PARAM }];
}
