import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Card, Grid, Icon, Image } from "@/components/primitives";
import type { Service } from "@/lib/schema";
import { fillTemplate } from "@/lib/template";

type ServicesGridProps = {
  services: Service[];
  learnMoreLabel: string;
  /** e.g. "{mins} min" (ui.services.minutes). */
  minutesLabel: string;
  headingLevel?: 2 | 3;
  /** Show service photos on the cards (when the service has one). */
  showImages?: boolean;
  hrefFor?: (slug: string) => string;
};

/** Service / treatment cards: icon or photo, summary, duration and starting price. */
export function ServicesGrid({ services, learnMoreLabel, minutesLabel, headingLevel = 3, showImages = false, hrefFor = (slug) => `/services/${slug}` }: ServicesGridProps) {
  const Title = `h${headingLevel}` as const;
  return (
    <Grid cols={3}>
      {services.map((service) => (
        <Reveal key={service.slug} className="h-full">
          <Card className="group relative h-full gap-0 overflow-hidden p-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg">
            {showImages && service.image ? (
              <Image image={service.image} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[16/9] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
            ) : null}
            <div className="flex flex-1 flex-col gap-3 p-6">
              {!(showImages && service.image) ? (
                <span className="flex size-12 items-center justify-center rounded-lg bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon name={service.icon} className="size-6" />
                </span>
              ) : null}
              <Title className="font-heading text-lg font-semibold">
                <Link
                  href={hrefFor(service.slug)}
                  className="rounded-sm after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {service.title}
                </Link>
              </Title>
              <p className="text-muted-foreground">{service.summary}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-2 text-sm">
                <span className="flex items-center gap-3">
                  {service.price ? <span className="font-semibold">{service.price}</span> : null}
                  {service.durationMins ? (
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Icon name="clock" className="size-3.5" />
                      {fillTemplate(minutesLabel, { mins: String(service.durationMins) })}
                    </span>
                  ) : null}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-primary" aria-hidden="true">
                  {learnMoreLabel}
                  <Icon name="arrow-right" className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </Card>
        </Reveal>
      ))}
    </Grid>
  );
}
