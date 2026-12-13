import type { MetadataRoute } from "next";

import { getSite } from "@/lib/data";

// Required for output: "export" (metadata routes must be static).
export const dynamic = "force-static";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getSite();
  if (site.seo.noindex) {
    // Demo/staging: keep the whole site out of search engines.
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
