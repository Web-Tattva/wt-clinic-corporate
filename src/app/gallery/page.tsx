import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { Section } from "@/components/primitives";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { PageHeader } from "@/components/sections/page-header";
import { getGallery, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/gallery";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.gallery;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function GalleryPage() {
  const [site, gallery] = await Promise.all([getSite(), getGallery()]);
  const { ui } = site;
  const page = site.pages.gallery;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.header.title, path: PATH },
  ];

  return (
    <>
      <PageHeader {...page.header} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <Section>
        <GalleryGrid items={gallery} closeLabel={ui.close} />
      </Section>
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
