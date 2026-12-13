import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/features/json-ld";
import { Heading, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { getLegalPage, getLegalPages, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { slugParams } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo/metadata";

/** Only legal pages enabled in site.json compliance.legalPages are built. */
export const dynamicParams = false;

export async function generateStaticParams() {
  const pages = await getLegalPages();
  return slugParams(pages.map((item) => item.slug));
}

export async function generateMetadata({ params }: PageProps<"/legal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [site, page] = await Promise.all([getSite(), getLegalPage(slug)]);
  if (!page) return {};
  return pageMetadata(site, { title: page.title, description: page.description, path: `/legal/${page.slug}` });
}

export default async function LegalPage({ params }: PageProps<"/legal/[slug]">) {
  const { slug } = await params;
  const [site, page] = await Promise.all([getSite(), getLegalPage(slug)]);
  if (!page) notFound();

  const { ui } = site;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.title, path: `/legal/${page.slug}` },
  ];
  const updated = new Intl.DateTimeFormat(site.locale, { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${site.compliance.legalLastUpdated}T00:00:00Z`),
  );

  return (
    <>
      <PageHeader title={page.title} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <Section containerSize="narrow">
        <p className="mb-8 text-sm text-muted-foreground">
          {ui.legal.lastUpdated}:{" "}
          <time dateTime={site.compliance.legalLastUpdated}>{updated}</time>
        </p>
        <div className="flex flex-col gap-8">
          {page.intro.length > 0 ? (
            <div className="flex flex-col gap-4">
              {page.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ) : null}
          {page.sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-3">
              <Heading level={2} size="md">
                {section.heading}
              </Heading>
              {section.paragraphs.map((p) => (
                <p key={p} className="text-muted-foreground">
                  {p}
                </p>
              ))}
              {section.list.length > 0 ? (
                <ul className="list-disc space-y-2 pl-5 text-muted-foreground marker:text-primary">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </Section>
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
