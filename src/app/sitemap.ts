import type { MetadataRoute } from "next";

import { getLegalPages, getPosts, getServices, getSite, getTeam } from "@/lib/data";
import { postPath, servicePath, STATIC_ROUTES, teamPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site-utils";

// Required for output: "export" (metadata routes must be static).
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, services, team, posts, legalPages] = await Promise.all([getSite(), getServices(), getTeam(), getPosts(), getLegalPages()]);
  if (site.seo.noindex) return [];

  const lastModified = new Date();
  const entry = (path: string, priority: number, changeFrequency: "monthly" | "yearly" | "weekly" = "monthly") => ({
    url: absoluteUrl(site, path),
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    ...STATIC_ROUTES.map((path) => entry(path, path === "/" ? 1 : 0.8)),
    ...services.map((s) => entry(servicePath(s.slug), 0.7)),
    ...team.map((m) => entry(teamPath(m.slug), 0.6)),
    ...posts.map((p) => ({ ...entry(postPath(p.slug), 0.5, "yearly"), lastModified: new Date(p.date) })),
    ...legalPages.map((page) => entry(`/legal/${page.slug}`, 0.2, "yearly")),
  ];
}
