import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { FaqSection } from "@/components/sections/faq-section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getFaqs, getSite } from "@/lib/data";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/faq";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.faq;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function FaqPage() {
  const [site, faqs, shared] = await Promise.all([getSite(), getFaqs(), sharedSections()]);
  const { ui } = site;
  const page = site.pages.faq;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.header.title, path: PATH },
  ];

  return (
    <>
      <PageHeader {...page.header} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <SectionList order={page.sections} sections={{ ...shared, faqList: (ctx) => <FaqSection {...ctx} faqs={faqs} /> }} />
      <JsonLd data={faqs.length > 0 ? [faqJsonLd(faqs), breadcrumbJsonLd(site, crumbs)] : breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
