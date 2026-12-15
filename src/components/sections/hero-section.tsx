import type { ReactNode } from "react";

import { Button, Container, Heading, Icon, Image, SmartLink } from "@/components/primitives";
import type { Site } from "@/lib/schema";

type HeroSectionProps = {
  hero: Site["pages"]["home"]["hero"];
  phone: string;
  telHref: string;
  externalLabel: string;
  /** Optional element instead of the photo (e.g. <NextSlotCard /> when hero.showBookingCard). */
  aside?: ReactNode;
};

/**
 * "Corporate Trust" home hero: calm surface background with a faint grid, accreditation
 * eyebrow, headline, two CTAs, helpline and ticked highlights on the left; a framed photo
 * with an accreditation card (or the NextSlotCard booking widget) on the right.
 */
export function HeroSection({ hero, phone, telHref, externalLabel, aside }: HeroSectionProps) {
  const visual = aside ?? (hero.image ? <HeroPhoto image={hero.image} badge={hero.badge} /> : null);
  return (
    <section className="relative isolate overflow-hidden border-b bg-surface" aria-labelledby="hero-title">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)] bg-[size:3rem_3rem] opacity-60"
      />
      <Container className="grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
        <div className="flex flex-col items-start gap-5">
          {hero.eyebrow ? (
            <p className="flex items-center gap-2 rounded-sm border-l-4 border-primary bg-background py-1 pr-3 pl-2.5 text-sm font-semibold text-highlight shadow-sm">
              <Icon name="badge-check" className="size-4" />
              {hero.eyebrow}
            </p>
          ) : null}
          <Heading id="hero-title" level={1} className="text-[2.1rem] leading-[1.1] font-bold sm:text-5xl lg:text-[3.4rem]">
            {hero.title}
          </Heading>
          <p className="max-w-xl text-base text-muted-foreground sm:text-xl">{hero.subtitle}</p>

          <div className="grid w-full gap-3 min-[400px]:grid-cols-2 sm:flex sm:w-auto">
            <Button asChild size="lg" className="h-12 px-6 text-base">
              <SmartLink href={hero.primaryCta.href} externalLabel={externalLabel} prefetch={false}>
                <Icon name="calendar-check" className="size-5" />
                {hero.primaryCta.label}
              </SmartLink>
            </Button>
            {hero.secondaryCta ? (
              <Button asChild size="lg" variant="outline" className="h-12 bg-background px-6 text-base">
                <SmartLink href={hero.secondaryCta.href} externalLabel={externalLabel} prefetch={false}>
                  {hero.secondaryCta.label}
                </SmartLink>
              </Button>
            ) : null}
          </div>

          {hero.phoneLabel ? (
            <a href={telHref} className="group flex items-center gap-3 py-1">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border bg-background text-primary">
                <Icon name="phone-call" className="size-5" />
              </span>
              <span className="flex flex-col">
                <span className="text-sm text-muted-foreground">{hero.phoneLabel}</span>
                <span className="font-heading text-xl font-bold tracking-tight group-hover:text-primary sm:text-2xl">{phone}</span>
              </span>
            </a>
          ) : null}

          {hero.highlights.length > 0 ? (
            <ul className="grid gap-x-6 gap-y-2 border-t pt-5 text-sm text-muted-foreground sm:grid-cols-2">
              {hero.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Icon name="circle-check" className="size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {visual ? <div>{visual}</div> : null}
      </Container>
    </section>
  );
}

function HeroPhoto({
  image,
  badge,
}: {
  image: NonNullable<HeroSectionProps["hero"]["image"]>;
  badge: HeroSectionProps["hero"]["badge"];
}) {
  return (
    <div className="relative pb-6 pl-4 sm:pb-8 sm:pl-8">
      <span aria-hidden="true" className="absolute top-6 right-6 bottom-0 left-0 rounded-lg bg-band" />
      <Image
        image={image}
        preload
        fetchPriority="high"
        sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 92vw"
        className="relative aspect-[4/3] w-full rounded-lg object-cover shadow-lg"
      />
      {badge ? (
        <div className="absolute bottom-0 left-0 flex max-w-[85%] items-center gap-3 rounded-lg border bg-card p-3 shadow-lg sm:p-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Icon name="award" className="size-5" />
          </span>
          <span className="flex flex-col">
            <span className="text-sm leading-snug font-semibold">{badge.title}</span>
            {badge.detail ? <span className="text-xs text-muted-foreground">{badge.detail}</span> : null}
          </span>
        </div>
      ) : null}
    </div>
  );
}
