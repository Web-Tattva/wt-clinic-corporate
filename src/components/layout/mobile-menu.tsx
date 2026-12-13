"use client";

import { Menu } from "lucide-react";
import { useState } from "react";

import { Drawer } from "@/components/primitives/drawer";
import { SmartLink } from "@/components/primitives/smart-link";
import { Button } from "@/components/ui/button";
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

export function MobileMenu({ links, cta, title, openLabel, closeLabel, externalLabel, callLabel, telHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Drawer
      open={open}
      onOpenChange={setOpen}
      title={title}
      closeLabel={closeLabel}
      side="right"
      className="w-[85vw] max-w-sm"
      trigger={
        <Button variant="ghost" size="icon" className="size-10 lg:hidden" aria-label={openLabel}>
          <Menu className="size-6" aria-hidden="true" />
        </Button>
      }
    >
      <nav aria-label={title} className="flex flex-1 flex-col gap-6 px-4 pb-6">
        <NavLinks
          links={links}
          className="flex flex-col gap-1"
          linkClassName="block px-3 py-3 text-base"
          externalLabel={externalLabel}
          onNavigate={close}
        />
        <div className="mt-auto grid gap-3">
          <Button asChild size="lg" className="h-12">
            <SmartLink href={cta.href} externalLabel={externalLabel} onClick={close}>
              {cta.label}
            </SmartLink>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12">
            <a href={telHref}>{callLabel}</a>
          </Button>
        </div>
      </nav>
    </Drawer>
  );
}
