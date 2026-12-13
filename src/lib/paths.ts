/**
 * Tiny path helpers safe for client components.
 * Keep this file free of imports: anything imported here ships to every page.
 */

/** Normalise a pathname for active-link comparisons ("/about/" == "/about"). */
export function normalizePath(path: string): string {
  if (path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
}
