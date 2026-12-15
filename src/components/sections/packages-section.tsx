import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Badge, Button, Card, Grid, Icon, Section, SectionHeading } from "@/components/primitives";
import { bookHref } from "@/lib/paths";
import type { Package, SectionCopy, UiStrings } from "@/lib/schema";
import { fillTemplate } from "@/lib/template";
import { cn } from "@/lib/utils";

import type { SectionBaseProps, ViewAllLink } from "./types";
import { ViewAll } from "./view-all";

type PackagesSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  packages: Package[];
  labels: UiStrings["packages"];
  /** Formats a number in the site currency. */
  money: (amount: number) => string;
  viewAll?: ViewAllLink;
};

/** Package / plan cards with price, optional MRP and saving, what is included and a Book button. */
export function PackagesSection({ copy, packages, labels, money, viewAll, tone, id }: PackagesSectionProps) {
  if (packages.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <Grid cols={packages.length >= 4 ? 4 : 3} className="items-stretch">
        {packages.map((p) => (
          <Reveal key={p.slug} className="h-full">
            <Card className={cn("relative h-full gap-4 p-6", p.highlight && "border-primary shadow-lg ring-1 ring-primary")}>
              {p.badge ? <Badge className="absolute -top-3 left-6">{p.badge}</Badge> : null}
              <div>
                <h3 className="font-heading text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.summary}</p>
              </div>
              <div>
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-heading text-3xl font-extrabold">{money(p.price)}</span>
                  {p.priceNote ? <span className="text-sm text-muted-foreground">{p.priceNote}</span> : null}
                </p>
                {p.mrp && p.mrp > p.price ? (
                  <p className="mt-1 text-sm">
                    <span className="text-muted-foreground">
                      {labels.mrp} <s>{money(p.mrp)}</s>
                    </span>{" "}
                    <span className="font-semibold text-success">{fillTemplate(labels.save, { amount: money(p.mrp - p.price) })}</span>
                  </p>
                ) : null}
              </div>
              <div>
                <p className="mb-2 text-sm font-medium">{labels.includes}</p>
                <ul className="grid gap-2 text-sm">
                  {p.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Icon name="check" className="mt-0.5 size-4 text-success" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Button asChild variant={p.highlight ? "default" : "outline"} className="mt-auto h-11">
                <Link href={bookHref({ service: p.bookService })} prefetch={false}>
                  {labels.book}
                </Link>
              </Button>
            </Card>
          </Reveal>
        ))}
      </Grid>
      <ViewAll link={viewAll} />
    </Section>
  );
}
