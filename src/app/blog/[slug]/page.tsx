import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/features/json-ld";
import { BlogSection } from "@/components/sections/blog-section";
import { PageHeader } from "@/components/sections/page-header";
import { PostBody } from "@/components/sections/post-body";
import { postLabels, SectionList, sharedSections } from "@/components/sections/registry";
import { getItem, getPosts, getSite } from "@/lib/data";
import { postPath, slugParams } from "@/lib/routes";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

/** Only slugs from data/posts.json exist; anything else is a 404. */
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getPosts();
  return slugParams(posts.map((p) => p.slug));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [site, post] = await Promise.all([getSite(), getItem("posts", slug)]);
  if (!post) return {};
  return pageMetadata(site, {
    title: post.seo?.title ?? post.title,
    description: post.seo?.description ?? post.excerpt,
    path: postPath(post.slug),
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const [site, post, posts, shared] = await Promise.all([getSite(), getItem("posts", slug), getPosts(), sharedSections()]);
  if (!post) notFound();

  const author = post.author ? await getItem("team", post.author) : undefined;
  const { ui } = site;
  const page = site.pages.blog;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.header.title, path: "/blog" },
    { name: post.title, path: postPath(post.slug) },
  ];
  const related = [...posts.filter((p) => p.slug !== post.slug && p.category === post.category), ...posts.filter((p) => p.slug !== post.slug && p.category !== post.category)].slice(0, 3);

  return (
    <>
      <PageHeader title={post.title} subtitle={post.excerpt} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />
      <SectionList
        order={page.post.sections}
        sections={{
          ...shared,
          postBody: (ctx) => (
            <PostBody
              {...ctx}
              post={post}
              author={author}
              labels={{ ...ui.blog, sample: ui.sampleBadge }}
              locale={site.locale}
              notice={site.compliance.medicalNotice}
            />
          ),
          relatedPosts: (ctx) => (
            <BlogSection {...ctx} copy={{ title: page.post.relatedTitle }} posts={related} labels={postLabels(site)} locale={site.locale} />
          ),
        }}
      />
      <JsonLd data={[breadcrumbJsonLd(site, crumbs), ...(post.sample ? [] : [articleJsonLd(site, post, author)])]} />
    </>
  );
}
