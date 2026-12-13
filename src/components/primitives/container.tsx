import type { ComponentProps, ElementType } from "react";

import { cn } from "@/lib/utils";

type ContainerProps<T extends ElementType = "div"> = {
  as?: T;
  /** default = site width from tokens; narrow = reading width (prose, forms). */
  size?: "default" | "narrow";
} & Omit<ComponentProps<T>, "as">;

export function Container<T extends ElementType = "div">({
  as,
  size = "default",
  className,
  ...props
}: ContainerProps<T>) {
  const Comp: ElementType = as ?? "div";
  return (
    <Comp
      className={cn("mx-auto w-full px-gutter", size === "narrow" ? "max-w-3xl" : "max-w-site", className)}
      {...props}
    />
  );
}
