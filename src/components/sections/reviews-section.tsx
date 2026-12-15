import { Section, SectionHeading } from "@/components/primitives";
import type { SectionCopy, Testimonial } from "@/lib/schema";

import { Testimonials } from "./testimonials";
import type { SectionBaseProps, ViewAllLink } from "./types";
import { ViewAll } from "./view-all";

type ReviewsSectionProps = SectionBaseProps & {
  /** Omit copy to render the list without a heading (reviews page). */
  copy?: SectionCopy;
  reviews: Testimonial[];
  sampleLabel: string;
  limit?: number;
  viewAll?: ViewAllLink;
  /** Label shown before the linked service name, e.g. "Service". */
  serviceNames?: Record<string, string>;
};

export function ReviewsSection({ copy, reviews, sampleLabel, limit, viewAll, serviceNames, tone, id }: ReviewsSectionProps) {
  if (reviews.length === 0) return null;
  const shown = limit ? reviews.slice(0, limit) : reviews;
  return (
    <Section tone={tone} aria-labelledby={copy ? id : undefined}>
      {copy ? <SectionHeading id={id} {...copy} /> : null}
      <Testimonials testimonials={shown} sampleLabel={sampleLabel} serviceNames={serviceNames} />
      {limit && reviews.length > limit ? <ViewAll link={viewAll} /> : null}
    </Section>
  );
}
