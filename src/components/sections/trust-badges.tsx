import { Container, Icon } from "@/components/primitives";
import type { SectionCopy, TrustBadge } from "@/lib/schema";
import { cn } from "@/lib/utils";

import type { SectionBaseProps } from "./types";

type TrustBadgesProps = SectionBaseProps & {
  copy: SectionCopy;
  badges: TrustBadge[];
};

/** Compact row of trust signals (verified staff, warranty, GST bill...). Heading is screen-reader only. */
export function TrustBadges({ copy, badges, tone = "default", id }: TrustBadgesProps) {
  if (badges.length === 0) return null;
  return (
    <section aria-labelledby={id} className={cn("border-b py-6 sm:py-8", tone === "surface" && "bg-surface")}>
      <Container>
        <h2 id={id} className="sr-only">
          {copy.title}
        </h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
          {badges.map((badge) => (
            <li key={badge.title} className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                <Icon name={badge.icon} className="size-5" />
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-semibold">{badge.title}</span>
                {badge.detail ? <span className="text-xs text-muted-foreground">{badge.detail}</span> : null}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
