import { Container, Icon } from "@/components/primitives";

type EmergencyBarProps = {
  label: string;
  message: string;
  callLabel: string;
  phone: string;
  telHref: string;
};

/**
 * Thin "emergency? call now" strip above the header (site.json features.emergencyBar,
 * copy in site.json emergency). Static, not sticky: the sticky header and the mobile
 * call bar already keep a call button in reach.
 */
export function EmergencyBar({ label, message, callLabel, phone, telHref }: EmergencyBarProps) {
  return (
    <div className="bg-emergency text-sm text-emergency-foreground">
      <Container className="flex min-h-10 items-center justify-between gap-3 py-1.5">
        <p className="flex min-w-0 items-center gap-2">
          <Icon name="siren" className="size-4" />
          <strong className="truncate font-semibold">{label}</strong>
          <span className="hidden truncate opacity-95 md:inline">{message}</span>
        </p>
        <a href={telHref} className="inline-flex min-h-10 shrink-0 items-center gap-1.5 font-semibold underline-offset-4 hover:underline">
          <Icon name="phone" className="size-4" />
          <span className="sm:hidden">{callLabel}</span>
          <span className="hidden sm:inline">
            {callLabel}: {phone}
          </span>
        </a>
      </Container>
    </div>
  );
}
