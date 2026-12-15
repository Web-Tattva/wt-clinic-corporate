import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/gallery";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.gallery;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

/** Gallery: every photo with category filters (galleryGrid), then the before/after results behind the compliance toggle. */
export default async function GalleryPage() {
  const [site, shared] = await Promise.all([getSite(), sharedSections({ all: true })]);
  const { ui } = site;
  const page = site.pages.gallery;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.header.title, path: PATH },
  ];

  return (
    <>
      <PageHeader {...page.header} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <SectionList order={page.sections} sections={{ ...shared, galleryGrid: shared.gallery }} />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
