import { Section, SectionHeading } from "@/components/primitives";
import type { Faq, SectionCopy } from "@/lib/schema";

import { FaqList } from "./faq-list";
import type { SectionBaseProps, ViewAllLink } from "./types";
import { ViewAll } from "./view-all";

type FaqSectionProps = SectionBaseProps & {
  /** Omit copy on the FAQ page itself (the page header is the heading). */
  copy?: SectionCopy;
  faqs: Faq[];
  limit?: number;
  viewAll?: ViewAllLink;
};

export function FaqSection({ copy, faqs, limit, viewAll, tone, id }: FaqSectionProps) {
  if (faqs.length === 0) return null;
  const shown = limit ? faqs.slice(0, limit) : faqs;
  return (
    <Section tone={tone} aria-labelledby={copy ? id : undefined}>
      {copy ? <SectionHeading id={id} {...copy} /> : null}
      <FaqList faqs={shown} headingLevel={copy ? 3 : 2} />
      {limit && faqs.length > limit ? <ViewAll link={viewAll} /> : null}
    </Section>
  );
}
