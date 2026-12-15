"use client";

import { Menu, X } from "lucide-react";

import { SmartLink } from "@/components/primitives/smart-link";
import type { Link as LinkData } from "@/lib/schema";

import { NavLinks } from "./nav-links";

type MobileMenuProps = {
  links: LinkData[];
  cta: LinkData;
  title: string;
  openLabel: string;
  closeLabel: string;
  externalLabel: string;
  callLabel: string;
  telHref: string;
};

const MENU_ID = "mobile-menu";

/**
 * Slide-in mobile menu on the native HTML Popover API: opening, closing, light dismiss and
 * the Escape key need no JavaScript, and no dialog library ships to the browser.
 * The only script closes the panel after a client-side navigation.
 */
export function MobileMenu({ links, cta, title, openLabel, closeLabel, externalLabel, callLabel, telHref }: MobileMenuProps) {
  const close = () => document.getElementById(MENU_ID)?.hidePopover();

  return (
    <>
      <button
        type="button"
        popoverTarget={MENU_ID}
        className="inline-flex size-10 items-center justify-center rounded-md hover:bg-accent lg:hidden"
        aria-label={openLabel}
      >
        <Menu className="size-6" aria-hidden="true" />
      </button>
      <div
        id={MENU_ID}
        popover="auto"
        aria-label={title}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[85vw] max-w-sm translate-x-full flex-col border-l bg-background p-0 text-foreground shadow-lg transition-[translate,display,overlay] transition-discrete duration-300 ease-brand backdrop:bg-foreground/40 open:flex open:translate-x-0 starting:open:translate-x-full"
      >
        <div className="flex h-header items-center justify-between px-4">
          <p className="font-heading text-lg font-semibold">{title}</p>
          <button
            type="button"
            popoverTarget={MENU_ID}
            popoverTargetAction="hide"
            className="inline-flex size-10 items-center justify-center rounded-md hover:bg-accent"
            aria-label={closeLabel}
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label={title} className="flex flex-1 flex-col gap-6 overflow-y-auto px-4 pb-6">
          <NavLinks
            links={links}
            className="flex flex-col gap-1"
            linkClassName="block px-3 py-3 text-base"
            externalLabel={externalLabel}
            onNavigate={close}
          />
          <div className="mt-auto grid gap-3">
            <SmartLink
              href={cta.href}
              externalLabel={externalLabel}
              onClick={close}
              className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 font-medium text-primary-foreground hover:bg-primary/90"
            >
              {cta.label}
            </SmartLink>
            <a href={telHref} className="inline-flex h-12 items-center justify-center rounded-md border px-6 font-medium hover:bg-accent">
              {callLabel}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
