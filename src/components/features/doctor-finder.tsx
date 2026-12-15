"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { Badge, Button, Card, Grid, Icon, Image } from "@/components/primitives";
import { Input } from "@/components/ui/input";
import { bookHref } from "@/lib/paths";
import { teamPath } from "@/lib/routes";
import type { TeamMember, UiStrings } from "@/lib/schema";
import { fillTemplate } from "@/lib/template";
import { cn } from "@/lib/utils";

type DepartmentOption = { slug: string; title: string };

type DoctorFinderProps = {
  team: TeamMember[];
  departments: DepartmentOption[];
  labels: UiStrings["team"] & { sample: string };
  /** Optional cap when no filter/search is active (e.g. home page preview). */
  limit?: number;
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

/**
 * Interactive Doctor / Specialist Finder: filter by department and search by name,
 * role, qualifications or speciality.
 */
export function DoctorFinder({ team, departments, labels, limit, headingLevel = 3 }: DoctorFinderProps) {
  const [query, setQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState<string>("all");
  const Title = `h${headingLevel}` as const;

  const activeDepartments = useMemo(() => {
    const usedSlugs = new Set(team.flatMap((m) => m.services));
    return departments.filter((d) => usedSlugs.has(d.slug));
  }, [departments, team]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = team.filter((member) => {
      if (selectedDept !== "all" && !member.services.includes(selectedDept)) return false;
      if (!q) return true;
      const haystack = [
        member.name,
        member.role,
        member.qualifications ?? "",
        ...member.specialities,
        ...member.languages,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
    if (limit && !q && selectedDept === "all") return list.slice(0, limit);
    return list;
  }, [team, selectedDept, query, limit]);

  const isFiltered = query.trim().length > 0 || selectedDept !== "all";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-lg border bg-card p-4 shadow-sm sm:p-5">
        <div className="relative">
          <Icon
            name="search"
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.finder.searchPlaceholder}
            aria-label={labels.finder.searchPlaceholder}
            className="h-11 pl-10"
          />
        </div>

        {activeDepartments.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={labels.finder.departmentLabel}>
            <button
              type="button"
              onClick={() => setSelectedDept("all")}
              aria-pressed={selectedDept === "all"}
              className={cn(
                "inline-flex min-h-10 items-center rounded-md border px-3.5 text-sm font-medium transition-colors",
                selectedDept === "all"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-background text-foreground hover:bg-accent",
              )}
            >
              {labels.finder.allDepartments}
            </button>
            {activeDepartments.map((dept) => (
              <button
                key={dept.slug}
                type="button"
                onClick={() => setSelectedDept(dept.slug)}
                aria-pressed={selectedDept === dept.slug}
                className={cn(
                  "inline-flex min-h-10 items-center rounded-md border px-3.5 text-sm font-medium transition-colors",
                  selectedDept === dept.slug
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-background text-foreground hover:bg-accent",
                )}
              >
                {dept.title}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border bg-card p-8 text-center">
          <p className="text-muted-foreground">{labels.finder.noResults}</p>
          {isFiltered ? (
            <Button
              type="button"
              variant="outline"
              className="h-10"
              onClick={() => {
                setQuery("");
                setSelectedDept("all");
              }}
            >
              {labels.finder.clearFilters}
            </Button>
          ) : null}
        </div>
      ) : (
        <Grid cols={filtered.length === 4 ? 4 : 3}>
          {filtered.map((member) => (
            <Card key={member.slug} className="h-full gap-0 overflow-hidden p-0">
              {member.image ? (
                <Image
                  image={member.image}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/3] h-auto w-full object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex aspect-[4/3] items-center justify-center bg-accent font-heading text-4xl font-bold text-primary"
                >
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
          ))}
        </Grid>
      )}
    </div>
  );
}
