import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { StorySection } from "@/components/sections/story-section";
import { ValuesSection } from "@/components/sections/values-section";
import { getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/about";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.about;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function AboutPage() {
  const [site, shared] = await Promise.all([getSite(), sharedSections()]);
  const { ui } = site;
  const page = site.pages.about;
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
          story: (ctx) => <StorySection {...ctx} story={page.story} />,
          values: (ctx) => <ValuesSection {...ctx} values={page.values} />,
        }}
      />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
