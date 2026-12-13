import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/features/json-ld";
import { Badge, Button, Heading, Icon, Image, Section, SmartLink } from "@/components/primitives";
import { ContactDetails } from "@/components/sections/contact-details";
import { PageHeader } from "@/components/sections/page-header";
import { getItem, getServices, getSite } from "@/lib/data";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo/json-ld";
import { slugParams } from "@/lib/routes";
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

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
          <article className="flex flex-col gap-6">
            {service.image ? (
              <Image
                image={service.image}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="h-auto w-full rounded-2xl border"
              />
            ) : null}
            {service.price ? (
              <Badge variant="secondary" className="self-start px-3 py-1 text-sm">
                {service.price}
              </Badge>
            ) : null}
            {service.description.map((p) => (
              <p key={p} className="text-lg text-muted-foreground">
                {p}
              </p>
            ))}
            {service.features.length > 0 ? (
              <div>
                <Heading level={2} size="md" className="mb-4">
                  {page.detail.featuresTitle}
                </Heading>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Icon name="circle-check" className="mt-0.5 size-5 text-success" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <Button asChild variant="ghost" className="self-start">
              <SmartLink href="/services">
                <Icon name="arrow-right" className="size-4 rotate-180" />
                {ui.backToServices}
              </SmartLink>
            </Button>
          </article>

          <aside className="h-fit rounded-2xl border bg-card p-6 shadow-sm lg:sticky lg:top-[calc(var(--wt-header)+1.5rem)]">
            <Heading level={2} size="md">
              {page.detail.ctaTitle}
            </Heading>
            {page.detail.ctaSubtitle ? <p className="mt-2 mb-6 text-muted-foreground">{page.detail.ctaSubtitle}</p> : null}
            <ContactDetails site={site} compact />
          </aside>
        </div>
      </Section>

      <JsonLd data={[serviceJsonLd(site, service), breadcrumbJsonLd(site, crumbs)]} />
    </>
  );
}
