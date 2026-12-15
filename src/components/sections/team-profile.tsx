import Link from "next/link";

import { Badge, Button, Heading, Icon, Image, Section } from "@/components/primitives";
import { bookHref } from "@/lib/paths";
import { servicePath } from "@/lib/routes";
import type { Service, Site, TeamMember } from "@/lib/schema";
import { scheduleRows } from "@/lib/site-utils";
import { fillTemplate } from "@/lib/template";

import type { SectionBaseProps } from "./types";

type TeamProfileProps = SectionBaseProps & {
  member: TeamMember;
  services: Service[];
  copy: Site["pages"]["team"]["profile"];
  site: Site;
};

/** Staff profile body: photo, facts, about text, services, weekly schedule and a booking box. */
export function TeamProfile({ member, services, copy, site, tone, id }: TeamProfileProps) {
  const { ui } = site;
  const t = ui.team;
  const offered = services.filter((s) => member.services.includes(s.slug));
  const facts: [string, string][] = [
    ...(member.qualifications ? [[t.qualifications, member.qualifications] as [string, string]] : []),
    ...(member.experienceYears !== undefined ? [[t.experienceLabel, fillTemplate(t.experience, { years: String(member.experienceYears) })] as [string, string]] : []),
    ...(member.specialities.length ? [[t.specialities, member.specialities.join(", ")] as [string, string]] : []),
    ...(member.languages.length ? [[t.languages, member.languages.join(", ")] as [string, string]] : []),
  ];
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-16">
        <div className="flex flex-col gap-8">
          <div className="grid gap-6 sm:grid-cols-[14rem_1fr] sm:items-start">
            {member.image ? (
              <Image image={member.image} sizes="(min-width: 640px) 224px, 100vw" className="aspect-[4/3] h-auto w-full rounded-2xl border object-cover sm:aspect-square" preload />
            ) : null}
            <dl className="grid gap-3">
              {facts.map(([k, v]) => (
                <div key={k} className="grid gap-0.5">
                  <dt className="text-sm text-muted-foreground">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
              {member.sample ? (
                <div>
                  <dt className="sr-only">{ui.sampleBadge}</dt>
                  <dd>
                    <Badge variant="secondary">{ui.sampleBadge}</Badge>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
          {member.about.length ? (
            <div className="flex flex-col gap-4">
              <Heading id={id} level={2} size="md">
                {copy.aboutTitle}
              </Heading>
              {member.about.map((p) => (
                <p key={p} className="text-lg text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
          ) : null}
          {offered.length ? (
            <div>
              <Heading level={2} size="md" className="mb-4">
                {t.services}
              </Heading>
              <ul className="flex flex-wrap gap-2">
                {offered.map((s) => (
                  <li key={s.slug}>
                    <Link href={servicePath(s.slug)} className="inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium hover:border-primary hover:text-primary">
                      <Icon name={s.icon} className="size-4 text-primary" />
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <Button asChild variant="ghost" className="self-start">
            <Link href="/team">
              <Icon name="arrow-right" className="size-4 rotate-180" />
              {t.backToTeam}
            </Link>
          </Button>
        </div>

        <aside className="flex h-fit flex-col gap-5 rounded-2xl border bg-card p-6 shadow-sm lg:sticky lg:top-[calc(var(--wt-header)+1.5rem)]">
          {member.schedule.length ? (
            <div>
              <h2 className="mb-2 flex items-center gap-2 font-heading text-lg font-semibold">
                <Icon name="calendar-clock" className="text-primary" />
                {copy.scheduleTitle}
              </h2>
              <ul className="grid gap-1 text-sm">
                {scheduleRows(member.schedule, ui).map((row) => (
                  <li key={row}>{row}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <div>
            <Heading level={2} size="md">
              {copy.ctaTitle}
            </Heading>
            {copy.ctaSubtitle ? <p className="mt-2 text-muted-foreground">{copy.ctaSubtitle}</p> : null}
          </div>
          {offered.length ? (
            <Button asChild className="h-12 text-base">
              <Link href={bookHref({ service: offered[0]!.slug, staff: member.slug })} prefetch={false}>
                <Icon name="calendar-check" className="size-5" />
                {t.book}
              </Link>
            </Button>
          ) : null}
        </aside>
      </div>
    </Section>
  );
}
