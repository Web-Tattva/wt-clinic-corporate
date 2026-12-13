import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { ServicesGrid } from "@/components/sections/services-grid";
import { getServices, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/services";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.services;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function ServicesPage() {
  const [site, services] = await Promise.all([getSite(), getServices()]);
  const { ui } = site;
  const page = site.pages.services;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.header.title, path: PATH },
  ];

  return (
    <>
      <PageHeader {...page.header} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <Section>
        <ServicesGrid services={services} learnMoreLabel={ui.learnMore} headingLevel={2} />
      </Section>
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
