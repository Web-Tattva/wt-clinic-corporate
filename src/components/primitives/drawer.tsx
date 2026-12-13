"use client";

import type { ReactNode } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type DrawerProps = {
  trigger?: ReactNode;
  title: string;
  /** Screen-reader label for the close (X) button, e.g. ui.closeMenu. */
  closeLabel?: string;
  hideTitle?: boolean;
  description?: string;
  side?: "left" | "right" | "top" | "bottom";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children: ReactNode;
};

/** Slide-in panel (mobile menu, filters) built on shadcn/ui Sheet. */
export function Drawer({
  trigger,
  title,
  closeLabel,
  hideTitle,
  description,
  side = "right",
  open,
  onOpenChange,
  className,
  children,
}: DrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      {trigger ? <SheetTrigger asChild>{trigger}</SheetTrigger> : null}
      <SheetContent closeLabel={closeLabel} side={side} className={className}>
        <SheetHeader className={cn(hideTitle && "sr-only")}>
          <SheetTitle>{title}</SheetTitle>
          {description ? <SheetDescription>{description}</SheetDescription> : null}
        </SheetHeader>
        {children}
      </SheetContent>
    </Sheet>
  );
}
