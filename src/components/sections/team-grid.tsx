import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Badge, Button, Card, Grid, Icon, Image } from "@/components/primitives";
import { bookHref } from "@/lib/paths";
import { teamPath } from "@/lib/routes";
import type { TeamMember, UiStrings } from "@/lib/schema";
import { fillTemplate } from "@/lib/template";

type TeamGridProps = {
  team: TeamMember[];
  labels: UiStrings["team"] & { sample: string };
  headingLevel?: 2 | 3;
};

function initials(name: string) {
  return name
    .replace(/^(Dr\.?|Mr\.?|Ms\.?|Mrs\.?)\s+/i, "")
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

/** Staff cards (doctor / stylist / mechanic): photo, role, qualifications, experience, languages, profile + book buttons. */
export function TeamGrid({ team, labels, headingLevel = 3 }: TeamGridProps) {
  const Title = `h${headingLevel}` as const;
  return (
    <Grid cols={team.length === 4 ? 4 : 3}>
      {team.map((member) => (
        <Reveal key={member.slug} className="h-full">
          <Card className="h-full gap-0 overflow-hidden p-0">
            {member.image ? (
              <Image image={member.image} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] h-auto w-full object-cover" />
            ) : (
              <span aria-hidden="true" className="flex aspect-[4/3] items-center justify-center bg-accent font-heading text-4xl font-bold text-primary">
                {initials(member.name)}
              </span>
            )}
            <div className="flex flex-1 flex-col gap-2 p-5">
              <div className="flex items-start justify-between gap-2">
                <Title className="font-heading text-lg font-semibold">{member.name}</Title>
                {member.sample ? <Badge variant="secondary">{labels.sample}</Badge> : null}
              </div>
              <p className="text-sm font-medium text-highlight">{member.role}</p>
              {member.qualifications ? <p className="text-sm text-muted-foreground">{member.qualifications}</p> : null}
              <ul className="mt-1 grid gap-1 text-sm text-muted-foreground">
                {member.experienceYears !== undefined ? (
                  <li className="flex items-center gap-2">
                    <Icon name="award" className="size-4 text-primary" />
                    {fillTemplate(labels.experience, { years: String(member.experienceYears) })}
                  </li>
                ) : null}
                {member.languages.length ? (
                  <li className="flex items-center gap-2">
                    <Icon name="languages" className="size-4 text-primary" />
                    {member.languages.join(", ")}
                  </li>
                ) : null}
              </ul>
              <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
                <Button asChild variant="outline" className="h-10">
                  <Link href={teamPath(member.slug)}>{labels.viewProfile}</Link>
                </Button>
                {member.services.length ? (
                  <Button asChild className="h-10">
                    <Link href={bookHref({ service: member.services[0], staff: member.slug })} prefetch={false}>
                      {labels.book}
                    </Link>
                  </Button>
                ) : null}
              </div>
            </div>
          </Card>
        </Reveal>
      ))}
    </Grid>
  );
}
