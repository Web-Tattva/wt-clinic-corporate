import { Reveal } from "@/components/motion/reveal";
import { Heading, Image, Section } from "@/components/primitives";
import type { Site } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

/** About page story: title, paragraphs and an optional image. */
export function StorySection({ story, tone, id }: SectionBaseProps & { story: Site["pages"]["about"]["story"] }) {
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-4">
          <Heading id={id}>{story.title}</Heading>
          {story.paragraphs.map((p) => (
            <p key={p} className="text-lg text-muted-foreground">
              {p}
            </p>
          ))}
        </div>
        {story.image ? (
          <Reveal>
            <Image image={story.image} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full rounded-2xl border shadow-md" />
          </Reveal>
        ) : null}
      </div>
    </Section>
  );
}
