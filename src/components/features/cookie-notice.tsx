"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "wt-cookie-notice";

type CookieNoticeProps = {
  message: string;
  acceptLabel: string;
  declineLabel: string;
  policyLabel: string;
  /** Link to the privacy page, or null when that page is disabled. */
  policyHref: string | null;
  aboveCallBar: boolean;
};

/**
 * Informational notice. The base template sets no tracking cookies and embeds
 * (map, YouTube) load only on click, so both buttons simply dismiss.
 * If a niche adds analytics, gate it on the stored value ("accepted").
 */
export function CookieNotice({
  message,
  acceptLabel,
  declineLabel,
  policyLabel,
  policyHref,
  aboveCallBar,
}: CookieNoticeProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let seen: string | null = null;
    try {
      seen = localStorage.getItem(STORAGE_KEY);
    } catch {
      // storage blocked: show the notice for this page view
    }
    if (!seen) {
      const id = window.setTimeout(() => setVisible(true), 1200);
      return () => window.clearTimeout(id);
    }
  }, []);

  function close(choice: "accepted" | "declined") {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={policyLabel}
      className={cn(
        "fixed inset-x-3 z-50 mx-auto max-w-xl rounded-xl border bg-card p-4 text-card-foreground shadow-lg sm:inset-x-6",
        aboveCallBar ? "bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-6" : "bottom-3 sm:bottom-6",
      )}
    >
      <p className="text-sm text-muted-foreground">
        {message}{" "}
        {policyHref ? (
          <Link href={policyHref} className="font-medium text-foreground underline underline-offset-4">
            {policyLabel}
          </Link>
        ) : null}
      </p>
      <div className="mt-3 flex justify-end gap-2">
        <Button variant="ghost" className="h-10" onClick={() => close("declined")}>
          {declineLabel}
        </Button>
        <Button className="h-10" onClick={() => close("accepted")}>
          {acceptLabel}
        </Button>
      </div>
    </div>
  );
}
