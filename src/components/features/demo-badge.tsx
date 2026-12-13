import { cn } from "@/lib/utils";

type DemoBadgeProps = {
  label: string;
  href: string;
  externalLabel: string;
  /** Sit above the mobile call bar on phones. */
  aboveCallBar: boolean;
};

/** "Demo website by Web Tattva" pill. Toggle with site.json demoBadge.enabled. */
export function DemoBadge({ label, href, externalLabel, aboveCallBar }: DemoBadgeProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed left-3 z-30 rounded-full border bg-background px-3 py-1.5 text-xs font-medium text-foreground shadow-md transition-colors hover:bg-accent",
        aboveCallBar ? "bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-3" : "bottom-3",
      )}
    >
      {label}
      <span className="sr-only"> {externalLabel}</span>
    </a>
  );
}
