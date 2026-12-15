import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/team";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.team;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function TeamPage() {
  const [site, shared] = await Promise.all([getSite(), sharedSections({ all: true, searchable: true })]);
  const { ui } = site;
  const page = site.pages.team;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.header.title, path: PATH },
  ];

  return (
    <>
      <PageHeader {...page.header} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <SectionList order={page.sections} sections={shared} />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
