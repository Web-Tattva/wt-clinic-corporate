import { Section, SectionHeading } from "@/components/primitives";
import type { Post, SectionCopy } from "@/lib/schema";

import { PostGrid, type PostLabels } from "./post-grid";
import type { SectionBaseProps, ViewAllLink } from "./types";
import { ViewAll } from "./view-all";

type BlogSectionProps = SectionBaseProps & {
  /** Omit copy on the blog index (the page header is the heading). */
  copy?: SectionCopy;
  posts: Post[];
  labels: PostLabels;
  locale: string;
  viewAll?: ViewAllLink;
};

export function BlogSection({ copy, posts, labels, locale, viewAll, tone, id }: BlogSectionProps) {
  if (posts.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={copy ? id : undefined}>
      {copy ? <SectionHeading id={id} {...copy} /> : null}
      <PostGrid posts={posts} labels={labels} locale={locale} headingLevel={copy ? 3 : 2} />
      <ViewAll link={viewAll} />
    </Section>
  );
}
