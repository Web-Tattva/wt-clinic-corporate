import { BrandIcon } from "@/components/primitives";
import { cn } from "@/lib/utils";

type WhatsAppButtonProps = {
  href: string;
  label: string;
  /** Hide below md when the mobile call bar (which has its own WhatsApp button) is shown. */
  hideOnMobile: boolean;
};

/** Floating WhatsApp button with a prefilled message (see site.json contact.whatsappMessage). */
export function WhatsAppButton({ href, label, hideOnMobile }: WhatsAppButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className={cn(
        "fixed right-4 bottom-4 z-40 size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg transition-transform hover:scale-105 focus-visible:scale-105",
        hideOnMobile ? "hidden md:flex" : "flex",
      )}
    >
      <BrandIcon name="whatsapp" className="size-7" />
    </a>
  );
}
