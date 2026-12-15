import { Icon, Image, Section, SectionHeading } from "@/components/primitives";
import type { Payment, SectionCopy, UiStrings } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type PaymentsRowProps = SectionBaseProps & {
  copy: SectionCopy;
  items: Payment[];
  labels: UiStrings["payments"];
};

/**
 * "Insurance and payment" logos row. Each item shows its logo image when given, otherwise
 * a neat text tile with an icon, so a demo never needs third-party brand artwork.
 */
export function PaymentsRow({ copy, items, labels, tone, id }: PaymentsRowProps) {
  if (items.length === 0) return null;
  const groups = (["insurance", "payment"] as const)
    .map((group) => ({ group, label: labels[group], items: items.filter((i) => i.group === group) }))
    .filter((g) => g.items.length > 0);
  return (
    <Section tone={tone} size="sm" aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <div className="grid gap-8">
        {groups.map((g) => (
          <div key={g.group}>
            <h3 className="mb-3 text-sm font-semibold tracking-wide text-muted-foreground uppercase">{g.label}</h3>
            <ul className="flex flex-wrap gap-3">
              {g.items.map((item) => (
                <li key={item.name} className="flex h-14 min-w-36 items-center gap-3 rounded-xl border bg-background px-4">
                  {item.logo ? (
                    <Image image={item.logo} sizes="120px" className="h-8 w-auto object-contain" />
                  ) : (
                    <>
                      {item.icon ? <Icon name={item.icon} className="size-5 text-primary" /> : null}
                      <span className="flex flex-col leading-tight">
                        <span className="text-sm font-semibold">{item.name}</span>
                        {item.detail ? <span className="text-xs text-muted-foreground">{item.detail}</span> : null}
                      </span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
