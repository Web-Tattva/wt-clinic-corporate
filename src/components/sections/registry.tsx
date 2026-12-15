/**
 * Section registry: lets site.json reorder sections per page.
 *
 * Every page lists its sections, in order, in site.json `pages.<page>.sections`
 * (allowed keys are validated in src/lib/schema.ts: SHARED_SECTION_KEYS + PAGE_SECTION_KEYS).
 * A page builds a map of key -> render function and hands it to <SectionList>:
 *
 *   const shared = await sharedSections({ service });
 *   <SectionList order={page.sections} sections={{ ...shared, detail: (ctx) => <ServiceDetail {...ctx} ... /> }} />
 *
 * SectionList alternates the background tone (white / surface) by position, so any order
 * looks right. Sections with no data render nothing.
 */
import { Fragment, type ReactNode } from "react";

import {
  getCertifications,
  getClients,
  getFaqs,
  getFeaturedServices,
  getGallery,
  getPackages,
  getPayments,
  getPosts,
  getProcessSteps,
  getServices,
  getSite,
  getStats,
  getTeam,
  getTestimonials,
  getTrustBadges,
} from "@/lib/data";
import type { Service, SharedSectionKey, Site, TeamMember } from "@/lib/schema";
import { formatMoney } from "@/lib/site-utils";

import { BlogSection } from "./blog-section";
import { CertificationsStrip } from "./certifications-strip";
import { ClientLogos } from "./client-logos";
import { CtaSection } from "./cta-section";
import { FaqSection } from "./faq-section";
import { GallerySection } from "./gallery-section";
import { HoursSection } from "./hours-section";
import { PackagesSection } from "./packages-section";
import { PaymentsRow } from "./payments-row";
import { ProcessSteps } from "./process-steps";
import { ResultsSection } from "./results-section";
import { ReviewsSection } from "./reviews-section";
import { ServicesSection } from "./services-section";
import { StatsSection } from "./stats-section";
import { TeamSection } from "./team-section";
import { TrustBadges } from "./trust-badges";
import type { SectionTone } from "./types";

export type SectionContext = { tone: SectionTone; id: string };
export type SectionRender = (ctx: SectionContext) => ReactNode;

/** Renders sections in the order given by site.json. */
export function SectionList<K extends string>({ order, sections }: { order: readonly K[]; sections: Record<K, SectionRender> }) {
  return (
    <>
      {order.map((key, i) => (
        <Fragment key={key}>{sections[key]({ tone: i % 2 === 1 ? "surface" : "default", id: `section-${key}` })}</Fragment>
      ))}
    </>
  );
}

/** service slug -> title, for review and result captions. */
export function serviceNames(services: Service[]): Record<string, string> {
  return Object.fromEntries(services.map((s) => [s.slug, s.title]));
}

/** Labels shared by the staff cards. */
export function teamLabels(site: Site) {
  return { ...site.ui.team, sample: site.ui.sampleBadge };
}

/** Labels shared by the blog cards. */
export function postLabels(site: Site) {
  return { readMore: site.ui.blog.readMore, readTime: site.ui.blog.readTime, sample: site.ui.sampleBadge };
}

/** Labels for the photo gallery grid. */
export function galleryLabels(site: Site) {
  return { ...site.ui.gallery, close: site.ui.close };
}

type SharedOptions = {
  /** Service page context: filters reviews, FAQs, staff and results to this service. */
  service?: Service;
  /** Staff profile context: filters reviews to this person. */
  staff?: TeamMember;
  /** Show every service instead of featured ones (services index page). */
  allServices?: boolean;
  /** Show every team member, package, photo and post (their index pages). */
  all?: boolean;
  /** Enable the interactive Doctor Finder filter bar in TeamSection (/team). */
  searchable?: boolean;
};

/** Render functions for every shared section, with data loaded from src/lib/data.ts. */
export async function sharedSections(options: SharedOptions = {}): Promise<Record<SharedSectionKey, SectionRender>> {
  const { service, staff, allServices, all, searchable } = options;
  const [site, services, featured, certifications, badges, steps, stats, team, clients, allReviews, allFaqs, packages, payments, gallery, posts] =
    await Promise.all([
      getSite(),
      getServices(),
      getFeaturedServices(),
      getCertifications(),
      getTrustBadges(),
      getProcessSteps(),
      getStats(),
      getTeam(),
      getClients(),
      getTestimonials(),
      getFaqs(),
      getPackages(),
      getPayments(),
      getGallery(),
      getPosts(),
    ]);
  const { ui, blocks } = site;
  const names = serviceNames(services);
  const money = (n: number) => formatMoney(n, site);

  // Context filters fall back to the full list, so a section is never empty just because
  // nothing is tagged for this service or person yet.
  const pick = <T,>(full: T[], filtered: T[]) => (filtered.length ? filtered : full);
  const reviews = pick(
    allReviews,
    allReviews.filter((r) => (!service || r.service === service.slug) && (!staff || r.staff === staff.slug)),
  );
  const faqs = service ? pick(allFaqs, allFaqs.filter((f) => f.services?.includes(service.slug))) : allFaqs;
  const people = service ? pick(team, team.filter((m) => m.services.includes(service.slug))) : team;
  const results = service
    ? pick(gallery.results.filter((r) => r.featured), gallery.results.filter((r) => r.service === service.slug))
    : all
      ? gallery.results
      : gallery.results.filter((r) => r.featured);
  const shownServices = allServices ? services : featured.length ? featured : services;
  const photos = all ? gallery.photos : gallery.photos.filter((p) => p.featured).slice(0, 6);

  return {
    certifications: (ctx) => (
      <CertificationsStrip {...ctx} copy={blocks.certifications} certifications={certifications} sampleLabel={ui.sampleBadge} />
    ),
    trustBadges: (ctx) => <TrustBadges {...ctx} copy={blocks.trustBadges} badges={badges} />,
    services: (ctx) => (
      <ServicesSection
        {...ctx}
        copy={blocks.services}
        services={shownServices.filter((s) => s.slug !== service?.slug)}
        learnMoreLabel={ui.learnMore}
        minutesLabel={ui.services.minutes}
        showImages={allServices}
        viewAll={shownServices.length < services.length ? { label: ui.viewAll, href: "/services" } : undefined}
      />
    ),
    process: (ctx) => <ProcessSteps {...ctx} copy={blocks.process} steps={steps} />,
    stats: (ctx) => <StatsSection {...ctx} copy={blocks.stats} stats={stats} locale={site.locale} sampleLabel={ui.sampleBadge} />,
    team: (ctx) => (
      <TeamSection
        {...ctx}
        copy={blocks.team}
        team={people.filter((m) => m.slug !== staff?.slug)}
        labels={teamLabels(site)}
        departments={searchable && !service && !staff ? services.map((s) => ({ slug: s.slug, title: s.title })) : undefined}
        limit={all || service || staff ? undefined : 4}
        viewAll={all || service || staff ? undefined : { label: ui.viewAll, href: "/team" }}
      />
    ),
    clients: (ctx) => <ClientLogos {...ctx} copy={blocks.clients} clients={clients} sampleLabel={ui.sampleBadge} />,
    packages: (ctx) => (
      <PackagesSection
        {...ctx}
        copy={blocks.packages}
        packages={packages}
        labels={ui.packages}
        money={money}
        viewAll={all ? undefined : { label: ui.viewAll, href: "/pricing" }}
      />
    ),
    payments: (ctx) => <PaymentsRow {...ctx} copy={blocks.payments} items={payments} labels={ui.payments} />,
    gallery: (ctx) => (
      <GallerySection
        {...ctx}
        copy={all ? undefined : blocks.gallery}
        photos={photos}
        categories={all ? gallery.categories : undefined}
        labels={galleryLabels(site)}
        viewAll={all ? undefined : { label: ui.viewAll, href: "/gallery" }}
      />
    ),
    results: (ctx) => (
      <ResultsSection
        {...ctx}
        copy={blocks.results}
        results={results}
        mode={site.compliance.resultsPhotos}
        labels={{ ...ui.results, ...ui.slider, sample: ui.sampleBadge }}
        serviceNames={names}
        lite={site.features.lite}
      />
    ),
    reviews: (ctx) => (
      <ReviewsSection
        {...ctx}
        copy={blocks.reviews}
        reviews={reviews}
        limit={3}
        sampleLabel={ui.sampleBadge}
        serviceNames={names}
        viewAll={{ label: ui.viewAll, href: "/reviews" }}
      />
    ),
    hours: (ctx) => <HoursSection {...ctx} copy={blocks.hours} site={site} />,
    blog: (ctx) => (
      <BlogSection
        {...ctx}
        copy={blocks.blog}
        posts={posts.slice(0, 3)}
        labels={postLabels(site)}
        locale={site.locale}
        viewAll={posts.length > 3 ? { label: ui.viewAll, href: "/blog" } : undefined}
      />
    ),
    faq: (ctx) => <FaqSection {...ctx} copy={blocks.faq} faqs={faqs} limit={4} viewAll={{ label: ui.viewAll, href: "/faq" }} />,
    cta: (ctx) => <CtaSection {...ctx} copy={blocks.cta} externalLabel={ui.externalLinkSuffix} />,
  };
}
