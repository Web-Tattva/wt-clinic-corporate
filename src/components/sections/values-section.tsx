import { Section, SectionHeading } from "@/components/primitives";
import type { Site } from "@/lib/schema";

import type { SectionBaseProps } from "./types";
import { ValuesGrid } from "./values-grid";

export function ValuesSection({ values, tone, id }: SectionBaseProps & { values: Site["pages"]["about"]["values"] }) {
  if (values.items.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} eyebrow={values.eyebrow} title={values.title} subtitle={values.subtitle} />
      <ValuesGrid items={values.items} />
    </Section>
  );
}
