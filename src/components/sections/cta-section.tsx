import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/primitives";
import type { Blocks } from "@/lib/schema";

import { CtaBand } from "./cta-band";
import type { SectionBaseProps } from "./types";

/** Closing call-to-action panel (copy: site.json blocks.cta). */
export function CtaSection({ copy, externalLabel, tone }: SectionBaseProps & { copy: Blocks["cta"]; externalLabel: string }) {
  return (
    <Section tone={tone}>
      <Reveal>
        <CtaBand {...copy} externalLabel={externalLabel} />
      </Reveal>
    </Section>
  );
}
