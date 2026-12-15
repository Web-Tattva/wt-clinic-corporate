import { DoctorFinder } from "@/components/features/doctor-finder";
import { Section, SectionHeading } from "@/components/primitives";
import type { SectionCopy, TeamMember, UiStrings } from "@/lib/schema";

import { TeamGrid } from "./team-grid";
import type { SectionBaseProps, ViewAllLink } from "./types";
import { ViewAll } from "./view-all";

type DepartmentOption = { slug: string; title: string };

type TeamSectionProps = SectionBaseProps & {
  copy: SectionCopy;
  team: TeamMember[];
  labels: UiStrings["team"] & { sample: string };
  departments?: DepartmentOption[];
  limit?: number;
  viewAll?: ViewAllLink;
};

export function TeamSection({ copy, team, labels, departments, limit, viewAll, tone, id }: TeamSectionProps) {
  if (team.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <SectionHeading id={id} {...copy} />
      {departments ? (
        <DoctorFinder team={team} departments={departments} labels={labels} limit={limit} />
      ) : (
        <TeamGrid team={limit ? team.slice(0, limit) : team} labels={labels} />
      )}
      <ViewAll link={viewAll} />
    </Section>
  );
}
