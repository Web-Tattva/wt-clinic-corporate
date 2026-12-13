import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Card, Grid, Icon } from "@/components/primitives";
import type { Service } from "@/lib/schema";

type ServicesGridProps = {
  services: Service[];
  learnMoreLabel: string;
  headingLevel?: 2 | 3;
};

export function ServicesGrid({ services, learnMoreLabel, headingLevel = 3 }: ServicesGridProps) {
  const Title = `h${headingLevel}` as const;
  return (
    <Grid cols={3}>
      {services.map((service, i) => (
        <Reveal key={service.slug} delay={i * 0.06} className="h-full">
          <Card className="group relative h-full gap-4 p-6 transition-shadow hover:shadow-lg">
            <span className="flex size-12 items-center justify-center rounded-lg bg-accent text-primary">
              <Icon name={service.icon} className="size-6" />
            </span>
            <Title className="font-heading text-lg font-semibold">
              <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 after:rounded-xl">
                {service.title}
              </Link>
            </Title>
            <p className="text-muted-foreground">{service.summary}</p>
            <div className="mt-auto flex items-center justify-between gap-4 pt-2 text-sm">
              {service.price ? <span className="font-semibold">{service.price}</span> : <span />}
              <span className="inline-flex items-center gap-1 font-medium text-primary" aria-hidden="true">
                {learnMoreLabel}
                <Icon name="arrow-right" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Card>
        </Reveal>
      ))}
    </Grid>
  );
}
