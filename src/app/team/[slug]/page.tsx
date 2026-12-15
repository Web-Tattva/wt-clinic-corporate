import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/features/json-ld";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { TeamProfile } from "@/components/sections/team-profile";
import { getItem, getServices, getSite, getTeam } from "@/lib/data";
import { slugParams, teamPath } from "@/lib/routes";
import { breadcrumbJsonLd, personJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

/** Only slugs from data/team.json exist; anything else is a 404. */
export const dynamicParams = false;

export async function generateStaticParams() {
  const team = await getTeam();
  return slugParams(team.map((m) => m.slug));
}

export async function generateMetadata({ params }: PageProps<"/team/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [site, member] = await Promise.all([getSite(), getItem("team", slug)]);
  if (!member) return {};
  return pageMetadata(site, {
    title: `${member.name}, ${member.role}`,
    description: member.bio ?? `${member.name}, ${member.role}${member.qualifications ? ` (${member.qualifications})` : ""}.`,
    path: teamPath(member.slug),
  });
}

export default async function TeamMemberPage({ params }: PageProps<"/team/[slug]">) {
  const { slug } = await params;
  const [site, member, services] = await Promise.all([getSite(), getItem("team", slug), getServices()]);
  if (!member) notFound();

  const shared = await sharedSections({ staff: member });
  const { ui } = site;
  const page = site.pages.team;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.header.title, path: "/team" },
    { name: member.name, path: teamPath(member.slug) },
  ];

  return (
    <>
      <PageHeader title={member.name} subtitle={member.role} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <SectionList
        order={page.profile.sections}
        sections={{
          ...shared,
          profile: (ctx) => <TeamProfile {...ctx} member={member} services={services} copy={page.profile} site={site} />,
        }}
      />
      <JsonLd data={[breadcrumbJsonLd(site, crumbs), ...(member.sample ? [] : [personJsonLd(site, member)])]} />
    </>
  );
}
