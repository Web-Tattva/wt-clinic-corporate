import type { Metadata } from "next";

import { JsonLd } from "@/components/features/json-ld";
import { BlogSection } from "@/components/sections/blog-section";
import { PageHeader } from "@/components/sections/page-header";
import { postLabels, SectionList, sharedSections } from "@/components/sections/registry";
import { getPosts, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const PATH = "/blog";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.blog;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function BlogPage() {
  const [site, posts, shared] = await Promise.all([getSite(), getPosts(), sharedSections()]);
  const { ui } = site;
  const page = site.pages.blog;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.header.title, path: PATH },
  ];

  return (
    <>
      <PageHeader {...page.header} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          postList: (ctx) => <BlogSection {...ctx} posts={posts} labels={postLabels(site)} locale={site.locale} />,
        }}
      />
      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
