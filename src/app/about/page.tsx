import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { Reveal } from "@/components/motion/reveal";
import { Heading, Image, Section, SectionHeading } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { StatsBand } from "@/components/sections/stats-band";
import { TeamGrid } from "@/components/sections/team-grid";
import { ValuesGrid } from "@/components/sections/values-grid";
import { getSite, getStats, getTeam } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/about";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.about;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function AboutPage() {
  const [site, team, stats] = await Promise.all([getSite(), getTeam(), getStats()]);
  const { ui } = site;
  const page = site.pages.about;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.header.title, path: PATH },
  ];

  return (
    <>
      <PageHeader {...page.header} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />

      <Section aria-labelledby="about-story">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="flex flex-col gap-4">
            <Heading id="about-story">{page.story.title}</Heading>
            {page.story.paragraphs.map((p) => (
              <p key={p} className="text-lg text-muted-foreground">
                {p}
              </p>
            ))}
          </Reveal>
          {page.story.image ? (
            <Reveal delay={0.1}>
              <Image
                image={page.story.image}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full rounded-2xl border shadow-md"
              />
            </Reveal>
          ) : null}
        </div>
      </Section>

      {page.values.items.length > 0 ? (
        <Section tone="surface" aria-labelledby="about-values">
          <SectionHeading id="about-values" eyebrow={page.values.eyebrow} title={page.values.title} subtitle={page.values.subtitle} />
          <ValuesGrid items={page.values.items} />
        </Section>
      ) : null}

      {stats.length > 0 ? (
        <Section tone="primary" size="sm">
          <StatsBand stats={stats} title={page.stats.title} />
        </Section>
      ) : null}

      {team.length > 0 ? (
        <Section aria-labelledby="about-team">
          <SectionHeading id="about-team" {...page.team} />
          <TeamGrid team={team} sampleLabel={ui.sampleBadge} />
        </Section>
      ) : null}

      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
