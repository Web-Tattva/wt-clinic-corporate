import Link from "next/link";

import { Section, SectionHeading } from "@/components/primitives";
import { servicePath } from "@/lib/routes";
import type { SectionCopy, Service, UiStrings } from "@/lib/schema";
import { fillTemplate } from "@/lib/template";

import type { SectionBaseProps } from "./types";

type FeeTableProps = SectionBaseProps & {
  copy: SectionCopy & { note?: string };
  services: Service[];
  labels: UiStrings["fees"] & { minutes: string; book: string };
  money: (amount: number) => string;
};

/** Plain fee list (service, duration, fee) for the pricing page. Services without a fee or price are skipped. */
export function FeeTable({ copy, services, labels, money, tone, id }: FeeTableProps) {
  const rows = services.filter((s) => s.fee !== undefined || s.price);
  if (rows.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      <div className="overflow-hidden rounded-2xl border bg-card">
        <table className="w-full text-left text-sm sm:text-base">
          <thead className="bg-muted text-sm text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium sm:px-6">{labels.service}</th>
              <th scope="col" className="hidden px-4 py-3 font-medium sm:table-cell">{labels.duration}</th>
              <th scope="col" className="px-4 py-3 text-right font-medium sm:px-6">{labels.fee}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.slug} className="border-t">
                <th scope="row" className="px-4 py-3 font-medium sm:px-6">
                  <Link href={servicePath(s.slug)} className="hover:text-primary hover:underline">
                    {s.title}
                  </Link>
                  {s.durationMins ? (
                    <span className="block text-xs font-normal text-muted-foreground sm:hidden">
                      {fillTemplate(labels.minutes, { mins: String(s.durationMins) })}
                    </span>
                  ) : null}
                </th>
                <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                  {s.durationMins ? fillTemplate(labels.minutes, { mins: String(s.durationMins) }) : "—"}
                </td>
                <td className="px-4 py-3 text-right font-semibold whitespace-nowrap sm:px-6">{s.price ?? (s.fee !== undefined ? money(s.fee) : "")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {copy.note ? <p className="mt-4 text-sm text-muted-foreground">{copy.note}</p> : null}
    </Section>
  );
}
