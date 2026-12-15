import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { FeeTable } from "@/components/sections/fee-table";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getServices, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { formatMoney } from "@/lib/site-utils";

const PATH = "/pricing";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.pricing;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function PricingPage() {
  const [site, services, shared] = await Promise.all([getSite(), getServices(), sharedSections({ all: true })]);
  const { ui } = site;
  const page = site.pages.pricing;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.header.title, path: PATH },
  ];

  return (
    <>
      <PageHeader {...page.header} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          feeTable: (ctx) => (
            <FeeTable
              {...ctx}
              copy={page.feeTable}
              services={services}
              labels={{ ...ui.fees, minutes: ui.services.minutes, book: ui.services.book }}
              money={(n) => formatMoney(n, site)}
            />
          ),
        }}
      />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
