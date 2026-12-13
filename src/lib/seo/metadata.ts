import type { Metadata } from "next";

import type { Site } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site-utils";

import { OG_IMAGE_PATH, OG_IMAGE_SIZE } from "./og";

/** "en-IN" -> "en_IN" (Open Graph locale format). */
function ogLocale(locale: string): string {
  return locale.replace("-", "_");
}

function ogImages(site: Site) {
  return [{ url: OG_IMAGE_PATH, ...OG_IMAGE_SIZE, alt: site.business.name, type: "image/png" }];
}

function robots(site: Site): Metadata["robots"] {
  return site.seo.noindex
    ? { index: false, follow: false, googleBot: { index: false, follow: false } }
    : { index: true, follow: true };
}

/** Site-wide defaults, used once in the root layout. */
export function rootMetadata(site: Site): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: { default: site.seo.defaultTitle, template: site.seo.titleTemplate },
    description: site.seo.description,
    keywords: site.seo.keywords,
    applicationName: site.business.name,
    alternates: { canonical: absoluteUrl(site, "/") },
    openGraph: {
      type: "website",
      siteName: site.business.name,
      locale: ogLocale(site.locale),
      url: absoluteUrl(site, "/"),
      title: site.seo.defaultTitle,
      description: site.seo.description,
      images: ogImages(site),
    },
    twitter: {
      card: "summary_large_image",
      title: site.seo.defaultTitle,
      description: site.seo.description,
      site: site.seo.twitterHandle,
      images: [OG_IMAGE_PATH],
    },
    robots: robots(site),
    formatDetection: { telephone: false, address: false, email: false },
  };
}

type PageMetadataInput = {
  title: string;
  description: string;
  /** Route path, e.g. "/about". */
  path: string;
  /** true: use the title as-is instead of applying seo.titleTemplate. */
  absoluteTitle?: boolean;
};

/**
 * Per-page metadata. Always sets canonical + full Open Graph/Twitter blocks, because
 * Next.js replaces (does not deep-merge) a parent's openGraph object.
 * The OG image is /og.png (src/app/og.png/route.tsx).
 */
export function pageMetadata(site: Site, { title, description, path, absoluteTitle }: PageMetadataInput): Metadata {
  const url = absoluteUrl(site, path);
  const fullTitle = absoluteTitle ? title : site.seo.titleTemplate.replace("%s", title);
  return {
    // Always absolute: Next.js does not apply the layout title template to the root page,
    // so we apply seo.titleTemplate ourselves for consistent titles everywhere.
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.business.name,
      locale: ogLocale(site.locale),
      url,
      title: fullTitle,
      description,
      images: ogImages(site),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      site: site.seo.twitterHandle,
      images: [OG_IMAGE_PATH],
    },
  };
}
