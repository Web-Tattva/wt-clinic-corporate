import { Reveal } from "@/components/motion/reveal";
import { Icon, Section, SectionHeading } from "@/components/primitives";
import type { ProcessStep, SectionCopy } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type ProcessStepsProps = SectionBaseProps & {
  copy: SectionCopy;
  steps: ProcessStep[];
};

/** "How it works": numbered steps joined by a line on large screens. */
export function ProcessSteps({ copy, steps, tone, id }: ProcessStepsProps) {
  if (steps.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <span aria-hidden="true" className="absolute top-7 right-[12%] left-[12%] hidden h-0.5 bg-border lg:block" />
        {steps.map((step, i) => (
          <li key={step.title} className="relative">
            <Reveal className="flex flex-col items-start gap-3 lg:items-center lg:text-center">
              <span className="relative flex size-14 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-sm">
                <Icon name={step.icon} className="size-6" />
                <span className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-background text-xs font-bold text-primary shadow-sm">
                  {i + 1}
                </span>
              </span>
              <h3 className="font-heading text-lg font-semibold">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
