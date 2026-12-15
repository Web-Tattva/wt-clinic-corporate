import { MapEmbed } from "@/components/features/map-embed";
import { Section, SectionHeading } from "@/components/primitives";
import type { SectionCopy } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

/** Click-to-load Google map with a heading. */
export function MapSection({ copy, embed, tone, id }: SectionBaseProps & { copy: SectionCopy; embed: React.ComponentProps<typeof MapEmbed> }) {
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <MapEmbed {...embed} />
    </Section>
  );
}
