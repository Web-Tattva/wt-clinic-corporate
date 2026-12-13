import { Button, Container, Heading, Icon, Image, SmartLink } from "@/components/primitives";
import type { Site } from "@/lib/schema";

type HeroProps = {
  hero: Site["pages"]["home"]["hero"];
  externalLabel: string;
};

/** Home page hero. No reveal animation here: it holds the LCP element and must paint immediately. */
export function Hero({ hero, externalLabel }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b bg-surface">
      <Container className="grid items-center gap-10 py-section lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          {hero.eyebrow ? (
            <p className="rounded-full border bg-background px-3 py-1 text-sm font-medium text-highlight">
              {hero.eyebrow}
            </p>
          ) : null}
          <Heading level={1}>{hero.title}</Heading>
          <p className="max-w-xl text-lg text-muted-foreground sm:text-xl">{hero.subtitle}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 px-6 text-base">
              <SmartLink href={hero.primaryCta.href} externalLabel={externalLabel}>
                {hero.primaryCta.label}
                <Icon name="arrow-right" className="size-4" />
              </SmartLink>
            </Button>
            {hero.secondaryCta ? (
              <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
                <SmartLink href={hero.secondaryCta.href} externalLabel={externalLabel}>
                  {hero.secondaryCta.label}
                </SmartLink>
              </Button>
            ) : null}
          </div>
          {hero.highlights.length > 0 ? (
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {hero.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Icon name="circle-check" className="size-4 text-success" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {hero.image ? (
          <div className="relative">
            <Image
              image={hero.image}
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-auto w-full rounded-2xl border shadow-lg"
            />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
