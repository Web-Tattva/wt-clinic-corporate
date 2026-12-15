"use client";

import { fill, formatTime, openStatus } from "@/lib/booking";
import type { Day, Hours, UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

import { useZonedNow } from "./use-zoned-now";

type OpenNowProps = {
  hours: Hours[];
  timeZone: string;
  locale: string;
  labels: UiStrings["openNow"];
  days: Record<Day, string>;
  className?: string;
};

/**
 * "Open now · Closes at 1:30 pm" / "Closed · Opens Mon at 9:00 am".
 * Worked out in the browser in the business time zone (static pages have no "now").
 * The server renders a neutral line of the same height, so nothing shifts.
 */
export function OpenNow({ hours, timeZone, locale, labels, days, className }: OpenNowProps) {
  const now = useZonedNow(timeZone);
  const status = now ? openStatus(hours, now) : null;

  let dot = "bg-muted-foreground/40";
  let head = labels.checking;
  let detail = "";
  if (now && status?.open) {
    dot = "bg-success";
    head = labels.open;
    detail = fill(labels.closesAt, { time: formatTime(status.closesAt, locale) });
  } else if (now) {
    dot = "bg-destructive";
    head = labels.closed;
    if (status && !status.open) {
      const time = formatTime(status.opensAt, locale);
      detail = status.offset === 0 ? fill(labels.opensToday, { time }) : fill(labels.opensOn, { day: days[status.day], time });
    }
  }

  return (
    <p className={cn("flex min-h-6 items-center gap-2 text-sm", className)} aria-live="polite">
      <span className="relative flex size-2.5 shrink-0">
        {now && status?.open ? <span className="absolute inset-0 animate-ping rounded-full bg-success opacity-60 motion-reduce:hidden" /> : null}
        <span className={cn("relative size-2.5 rounded-full", dot)} />
      </span>
      <span className="font-semibold">{head}</span>
      {detail ? <span className="text-muted-foreground">· {detail}</span> : null}
    </p>
  );
}
