import { CountUp } from "@/components/features/count-up";
import { Icon } from "@/components/primitives";
import type { Stat } from "@/lib/schema";

/** Grid of animated counters for the band-coloured stats section. */
export function StatsBand({ stats, locale, sampleLabel }: { stats: Stat[]; locale: string; sampleLabel: string }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-band-foreground/15 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse gap-1 bg-band p-5 sm:p-7">
          <dt className="flex flex-col gap-1">
            <span className="text-sm font-semibold sm:text-base">{stat.label}</span>
            {stat.detail ? <span className="text-xs text-band-muted sm:text-sm">{stat.detail}</span> : null}
            {stat.sample ? (
              <span className="mt-1 w-fit rounded-sm border border-band-foreground/25 px-1.5 text-[0.7rem] text-band-muted">
                {sampleLabel}
              </span>
            ) : null}
          </dt>
          <dd className="flex items-center gap-3">
            {stat.icon ? <Icon name={stat.icon} className="hidden size-6 text-band-accent sm:block" /> : null}
            <CountUp
              value={stat.value}
              decimals={stat.decimals}
              prefix={stat.prefix}
              suffix={stat.suffix}
              locale={locale}
              className="font-heading text-3xl font-bold tracking-tight text-band-accent sm:text-5xl"
            />
          </dd>
        </div>
      ))}
    </dl>
  );
}
