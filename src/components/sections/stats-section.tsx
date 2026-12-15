import { Section } from "@/components/primitives";
import type { SectionCopy, Stat } from "@/lib/schema";

import { StatsBand } from "./stats-band";
import type { SectionBaseProps } from "./types";

type StatsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  stats: Stat[];
  /** Number formatting locale (site.json locale), e.g. en-IN. */
  locale: string;
  sampleLabel: string;
};

/**
 * The "Corporate Trust" signature: a deep band with stat counters (clients, years, filings...)
 * that count up as they scroll into view. Ignores `tone`: it is always the band colour.
 */
export function StatsSection({ copy, stats, locale, sampleLabel, id }: StatsSectionProps) {
  if (stats.length === 0) return null;
  return (
    <Section tone="band" aria-labelledby={id}>
      <div className="mb-8 grid gap-3 lg:mb-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-10">
        <div className="flex flex-col gap-3">
          {copy.eyebrow ? (
            <p className="flex items-center gap-2.5 text-sm font-semibold tracking-wider text-band-accent uppercase">
              <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-current" />
              {copy.eyebrow}
            </p>
          ) : null}
          <h2 id={id} className="text-3xl leading-tight font-bold sm:text-4xl">
            {copy.title}
          </h2>
        </div>
        {copy.subtitle ? <p className="text-lg text-band-muted">{copy.subtitle}</p> : null}
      </div>
      <StatsBand stats={stats} locale={locale} sampleLabel={sampleLabel} />
    </Section>
  );
}
