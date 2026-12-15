import { Container, Icon } from "@/components/primitives";
import type { Certification, SectionCopy } from "@/lib/schema";
import { cn } from "@/lib/utils";

import type { SectionBaseProps } from "./types";

type CertificationsStripProps = SectionBaseProps & {
  copy: SectionCopy;
  certifications: Certification[];
  sampleLabel: string;
};

/**
 * Certification strip: registrations, memberships and standards as "seal" cards
 * (icon in a double ring + title + issuer + registration no.). Part of the Corporate Trust
 * signature, usually right under the hero. Text only: no third-party logos to license.
 */
export function CertificationsStrip({ copy, certifications, sampleLabel, tone = "default", id }: CertificationsStripProps) {
  if (certifications.length === 0) return null;
  const anySample = certifications.some((c) => c.sample);
  return (
    <section aria-labelledby={id} className={cn("border-b py-8 sm:py-10", tone === "surface" && "bg-surface")}>
      <Container className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:items-center lg:gap-10">
        <div className="flex flex-col gap-1">
          <h2 id={id} className="font-heading text-sm font-semibold tracking-wider text-highlight uppercase">
            {copy.title}
          </h2>
          {copy.subtitle ? <p className="text-sm text-muted-foreground">{copy.subtitle}</p> : null}
          {anySample ? (
            <span className="mt-1 w-fit rounded-sm border px-1.5 text-xs text-muted-foreground">{sampleLabel}</span>
          ) : null}
        </div>
        <ul className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-4">
          {certifications.map((cert) => (
            <li key={cert.title} className="flex items-center gap-3 rounded-lg border bg-card p-3 shadow-sm">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-primary/25 p-0.5">
                <span className="flex size-full items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Icon name={cert.icon} className="size-5" />
                </span>
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-sm leading-snug font-semibold">{cert.title}</span>
                <span className="text-xs text-muted-foreground">{cert.issuer}</span>
                {cert.detail ? <span className="text-xs font-medium text-highlight">{cert.detail}</span> : null}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
