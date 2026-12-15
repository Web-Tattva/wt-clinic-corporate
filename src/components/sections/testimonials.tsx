import { Reveal } from "@/components/motion/reveal";
import { Badge, Card, Grid, Icon } from "@/components/primitives";
import type { Testimonial } from "@/lib/schema";

type TestimonialsProps = {
  testimonials: Testimonial[];
  sampleLabel: string;
  /** service slug -> name, to show which job a review is about. */
  serviceNames?: Record<string, string>;
};

/** Testimonial cards. Items with sample: true show a visible "Sample" badge. */
export function Testimonials({ testimonials, sampleLabel, serviceNames }: TestimonialsProps) {
  return (
    <Grid cols={3}>
      {testimonials.map((t, i) => (
        <Reveal key={`${t.name}-${i}`} className="h-full">
          <Card className="h-full gap-4 p-6">
            <figure className="flex h-full flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex gap-0.5 text-highlight" role="img" aria-label={`${t.rating}/5`}>
                  {Array.from({ length: 5 }, (_, s) => (
                    <Icon key={s} name="star" className={s < t.rating ? "size-4 fill-current" : "size-4 opacity-30"} />
                  ))}
                </div>
                {t.sample ? <Badge variant="secondary">{sampleLabel}</Badge> : null}
              </div>
              <blockquote className="flex-1 text-pretty">“{t.quote}”</blockquote>
              <figcaption className="text-sm">
                <span className="font-semibold">{t.name}</span>
                {t.location ? <span className="text-muted-foreground"> · {t.location}</span> : null}
                {t.date ? <span className="text-muted-foreground"> · {t.date}</span> : null}
                {t.service && serviceNames?.[t.service] ? (
                  <span className="mt-1 block text-xs text-highlight">{serviceNames[t.service]}</span>
                ) : null}
              </figcaption>
            </figure>
          </Card>
        </Reveal>
      ))}
    </Grid>
  );
}
