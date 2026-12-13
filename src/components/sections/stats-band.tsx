import { Reveal } from "@/components/motion/reveal";
import type { Stat } from "@/lib/schema";

export function StatsBand({ stats, title }: { stats: Stat[]; title: string }) {
  return (
    <div>
      <h2 className="sr-only">{title}</h2>
      <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.06} className="flex flex-col-reverse items-center gap-1 text-center">
            <dt className="text-sm opacity-90">{stat.label}</dt>
            <dd className="font-heading text-3xl font-extrabold sm:text-4xl">{stat.value}</dd>
          </Reveal>
        ))}
      </dl>
    </div>
  );
}
