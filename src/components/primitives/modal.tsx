"use client";

import type { ReactNode } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type ModalProps = {
  /** Element that opens the modal (rendered with asChild, so pass a button). */
  trigger?: ReactNode;
  title: string;
  /** Screen-reader label for the close (X) button, e.g. ui.closeMenu. */
  closeLabel?: string;
  /** Visually hide the title (it stays available to screen readers). */
  hideTitle?: boolean;
  description?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children: ReactNode;
};

/** Accessible dialog (focus trap, Esc to close, scroll lock) built on shadcn/ui Dialog. */
export function Modal({
  trigger,
  title,
  closeLabel,
  hideTitle,
  description,
  open,
  onOpenChange,
  className,
  children,
}: ModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}
      <DialogContent closeLabel={closeLabel} className={className}>
        <DialogHeader className={cn(hideTitle && "sr-only")}>
          <DialogTitle>{title}</DialogTitle>
          {description ? <DialogDescription>{description}</DialogDescription> : null}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
