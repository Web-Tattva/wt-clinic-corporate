import { Section, SectionHeading } from "@/components/primitives";
import type { SectionCopy, Service } from "@/lib/schema";

import { ServicesGrid } from "./services-grid";
import type { SectionBaseProps, ViewAllLink } from "./types";
import { ViewAll } from "./view-all";

type ServicesSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  services: Service[];
  learnMoreLabel: string;
  minutesLabel: string;
  showImages?: boolean;
  viewAll?: ViewAllLink;
};

export function ServicesSection({ copy, services, learnMoreLabel, minutesLabel, showImages, viewAll, tone, id }: ServicesSectionProps) {
  if (services.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <ServicesGrid services={services} learnMoreLabel={learnMoreLabel} minutesLabel={minutesLabel} showImages={showImages} />
      <ViewAll link={viewAll} />
    </Section>
  );
}
