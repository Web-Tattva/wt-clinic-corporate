import Link from "next/link";

import { BrandIcon, Icon } from "@/components/primitives";
import { BOOK_PATH } from "@/lib/paths";

import { HideOnPath } from "./hide-on-path";

type StickyBookBarProps = {
  bookLabel: string;
  callLabel: string;
  telHref: string;
  whatsappHref: string;
  whatsappLabel: string;
};

/**
 * Sticky bottom bar on phones: a big "Book appointment" button plus Call and WhatsApp.
 * Hidden from md up (the sticky header carries the Book button there) and on the booking page itself.
 */
export function StickyBookBar({ bookLabel, callLabel, telHref, whatsappHref, whatsappLabel }: StickyBookBarProps) {
  return (
    <HideOnPath path={BOOK_PATH}>
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="grid h-16 grid-cols-[1fr_auto_auto] gap-2 p-2">
        <Link
          href={BOOK_PATH}
          prefetch={false}
          className="flex items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground"
        >
          <Icon name="calendar-check" className="size-5" />
          {bookLabel}
        </Link>
        <a href={telHref} aria-label={callLabel} className="flex w-12 items-center justify-center rounded-lg border font-semibold text-primary">
          <Icon name="phone" className="size-5" />
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={whatsappLabel}
          className="flex w-12 items-center justify-center rounded-lg bg-whatsapp text-whatsapp-foreground"
        >
          <BrandIcon name="whatsapp" className="size-5" />
        </a>
      </div>
    </div>
    </HideOnPath>
  );
}
