import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { ServiceDetail } from "@/components/sections/service-detail";
import { getFaqs, getItem, getServices, getSite, getStaffFor } from "@/lib/data";
import { slugParams } from "@/lib/routes";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

/** Only slugs from data/services.json exist; anything else is a 404. */
export const dynamicParams = false;

export async function generateStaticParams() {
  const services = await getServices();
  return slugParams(services.map((item) => item.slug));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [site, service] = await Promise.all([getSite(), getItem("services", slug)]);
  if (!service) return {};
  return pageMetadata(site, {
    title: service.seo?.title ?? service.title,
    description: service.seo?.description ?? service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const [site, service] = await Promise.all([getSite(), getItem("services", slug)]);
  if (!service) notFound();

  const [shared, faqs, staff] = await Promise.all([sharedSections({ service }), getFaqs(service.slug), getStaffFor(service.slug)]);
  const { ui } = site;
  const page = site.pages.services;
  const path = `/services/${service.slug}`;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.header.title, path: "/services" },
    { name: service.title, path },
  ];

  return (
    <>
      <PageHeader title={service.title} subtitle={service.summary} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <SectionList
        order={page.detail.sections}
        sections={{
          ...shared,
          detail: (ctx) => <ServiceDetail {...ctx} service={service} staff={staff} copy={page.detail} site={site} />,
        }}
      />
      <JsonLd data={[serviceJsonLd(site, service), breadcrumbJsonLd(site, crumbs), ...(faqs.length ? [faqJsonLd(faqs)] : [])]} />
    </>
  );
}
