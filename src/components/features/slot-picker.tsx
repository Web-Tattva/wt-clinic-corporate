"use client";

import { cn } from "@/lib/utils";
import { fill, formatDate, formatTime, toMinutes, type Slot } from "@/lib/booking";
import type { Availability, Day, UiStrings } from "@/lib/schema";

export type PickerDay = { date: string; day: Day; offset: number; free: number; hasHours: boolean };

type SlotPickerProps = {
  days: PickerDay[];
  date: string;
  onDate: (date: string) => void;
  slots: Slot[];
  time: string;
  onTime: (time: string) => void;
  periods: Availability["periods"];
  locale: string;
  labels: Pick<
    UiStrings["booking"],
    "dateLegend" | "timeLegend" | "today" | "tomorrow" | "closedDay" | "fullDay" | "noSlots" | "slotsFree" | "periods" | "slotTaken"
  >;
  daysShort: Record<Day, string>;
  /** Error text for the time field (from the form). */
  error?: string;
};

/**
 * Reusable slot picker: a scrollable strip of dates (with free-slot counts) and the times
 * for the chosen date grouped into morning / afternoon / evening. Radio inputs underneath,
 * so it works with keyboard and screen readers. Taken slots are shown struck through.
 */
export function SlotPicker({ days, date, onDate, slots, time, onTime, periods, locale, labels, daysShort, error }: SlotPickerProps) {
  const groups = [
    { key: "morning", label: labels.periods.morning, items: slots.filter((s) => toMinutes(s.time) < toMinutes(periods.afternoon)) },
    {
      key: "afternoon",
      label: labels.periods.afternoon,
      items: slots.filter((s) => toMinutes(s.time) >= toMinutes(periods.afternoon) && toMinutes(s.time) < toMinutes(periods.evening)),
    },
    { key: "evening", label: labels.periods.evening, items: slots.filter((s) => toMinutes(s.time) >= toMinutes(periods.evening)) },
  ].filter((g) => g.items.length > 0);
  const anyFree = slots.some((s) => s.free);

  return (
    <div className="grid gap-6">
      <fieldset className="min-w-0">
        <legend className="mb-3 text-sm font-medium">{labels.dateLegend}</legend>
        <div className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2">
          {days.map((d) => {
            const disabled = d.free === 0;
            const top = d.offset === 0 ? labels.today : d.offset === 1 ? labels.tomorrow : daysShort[d.day];
            return (
              <label
                key={d.date}
                className={cn(
                  "flex w-[4.5rem] shrink-0 snap-start cursor-pointer flex-col items-center gap-0.5 rounded-xl border px-1 py-2.5 text-center transition-colors",
                  "has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                  disabled && "cursor-not-allowed bg-muted text-muted-foreground opacity-70",
                )}
              >
                <input
                  type="radio"
                  name="slot-date"
                  value={d.date}
                  checked={date === d.date}
                  disabled={disabled}
                  onChange={() => onDate(d.date)}
                  className="sr-only"
                />
                <span className="text-xs font-medium">{top}</span>
                <span className="font-heading text-lg font-bold">{formatDate(d.date, locale, { day: "numeric" })}</span>
                <span className="text-[0.7rem] leading-tight opacity-80">
                  {d.hasHours ? (d.free > 0 ? fill(labels.slotsFree, { count: d.free }) : labels.fullDay) : labels.closedDay}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="min-w-0" aria-invalid={error ? true : undefined}>
        <legend className="mb-3 text-sm font-medium">
          {labels.timeLegend}
          {date ? <span className="font-normal text-muted-foreground"> · {formatDate(date, locale, { weekday: "long", day: "numeric", month: "long" })}</span> : null}
        </legend>
        {!anyFree ? (
          <p className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">{labels.noSlots}</p>
        ) : (
          <div className="grid gap-5">
            {groups.map((group) => (
              <div key={group.key}>
                <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">{group.label}</p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">
                  {group.items.map((slot) => {
                    const label = formatTime(slot.time, locale);
                    return (
                      <label
                        key={slot.time}
                        className={cn(
                          "flex h-11 items-center justify-center rounded-lg border text-sm font-medium transition-colors",
                          slot.free
                            ? "cursor-pointer hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
                            : "cursor-not-allowed bg-muted text-muted-foreground line-through",
                        )}
                      >
                        <input
                          type="radio"
                          name="slot-time"
                          value={slot.time}
                          checked={time === slot.time}
                          disabled={!slot.free}
                          onChange={() => onTime(slot.time)}
                          aria-label={slot.free ? label : fill(labels.slotTaken, { time: label })}
                          className="sr-only"
                        />
                        {label}
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
        {error ? (
          <p className="mt-2 text-sm font-medium text-destructive" role="alert">
            {error}
          </p>
        ) : null}
      </fieldset>
    </div>
  );
}
