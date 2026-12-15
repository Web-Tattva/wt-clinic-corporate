"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { normalizePath } from "@/lib/paths";

/** Renders children except on the given path. Children stay server components. */
export function HideOnPath({ path, children }: { path: string; children: ReactNode }) {
  const pathname = usePathname();
  return normalizePath(pathname) === path ? null : <>{children}</>;
}
