import type { Metadata } from "next";

import { staffSchedules } from "@/components/features/booking-staff";
import { NextSlotCard } from "@/components/features/next-slot-card";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getAvailability, getBookableServices, getSite, getStaffFor } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";
import { telHref } from "@/lib/site-utils";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.home;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: "/" });
}

export default async function HomePage() {
  const [site, services, staff, rules, shared] = await Promise.all([
    getSite(),
    getBookableServices(),
    getStaffFor(),
    getAvailability(),
    sharedSections(),
  ]);
  const page = site.pages.home;
  const { ui } = site;

  return (
    <SectionList
      order={page.sections}
      sections={{
        ...shared,
        hero: () => (
          <HeroSection
            hero={page.hero}
            phone={site.contact.phone}
            telHref={telHref(site.contact.phone)}
            externalLabel={ui.externalLinkSuffix}
            aside={
              page.hero.showBookingCard && services.length ? (
                <NextSlotCard
                  services={services.map((s) => ({ slug: s.slug, title: s.title, durationMins: s.durationMins ?? rules.slotMinutes }))}
                  staff={staffSchedules(staff)}
                  rules={rules}
                  hours={site.contact.hours}
                  timeZone={site.contact.timeZone}
                  locale={site.locale}
                  days={ui.days}
                  labels={{
                    openNow: ui.openNow,
                    nextSlot: ui.booking.nextSlot,
                    today: ui.booking.today,
                    tomorrow: ui.booking.tomorrow,
                    service: ui.form.labels.service,
                    seeAllTimes: ui.booking.seeAllTimes,
                  }}
                />
              ) : undefined
            }
          />
        ),
      }}
    />
  );
}
