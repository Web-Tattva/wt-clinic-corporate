import type { Metadata } from "next";

import { BookingFlow } from "@/components/features/booking-flow";
import { staffSchedules } from "@/components/features/booking-staff";
import { JsonLd } from "@/components/features/json-ld";
import { Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getAvailability, getBookableServices, getLegalPages, getSite, getStaffFor } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/book";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.book;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function BookPage() {
  const [site, services, staff, rules, legalPages, shared] = await Promise.all([
    getSite(),
    getBookableServices(),
    getStaffFor(),
    getAvailability(),
    getLegalPages(),
    sharedSections(),
  ]);
  const privacy = legalPages.find((p) => p.key === "privacy");
  const { ui } = site;
  const page = site.pages.book;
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
          booking: ({ tone }) => (
            <Section tone={tone} size="sm">
              <BookingFlow
                services={services.map((s) => ({
                  slug: s.slug,
                  title: s.title,
                  summary: s.summary,
                  durationMins: s.durationMins ?? rules.slotMinutes,
                  fee: s.fee,
                }))}
                staff={staffSchedules(staff)}
                rules={rules}
                timeZone={site.contact.timeZone}
                locale={site.locale}
                currency={site.currency}
                copy={{ form: ui.form, booking: ui.booking, minutes: ui.services.minutes, daysShort: ui.daysShort }}
                note={page.note}
                notice={site.compliance.medicalNotice}
                privacy={{ label: ui.cookie.policyLink, href: privacy ? `/legal/${privacy.slug}` : null }}
                endpoint={site.forms.endpoint}
              />
            </Section>
          ),
        }}
      />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
