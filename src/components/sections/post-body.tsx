import Link from "next/link";

import { Badge, Icon, Image, Section } from "@/components/primitives";
import type { Post, TeamMember, UiStrings } from "@/lib/schema";
import { teamPath } from "@/lib/routes";
import { fillTemplate } from "@/lib/template";

import type { SectionBaseProps } from "./types";

type PostBodyProps = SectionBaseProps & {
  post: Post;
  author?: TeamMember;
  labels: UiStrings["blog"] & { sample: string };
  locale: string;
  /** Medical notice under the article (compliance.medicalNotice). */
  notice?: string;
};

/** Blog article: meta line, cover photo and body blocks (p, h2, ul, tip) from data/posts.json. */
export function PostBody({ post, author, labels, locale, notice, tone, id }: PostBodyProps) {
  const date = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${post.date}T00:00:00Z`));
  return (
    <Section tone={tone} containerSize="narrow" aria-labelledby={id}>
      <article className="flex flex-col gap-6">
        <p id={id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          {author ? (
            <span>
              {labels.by}{" "}
              <Link href={teamPath(author.slug)} className="font-medium text-foreground hover:underline">
                {author.name}
              </Link>
            </span>
          ) : null}
          <span>
            {labels.published} <time dateTime={post.date}>{date}</time>
          </span>
          <span className="inline-flex items-center gap-1">
            <Icon name="clock" className="size-3.5" />
            {fillTemplate(labels.readTime, { mins: String(post.readMinutes) })}
          </span>
          {post.sample ? <Badge variant="secondary">{labels.sample}</Badge> : null}
        </p>
        {post.image ? <Image image={post.image} sizes="(min-width: 768px) 768px, 100vw" className="h-auto w-full rounded-2xl border" preload /> : null}
        <div className="flex flex-col gap-5 text-lg leading-relaxed">
          {post.body.map((block, i) => {
            switch (block.type) {
              case "h2":
                return (
                  <h2 key={i} className="mt-4 font-heading text-2xl font-bold">
                    {block.text}
                  </h2>
                );
              case "ul":
                return (
                  <ul key={i} className="grid gap-2 pl-1">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Icon name="circle-check" className="mt-1 size-5 text-success" />
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              case "tip":
                return (
                  <p key={i} className="flex gap-3 rounded-xl border-l-4 border-primary bg-accent p-4 text-base text-accent-foreground">
                    <Icon name="lightbulb" className="mt-0.5 size-5 text-primary" />
                    {block.text}
                  </p>
                );
              default:
                return (
                  <p key={i} className="text-muted-foreground">
                    {block.text}
                  </p>
                );
            }
          })}
        </div>
        <p className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">
          {labels.disclaimer}
          {notice ? ` ${notice}` : ""}
        </p>
        <Link href="/blog" className="inline-flex h-10 items-center gap-2 self-start font-medium text-primary hover:underline">
          <Icon name="arrow-right" className="size-4 rotate-180" />
          {labels.backToBlog}
        </Link>
      </article>
    </Section>
  );
}
