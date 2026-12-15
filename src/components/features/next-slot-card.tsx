"use client";

import { CalendarClock } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";

import { fill, formatDate, formatTime, nextFreeSlot, type StaffSchedule } from "@/lib/booking";
import { bookHref } from "@/lib/paths";
import type { Availability, Day, Hours, UiStrings } from "@/lib/schema";

import { OpenNow } from "./open-now";
import { useZonedNow } from "./use-zoned-now";

type NextSlotCardProps = {
  services: { slug: string; title: string; durationMins: number }[];
  staff: StaffSchedule[];
  rules: Availability;
  hours: Hours[];
  timeZone: string;
  locale: string;
  days: Record<Day, string>;
  labels: {
    openNow: UiStrings["openNow"];
    nextSlot: UiStrings["booking"]["nextSlot"];
    today: string;
    tomorrow: string;
    service: string;
    seeAllTimes: string;
  };
};

/**
 * The signature moment: open-now status and the next free slot for a service, with a
 * one-tap "Book this slot" that carries service, staff, date and time into /book.
 * Computed in the browser (mock availability, business time zone); the server renders
 * the same box with a neutral "checking" line, so there is no layout shift.
 */
export function NextSlotCard({ services, staff, rules, hours, timeZone, locale, days, labels }: NextSlotCardProps) {
  const id = useId();
  const [service, setService] = useState(services[0]?.slug ?? "");
  const now = useZonedNow(timeZone);
  const current = services.find((s) => s.slug === service);
  const people = staff.filter((s) => s.services.includes(service));
  const slot = now && current ? nextFreeSlot({ staff: people, durationMins: current.durationMins, rules, now }) : null;
  const who = slot ? staff.find((s) => s.slug === slot.staff)?.name : undefined;

  const when = slot
    ? `${slot.offset === 0 ? labels.today : slot.offset === 1 ? labels.tomorrow : formatDate(slot.date, locale)}, ${formatTime(slot.time, locale)}`
    : now
      ? labels.nextSlot.none
      : labels.nextSlot.checking;

  return (
    <div className="flex flex-col gap-5 rounded-2xl border bg-card p-5 shadow-lg sm:p-6">
      <OpenNow hours={hours} timeZone={timeZone} locale={locale} labels={labels.openNow} days={days} />

      <div className="grid gap-2">
        <label htmlFor={`${id}-service`} className="text-sm font-medium">
          {labels.service}
        </label>
        <select
          id={`${id}-service`}
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="h-11 w-full rounded-md border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-start gap-3 rounded-xl bg-accent p-4" aria-live="polite">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background text-primary">
          <CalendarClock className="size-5" aria-hidden="true" />
        </span>
        <div className="min-h-[3.25rem]">
          <p className="text-sm text-accent-foreground">{labels.nextSlot.title}</p>
          <p className="font-heading text-xl font-bold">{when}</p>
          {who ? <p className="text-sm text-muted-foreground">{fill(labels.nextSlot.with, { staff: who })}</p> : null}
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <Link
          href={slot ? bookHref({ service, staff: slot.staff, date: slot.date, time: slot.time }) : bookHref({ service })}
          prefetch={false}
          className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-4 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {labels.nextSlot.book}
        </Link>
        <Link
          href={bookHref({ service })}
          prefetch={false}
          className="inline-flex h-12 items-center justify-center rounded-md border bg-background px-4 font-medium transition-colors hover:bg-accent"
        >
          {labels.seeAllTimes}
        </Link>
      </div>
    </div>
  );
}
