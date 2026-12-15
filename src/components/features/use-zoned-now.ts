"use client";

import { useSyncExternalStore } from "react";

import { zonedNow, type ZonedNow } from "@/lib/booking";

/** Re-render once a minute. */
function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
}
const minuteStamp = () => Math.floor(Date.now() / 60_000);
const serverStamp = () => null;

/**
 * Current date/time in the business time zone, or null during server rendering and
 * hydration (the build has no "now"), so components show a neutral state first.
 */
export function useZonedNow(timeZone: string): ZonedNow | null {
  const stamp = useSyncExternalStore(subscribe, minuteStamp, serverStamp);
  return stamp === null ? null : zonedNow(timeZone, new Date(stamp * 60_000));
}
