import type { LucideProps } from "lucide-react";
import type { SVGProps } from "react";

import { cn } from "@/lib/utils";

import { BRAND_ICONS, type BrandIconName } from "./brand-icons";
import type { IconName } from "./icon-names";
import { ICONS } from "./icon-registry";

type IconProps = Omit<LucideProps, "ref"> & {
  name: IconName;
  /** Accessible label. Omit for decorative icons (the default): they are hidden from screen readers. */
  label?: string;
};

/** Renders a curated lucide icon by key (see icon-names.ts). */
export function Icon({ name, label, className, ...props }: IconProps) {
  const Component = ICONS[name];
  return (
    <Component
      className={cn("size-5 shrink-0", className)}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      focusable="false"
      {...props}
    />
  );
}

type BrandIconProps = SVGProps<SVGSVGElement> & { name: BrandIconName; label?: string };

/** Renders a brand glyph (Facebook, WhatsApp...) in currentColor. */
export function BrandIcon({ name, label, className, ...props }: BrandIconProps) {
  const [viewBox, path] = BRAND_ICONS[name];
  return (
    <svg
      viewBox={viewBox}
      fill="currentColor"
      className={cn("size-5 shrink-0", className)}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      focusable="false"
      {...props}
    >
      <path d={path} />
    </svg>
  );
}

export type { BrandIconName, IconName };
