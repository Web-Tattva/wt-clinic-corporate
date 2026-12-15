import { OpenNow } from "@/components/features/open-now";
import { Section, SectionHeading } from "@/components/primitives";
import type { SectionCopy, Site } from "@/lib/schema";

import { ContactDetails } from "./contact-details";
import type { SectionBaseProps } from "./types";

/** "Visit us": live open-now status, address, one-tap actions and the weekly hours table. */
export function HoursSection({ copy, site, tone, id }: SectionBaseProps & { copy: SectionCopy; site: Site }) {
  const { contact, ui } = site;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
        <OpenNow
          hours={contact.hours}
          timeZone={contact.timeZone}
          locale={site.locale}
          labels={ui.openNow}
          days={ui.days}
          className="mb-6 text-base"
        />
        <ContactDetails site={site} columns />
      </div>
    </Section>
  );
}
