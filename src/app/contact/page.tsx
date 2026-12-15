import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { ContactMain } from "@/components/sections/contact-main";
import { MapSection } from "@/components/sections/map-section";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getLegalPages, getServices, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { directionsHref, mapEmbedSrc } from "@/lib/site-utils";

const PATH = "/contact";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.contact;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function ContactPage() {
  const [site, services, legalPages, shared] = await Promise.all([getSite(), getServices(), getLegalPages(), sharedSections()]);
  const privacy = legalPages.find((p) => p.key === "privacy");
  const { ui } = site;
  const page = site.pages.contact;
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
          contactMain: (ctx) => (
            <ContactMain
              {...ctx}
              site={site}
              services={services.map((s) => ({ value: s.title, label: s.title }))}
              privacyHref={privacy ? `/legal/${privacy.slug}` : null}
            />
          ),
          map: (ctx) => (
            <MapSection
              {...ctx}
              copy={page.map}
              embed={{
                src: mapEmbedSrc(site),
                title: ui.map.iframeTitle,
                loadLabel: ui.map.load,
                note: ui.map.note,
                directionsHref: directionsHref(site),
                directionsLabel: ui.getDirections,
                externalLabel: ui.externalLinkSuffix,
              }}
            />
          ),
        }}
      />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
