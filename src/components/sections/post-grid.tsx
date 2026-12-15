import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Badge, Card, Grid, Icon, Image } from "@/components/primitives";
import { postPath } from "@/lib/routes";
import type { Post } from "@/lib/schema";
import { fillTemplate } from "@/lib/template";

export type PostLabels = { readMore: string; readTime: string; sample: string };

/** Blog post cards: photo, category, title, excerpt, date and reading time. */
export function PostGrid({ posts, labels, locale, headingLevel = 3 }: { posts: Post[]; labels: PostLabels; locale: string; headingLevel?: 2 | 3 }) {
  const Title = `h${headingLevel}` as const;
  const date = (iso: string) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
  return (
    <Grid cols={3}>
      {posts.map((post) => (
        <Reveal key={post.slug} className="h-full">
          <Card className="group relative h-full gap-0 overflow-hidden p-0 transition-shadow hover:shadow-lg">
            {post.image ? (
              <Image image={post.image} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[16/9] h-auto w-full object-cover" />
            ) : null}
            <div className="flex flex-1 flex-col gap-3 p-6">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-highlight uppercase">{post.category}</span>
                {post.sample ? <Badge variant="secondary">{labels.sample}</Badge> : null}
              </div>
              <Title className="font-heading text-lg font-semibold">
                <Link href={postPath(post.slug)} className="after:absolute after:inset-0 after:rounded-xl">
                  {post.title}
                </Link>
              </Title>
              <p className="text-sm text-muted-foreground">{post.excerpt}</p>
              <p className="mt-auto flex items-center gap-3 pt-2 text-xs text-muted-foreground">
                <time dateTime={post.date}>{date(post.date)}</time>
                <span className="inline-flex items-center gap-1">
                  <Icon name="clock" className="size-3.5" />
                  {fillTemplate(labels.readTime, { mins: String(post.readMinutes) })}
                </span>
              </p>
            </div>
          </Card>
        </Reveal>
      ))}
    </Grid>
  );
}
