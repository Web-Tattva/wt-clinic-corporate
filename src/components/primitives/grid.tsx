import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const COLS = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
} as const;

const GAP = {
  sm: "gap-4",
  md: "gap-6",
  lg: "gap-8 lg:gap-10",
} as const;

type GridProps = ComponentProps<"div"> & {
  /** Columns at the largest breakpoint; collapses responsively. */
  cols?: keyof typeof COLS;
  gap?: keyof typeof GAP;
};

export function Grid({ cols = 3, gap = "md", className, ...props }: GridProps) {
  return <div className={cn("grid", COLS[cols], GAP[gap], className)} {...props} />;
}
