import { BrandIcon, Icon } from "@/components/primitives";

type MobileCallBarProps = {
  telHref: string;
  whatsappHref: string;
  callLabel: string;
  whatsappLabel: string;
};

/** Sticky bottom bar on phones: one-tap Call and WhatsApp. Hidden from md up. */
export function MobileCallBar({ telHref, whatsappHref, callLabel, whatsappLabel }: MobileCallBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="grid h-16 grid-cols-2 gap-2 p-2">
        <a
          href={telHref}
          className="flex items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground"
        >
          <Icon name="phone" className="size-5" />
          {callLabel}
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-lg bg-whatsapp font-semibold text-whatsapp-foreground"
        >
          <BrandIcon name="whatsapp" className="size-5" />
          {whatsappLabel}
        </a>
      </div>
    </div>
  );
}
