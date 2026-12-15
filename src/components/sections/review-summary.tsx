import { Icon, Section, SmartLink, Button } from "@/components/primitives";
import type { Link, Testimonial, UiStrings } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type ReviewSummaryProps = SectionBaseProps & {
  reviews: Testimonial[];
  labels: UiStrings["reviews"];
  writeReview?: Link;
  externalLabel: string;
};

/** Average rating, review count and a 5-to-1 star distribution, computed from data/testimonials.json. */
export function ReviewSummary({ reviews, labels, writeReview, externalLabel, tone, id }: ReviewSummaryProps) {
  if (reviews.length === 0) return null;
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const rows = [5, 4, 3, 2, 1].map((stars) => ({ stars, count: reviews.filter((r) => r.rating === stars).length }));

  return (
    <Section tone={tone} size="sm" aria-labelledby={id}>
      <div className="grid items-center gap-8 rounded-2xl border bg-card p-6 sm:p-8 md:grid-cols-[auto_1fr_auto] md:gap-12">
        <div className="flex flex-col items-start gap-1">
          <h2 id={id} className="text-sm font-medium text-muted-foreground">
            {labels.average}
          </h2>
          <p className="font-heading text-5xl font-extrabold">{average.toFixed(1)}</p>
          <div className="flex gap-0.5 text-highlight" role="img" aria-label={`${average.toFixed(1)}/5`}>
            {Array.from({ length: 5 }, (_, i) => (
              <Icon key={i} name="star" className={i < Math.round(average) ? "size-5 fill-current" : "size-5 opacity-30"} />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">{labels.basedOn.replace("{count}", String(reviews.length))}</p>
        </div>
        <ul className="grid gap-2">
          {rows.map((row) => (
            <li key={row.stars} className="grid grid-cols-[3.5rem_1fr_2rem] items-center gap-3 text-sm">
              <span>{labels.starRow.replace("{count}", String(row.stars))}</span>
              <span className="h-2 overflow-hidden rounded-full bg-muted">
                <span className="block h-full rounded-full bg-highlight" style={{ width: `${(row.count / reviews.length) * 100}%` }} />
              </span>
              <span className="text-right text-muted-foreground">{row.count}</span>
            </li>
          ))}
        </ul>
        {writeReview ? (
          <Button asChild variant="outline" className="h-11">
            <SmartLink href={writeReview.href} externalLabel={externalLabel}>
              {writeReview.label}
            </SmartLink>
          </Button>
        ) : null}
      </div>
    </Section>
  );
}
