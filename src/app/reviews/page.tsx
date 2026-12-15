import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { SectionList, serviceNames, sharedSections } from "@/components/sections/registry";
import { PageHeader } from "@/components/sections/page-header";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { ReviewSummary } from "@/components/sections/review-summary";
import { getServices, getSite, getTestimonials } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/reviews";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.reviews;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

/**
 * Reviews page. Sample reviews are never emitted as structured data (no AggregateRating
 * JSON-LD): Google only allows ratings collected on the site itself, and samples are fake.
 */
export default async function ReviewsPage() {
  const [site, reviews, services, shared] = await Promise.all([
    getSite(),
    getTestimonials(),
    getServices(),
    sharedSections(),
  ]);
  const { ui } = site;
  const page = site.pages.reviews;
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
          reviewSummary: (ctx) => (
            <ReviewSummary {...ctx} reviews={reviews} labels={ui.reviews} writeReview={page.writeReview} externalLabel={ui.externalLinkSuffix} />
          ),
          reviewList: (ctx) => (
            <ReviewsSection {...ctx} reviews={reviews} sampleLabel={ui.sampleBadge} serviceNames={serviceNames(services)} />
          ),
        }}
      />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
