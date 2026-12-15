import { BeforeAfterSlider } from "@/components/features/before-after-slider";
import { ResultsToggle } from "@/components/features/results-toggle";
import { Badge, Grid, Image, Section, SectionHeading } from "@/components/primitives";
import type { Result, SectionCopy, Site, UiStrings } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type ResultsSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  results: Result[];
  /** site.json compliance.resultsPhotos. "hidden" renders nothing. */
  mode: Site["compliance"]["resultsPhotos"];
  labels: UiStrings["results"] & UiStrings["slider"] & { sample: string };
  serviceNames: Record<string, string>;
  /** lite: static side-by-side pairs instead of sliders. */
  lite?: boolean;
};

/** Before/after results gallery behind the medical-compliance toggle. */
export function ResultsSection({ copy, results, mode, labels, serviceNames, lite, tone, id }: ResultsSectionProps) {
  if (mode === "hidden" || results.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <ResultsToggle mode={mode} labels={labels}>
        <Grid cols={2}>
          {results.map((r) => (
            <figure key={r.slug} className="flex flex-col gap-3">
              {lite ? (
                <div className="grid grid-cols-2 gap-2">
                  {([["before", r.before], ["after", r.after]] as const).map(([k, img]) => (
                    <div key={k} className="relative">
                      <Image image={img} sizes="(min-width: 640px) 25vw, 50vw" className="aspect-[4/3] h-auto w-full rounded-lg object-cover" />
                      <span className="absolute top-2 left-2 rounded-full bg-foreground/80 px-2 py-0.5 text-xs font-semibold text-background">{labels[k]}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <BeforeAfterSlider before={r.before} after={r.after} labels={labels} sizes="(min-width: 640px) 50vw, 100vw" />
              )}
              <figcaption className="flex flex-col gap-1">
                <span className="flex items-center gap-2 font-semibold">
                  {r.title}
                  {r.sample ? <Badge variant="secondary">{labels.sample}</Badge> : null}
                </span>
                <span className="text-sm text-muted-foreground">{r.summary}</span>
                <span className="text-xs text-highlight">
                  {[r.service ? serviceNames[r.service] : "", r.duration].filter(Boolean).join(" · ")}
                </span>
              </figcaption>
            </figure>
          ))}
        </Grid>
      </ResultsToggle>
    </Section>
  );
}
