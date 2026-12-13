import { Reveal } from "@/components/motion/reveal";
import { Badge, Card, Grid, Image } from "@/components/primitives";
import type { TeamMember } from "@/lib/schema";

export function TeamGrid({ team, sampleLabel }: { team: TeamMember[]; sampleLabel: string }) {
  return (
    <Grid cols={3}>
      {team.map((member, i) => (
        <Reveal key={member.name} delay={i * 0.06} className="h-full">
          <Card className="h-full items-center gap-3 p-6 text-center">
            {member.image ? (
              <Image image={member.image} sizes="96px" className="size-24 rounded-full object-cover" />
            ) : (
              <span
                aria-hidden="true"
                className="flex size-24 items-center justify-center rounded-full bg-accent font-heading text-2xl font-bold text-primary"
              >
                {member.name
                  .split(/\s+/)
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </span>
            )}
            <h3 className="font-heading text-lg font-semibold">{member.name}</h3>
            <p className="text-sm font-medium text-highlight">{member.role}</p>
            {member.bio ? <p className="text-sm text-muted-foreground">{member.bio}</p> : null}
            {member.sample ? <Badge variant="secondary">{sampleLabel}</Badge> : null}
          </Card>
        </Reveal>
      ))}
    </Grid>
  );
}
