/**
 * Tiny path helpers safe for client components.
 * Keep this file free of imports: anything imported here ships to every page.
 */

/** Normalise a pathname for active-link comparisons ("/about/" == "/about"). */
export function normalizePath(path: string): string {
  if (path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
}

/** Booking page path and its prefill query: /book?service=&staff=&date=&time= */
export const BOOK_PATH = "/book";

export function bookHref(params: { service?: string; staff?: string; date?: string; time?: string } = {}): string {
  const query = Object.entries(params)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${encodeURIComponent(v as string)}`)
    .join("&");
  return query ? `${BOOK_PATH}?${query}` : BOOK_PATH;
}
