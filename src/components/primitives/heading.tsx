import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const SIZES = {
  display: "text-4xl leading-[1.1] font-extrabold sm:text-5xl lg:text-6xl",
  xl: "text-3xl leading-tight font-bold sm:text-4xl",
  lg: "text-2xl leading-tight font-bold sm:text-3xl",
  md: "text-xl leading-snug font-semibold",
  sm: "text-lg leading-snug font-semibold",
} as const;

type Level = 1 | 2 | 3 | 4;

type HeadingProps = ComponentProps<"h2"> & {
  /** Semantic level (h1-h4). Keep one h1 per page. */
  level?: Level;
  /** Visual size, independent of the level. */
  size?: keyof typeof SIZES;
};

const DEFAULT_SIZE: Record<Level, keyof typeof SIZES> = { 1: "display", 2: "xl", 3: "md", 4: "sm" };

export function Heading({ level = 2, size, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return <Tag className={cn(SIZES[size ?? DEFAULT_SIZE[level]], className)} {...props} />;
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  level?: Level;
  align?: "left" | "center";
  /** id for the heading, so a <section aria-labelledby> can point at it. */
  id?: string;
  className?: string;
};

/** Eyebrow + title + subtitle block used at the top of sections. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  level = 2,
  align = "center",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 flex max-w-2xl flex-col gap-3 lg:mb-12",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="text-sm font-semibold tracking-wider text-highlight uppercase">{eyebrow}</p>
      ) : null}
      <Heading level={level} id={id}>
        {title}
      </Heading>
      {subtitle ? <p className="text-lg text-muted-foreground">{subtitle}</p> : null}
    </div>
  );
}
