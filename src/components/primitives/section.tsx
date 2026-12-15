import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { Container } from "./container";

type SectionProps = ComponentProps<"section"> & {
  /** Vertical rhythm from tokens.spacing.section / sectionSm. */
  size?: "default" | "sm" | "none";
  /** Background tone. */
  tone?: "default" | "surface" | "primary" | "band";
  /** Wrap children in a <Container>. Default true. */
  contained?: boolean;
  containerSize?: "default" | "narrow";
};

export function Section({
  size = "default",
  tone = "default",
  contained = true,
  containerSize = "default",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        size === "default" && "py-section",
        size === "sm" && "py-section-sm",
        tone === "surface" && "bg-surface",
        tone === "primary" && "bg-primary text-primary-foreground",
        tone === "band" && "bg-band text-band-foreground",
        className,
      )}
      {...props}
    >
      {contained ? <Container size={containerSize}>{children}</Container> : children}
    </section>
  );
}
