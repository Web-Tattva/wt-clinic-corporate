/**
 * Mock availability and slot maths for the booking flow, the hero "next available slot"
 * card and the "Open now" widget. Client-safe: type-only imports, no data access.
 *
 * Everything works in the BUSINESS time zone (site.json contact.timeZone), not the
 * visitor's, so a visitor abroad still sees clinic times.
 *
 * Availability is a mock: a slot is free when the staff member works then, it is not a
 * holiday, it is far enough in the future, and a deterministic hash of
 * staff+date+time is above `busyRate`. A backend can replace `slotsFor()` with real data
 * while keeping its return type.
 */
import type { Availability, Day, Hours } from "./schema";

const DAY_KEYS: Day[] = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]; // JS getUTCDay() order

export type StaffSchedule = { slug: string; name: string; services: string[]; schedule: Hours[] };
export type Slot = { time: string; free: boolean; staff: string[] };
export type ZonedNow = { date: string; minutes: number; day: Day };

/** Current date (YYYY-MM-DD), minutes since midnight and weekday in a time zone. */
export function zonedNow(timeZone: string, now: Date = new Date()): ZonedNow {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const date = `${parts.year}-${parts.month}-${parts.day}`;
  return { date, minutes: Number(parts.hour) * 60 + Number(parts.minute), day: dayOf(date) };
}

export function toMinutes(hhmm: string): number {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function fromMinutes(mins: number): string {
  return `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
}

/** Weekday of a YYYY-MM-DD date (calendar maths in UTC, so no time-zone drift). */
export function dayOf(date: string): Day {
  return DAY_KEYS[new Date(`${date}T00:00:00Z`).getUTCDay()]!;
}

export function addDays(date: string, n: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** "09:30" -> "9:30 am" in the site locale. */
export function formatTime(hhmm: string, locale: string): string {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  return new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(
    Date.UTC(2000, 0, 1, h, m),
  );
}

/** "2026-12-15" -> "Tue, 15 Dec" in the site locale. */
export function formatDate(date: string, locale: string, options: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short" }): string {
  return new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}

/** Small stable hash in [0, 1) so the same slot is always free or always taken. */
function hash01(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}

/** Is one staff member free for `duration` minutes from `start` on `date`? */
function staffFree(staff: StaffSchedule, date: string, start: number, duration: number, rules: Availability): boolean {
  const day = dayOf(date);
  const end = start + duration;
  const works = staff.schedule.some((h) => h.days.includes(day) && toMinutes(h.opens) <= start && end <= toMinutes(h.closes));
  if (!works) return false;
  // Every slot the appointment covers must be free.
  for (let t = start; t < end; t += rules.slotMinutes) {
    if (hash01(`${staff.slug}|${date}|${t}`) < rules.busyRate) return false;
  }
  return true;
}

/**
 * Slots on one date for a service, across the given staff (one person, or everyone who
 * offers the service for "any"). Taken slots are included with free: false so the picker
 * can show them greyed out.
 */
export function slotsFor(args: {
  date: string;
  staff: StaffSchedule[];
  durationMins: number;
  rules: Availability;
  now: ZonedNow;
}): Slot[] {
  const { date, staff, durationMins, rules, now } = args;
  if (rules.closedDates.includes(date) || date < now.date) return [];
  const day = dayOf(date);
  const starts = new Set<number>();
  for (const s of staff) {
    for (const h of s.schedule) {
      if (!h.days.includes(day)) continue;
      for (let t = toMinutes(h.opens); t + durationMins <= toMinutes(h.closes); t += rules.slotMinutes) starts.add(t);
    }
  }
  const earliest = date === now.date ? now.minutes + rules.minNoticeMinutes : -1;
  return [...starts]
    .sort((a, b) => a - b)
    .map((t) => {
      const free = t >= earliest ? staff.filter((s) => staffFree(s, date, t, durationMins, rules)).map((s) => s.slug) : [];
      return { time: fromMinutes(t), free: free.length > 0, staff: free };
    });
}

/** The bookable dates from today, with how many free slots each has. */
export function bookingDays(args: { staff: StaffSchedule[]; durationMins: number; rules: Availability; now: ZonedNow }) {
  return Array.from({ length: args.rules.bookingWindowDays }, (_, i) => {
    const date = addDays(args.now.date, i);
    const slots = slotsFor({ ...args, date });
    return { date, day: dayOf(date), offset: i, free: slots.filter((s) => s.free).length, hasHours: slots.length > 0 };
  });
}

/** First free slot in the booking window, for the hero card. */
export function nextFreeSlot(args: { staff: StaffSchedule[]; durationMins: number; rules: Availability; now: ZonedNow }) {
  for (let i = 0; i < args.rules.bookingWindowDays; i++) {
    const date = addDays(args.now.date, i);
    const slot = slotsFor({ ...args, date }).find((s) => s.free);
    if (slot) return { date, offset: i, time: slot.time, staff: slot.staff[0]! };
  }
  return null;
}

export type OpenStatus =
  | { open: true; closesAt: string }
  | { open: false; opensAt: string; offset: number; day: Day }
  | null;

/** Open now? If closed, when does it open next (within a week)? */
export function openStatus(hours: Hours[], now: ZonedNow): OpenStatus {
  const today = hours.filter((h) => h.days.includes(now.day));
  const current = today.find((h) => toMinutes(h.opens) <= now.minutes && now.minutes < toMinutes(h.closes));
  if (current) return { open: true, closesAt: current.closes };
  for (let i = 0; i < 8; i++) {
    const date = addDays(now.date, i);
    const day = dayOf(date);
    const next = hours
      .filter((h) => h.days.includes(day) && (i > 0 || toMinutes(h.opens) > now.minutes))
      .sort((a, b) => toMinutes(a.opens) - toMinutes(b.opens))[0];
    if (next) return { open: false, opensAt: next.opens, offset: i, day };
  }
  return null;
}

/** Replace {key} placeholders (client-side copy of fillTemplate without the throw). */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}
