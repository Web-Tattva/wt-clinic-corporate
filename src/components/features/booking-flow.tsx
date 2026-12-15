"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarCheck, CircleCheck, Clock, UserRound } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useController, useForm, useWatch, type FieldPath } from "react-hook-form";

import { CheckboxField, TextareaField, TextField } from "@/components/forms/fields";
import { Image } from "@/components/primitives/image";
import { Button } from "@/components/ui/button";
import { bookingDays, fill, formatDate, formatTime, slotsFor, type StaffSchedule } from "@/lib/booking";
import { submitForm } from "@/lib/forms";
import {
  ANY_STAFF,
  bookingFormSchema,
  type Availability,
  type BookingFormInput,
  type BookingFormValues,
  type Day,
  type ImageData,
  type UiStrings,
} from "@/lib/schema";
import { cn } from "@/lib/utils";

import { SlotPicker } from "./slot-picker";
import { useZonedNow } from "./use-zoned-now";

export type BookingService = { slug: string; title: string; summary: string; durationMins: number; fee?: number };
export type BookingStaff = StaffSchedule & { role: string; qualifications?: string; image?: ImageData };

type BookingFlowProps = {
  services: BookingService[];
  staff: BookingStaff[];
  rules: Availability;
  timeZone: string;
  locale: string;
  currency: string;
  copy: {
    form: UiStrings["form"];
    booking: UiStrings["booking"];
    minutes: string;
    daysShort: Record<Day, string>;
  };
  /** Note under the summary (pages.book.note) and the optional medical notice. */
  note: string;
  notice?: string;
  privacy: { label: string; href: string | null };
  /** site.json forms.endpoint (empty = mock response). */
  endpoint: string;
};

/** Fields validated before leaving each step. */
const STEP_FIELDS: FieldPath<BookingFormInput>[][] = [
  ["service"],
  ["staff"],
  ["date", "time"],
  ["name", "phone", "email", "age", "patientType", "reason", "consent"],
  [],
];

const EMPTY: BookingFormInput = {
  service: "",
  staff: "",
  date: "",
  time: "",
  name: "",
  phone: "",
  email: "",
  age: "",
  patientType: "new",
  reason: "",
  consent: false,
  company: "",
};

type Done = { reference: string; name: string; date: string; time: string; staff: string; service: string };

/**
 * Appointment booking: Service -> Staff (or "any") -> Date & time (slot picker) -> Details -> Review,
 * then a confirmation with a mock reference (src/lib/forms.ts). Availability is the mock in
 * src/lib/booking.ts. Prefilled from the URL: /book?service=&staff=&date=&time= (hero card,
 * service and team pages link here).
 */
export function BookingFlow({ services, staff, rules, timeZone, locale, currency, copy, note, notice, privacy, endpoint }: BookingFlowProps) {
  const { form: f, booking: b } = copy;
  const form = useForm<BookingFormInput, unknown, BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: EMPTY,
    mode: "onTouched",
  });
  const { control, handleSubmit, trigger, reset, register, setValue, getValues, formState } = form;
  const [step, setStep] = useState(0);
  const [done, setDone] = useState<Done | null>(null);
  const [error, setError] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const now = useZonedNow(timeZone);

  const values = useWatch({ control });
  const service = services.find((s) => s.slug === values.service);
  const offering = staff.filter((s) => service && s.services.includes(service.slug));
  const people = values.staff === ANY_STAFF ? offering : offering.filter((s) => s.slug === values.staff);
  const days = now && service ? bookingDays({ staff: people, durationMins: service.durationMins, rules, now }) : [];
  const date = values.date || days.find((d) => d.free > 0)?.date || "";
  const slots = now && service && date ? slotsFor({ date, staff: people, durationMins: service.durationMins, rules, now }) : [];
  const chosenSlot = slots.find((s) => s.time === values.time && s.free);
  const assigned = values.staff === ANY_STAFF ? chosenSlot?.staff[0] : values.staff;
  const assignedName = staff.find((s) => s.slug === assigned)?.name;
  const total = b.steps.length;
  const money = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(n);

  // Prefill from the URL (?service=&staff=&date=&time=) and skip the steps already answered.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const svc = services.find((s) => s.slug === q.get("service"));
    if (!svc) return;
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      setValue("service", svc.slug);
      const who = q.get("staff");
      const valid = who === ANY_STAFF || staff.some((s) => s.slug === who && s.services.includes(svc.slug));
      if (!who || !valid) {
        setStep(1);
        return;
      }
      setValue("staff", who);
      const d = q.get("date");
      const t = q.get("time");
      if (d && t && /^\d{4}-\d{2}-\d{2}$/.test(d) && /^\d{2}:\d{2}$/.test(t)) {
        setValue("date", d);
        setValue("time", t);
        setStep(3);
      } else {
        setStep(2);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [services, staff, setValue]);

  // Move focus to the step heading on step change (not on first render).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, done]);

  async function next() {
    if (step === 2 && !values.date && date) setValue("date", date);
    if (await trigger(STEP_FIELDS[step], { shouldFocus: true })) setStep((s) => Math.min(s + 1, total - 1));
  }

  async function onSubmit(data: BookingFormValues) {
    setError(false);
    const finalStaff = data.staff === ANY_STAFF ? (assigned ?? data.staff) : data.staff;
    const res = await submitForm({ kind: "booking", input: { ...data, staff: finalStaff } }, endpoint);
    if (res.ok) {
      setDone({
        reference: res.reference,
        name: data.name,
        date: formatDate(data.date, locale, { weekday: "long", day: "numeric", month: "long" }),
        time: formatTime(data.time, locale),
        staff: staff.find((s) => s.slug === finalStaff)?.name ?? "",
        service: service?.title ?? "",
      });
    } else {
      setError(true);
    }
  }

  const summaryRows: [string, string][] = [
    [b.summary.service, service?.title ?? "—"],
    [b.summary.staff, values.staff === ANY_STAFF ? (assignedName ? `${b.anyStaff} · ${assignedName}` : b.anyStaff) : (assignedName ?? "—")],
    [b.summary.date, values.date ? formatDate(values.date, locale, { weekday: "short", day: "numeric", month: "short" }) : "—"],
    [b.summary.time, values.time && chosenSlot ? formatTime(values.time, locale) : "—"],
    [b.summary.duration, service ? fill(copy.minutes, { mins: service.durationMins }) : "—"],
    ...(service?.fee !== undefined ? [[b.summary.fee, money(service.fee)] as [string, string]] : []),
  ];

  if (done) {
    return (
      <div role="status" className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-2xl border bg-card p-8 text-center shadow-sm">
        <CircleCheck className="size-12 text-success" aria-hidden="true" />
        <h2 ref={headingRef} tabIndex={-1} className="font-heading text-2xl font-bold outline-none">
          {b.successTitle}
        </h2>
        <p className="text-muted-foreground">{fill(b.successMessage, done)}</p>
        <p className="rounded-lg bg-accent px-4 py-2 font-mono text-lg font-semibold text-accent-foreground">
          {b.referenceLabel}: {done.reference}
        </p>
        {notice ? <p className="text-sm text-muted-foreground">{notice}</p> : null}
        <Button
          variant="outline"
          className="h-11"
          onClick={() => {
            reset(EMPTY);
            setDone(null);
            setStep(0);
          }}
        >
          {b.startOver}
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_20rem] lg:gap-12">
      <div className="min-w-0">
        <ol className="mb-6 grid grid-cols-5 gap-2" aria-label={fill(b.stepOf, { current: step + 1, total })}>
          {b.steps.map((name, i) => (
            <li key={name} aria-current={i === step ? "step" : undefined} className="flex flex-col gap-2">
              <span className={cn("h-1.5 rounded-full transition-colors duration-300", i <= step ? "bg-primary" : "bg-muted")} />
              <span className={cn("hidden text-xs font-medium sm:block sm:text-sm", i === step ? "text-foreground" : "text-muted-foreground")}>
                {name}
              </span>
            </li>
          ))}
        </ol>

        <form
          onSubmit={(ev) => {
            // Enter in a field before the last step moves on instead of submitting.
            if (step < total - 1) {
              ev.preventDefault();
              void next();
              return;
            }
            void handleSubmit(onSubmit)(ev);
          }}
          noValidate
          className="relative grid gap-6"
        >
          <div>
            <p className="text-sm text-muted-foreground">{fill(b.stepOf, { current: step + 1, total })}</p>
            <h2 ref={headingRef} tabIndex={-1} className="font-heading text-2xl font-bold outline-none">
              {step === total - 1 ? b.reviewTitle : b.steps[step]}
            </h2>
          </div>

          {step === 0 ? (
            <ChoiceCards
              control={control}
              name="service"
              legend={b.serviceLegend}
              errorMessages={f.errors}
              onPick={() => {
                setValue("staff", "");
                setValue("date", "");
                setValue("time", "");
              }}
              options={services.map((s) => ({
                value: s.slug,
                title: s.title,
                text: s.summary,
                meta: [fill(copy.minutes, { mins: s.durationMins }), s.fee !== undefined ? money(s.fee) : ""].filter(Boolean).join(" · "),
              }))}
            />
          ) : null}

          {step === 1 ? (
            <ChoiceCards
              control={control}
              name="staff"
              legend={b.staffLegend}
              errorMessages={f.errors}
              onPick={() => {
                setValue("date", "");
                setValue("time", "");
              }}
              options={[
                { value: ANY_STAFF, title: b.anyStaff, text: b.anyStaffHint },
                ...offering.map((s) => ({ value: s.slug, title: s.name, text: s.role, meta: s.qualifications, image: s.image })),
              ]}
            />
          ) : null}

          {step === 2 ? (
            now ? (
              <SlotPicker
                days={days}
                date={date}
                onDate={(d) => {
                  setValue("date", d);
                  setValue("time", "");
                }}
                slots={slots}
                time={values.time ?? ""}
                onTime={(t) => {
                  setValue("date", date);
                  setValue("time", t, { shouldValidate: true });
                }}
                periods={rules.periods}
                locale={locale}
                labels={b}
                daysShort={copy.daysShort}
                error={formState.errors.time?.message ? (f.errors[formState.errors.time.message as keyof typeof f.errors] ?? formState.errors.time.message) : undefined}
              />
            ) : (
              <p className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">{b.nextSlot.checking}</p>
            )
          ) : null}

          {step === 3 ? (
            <div className="grid gap-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <TextField control={control} name="name" label={f.labels.name} placeholder={f.placeholders.name} autoComplete="name" errorMessages={f.errors} />
                <TextField control={control} name="phone" type="tel" inputMode="tel" label={f.labels.phone} placeholder={f.placeholders.phone} autoComplete="tel" errorMessages={f.errors} />
              </div>
              <div className="grid gap-6 sm:grid-cols-[1fr_8rem]">
                <TextField control={control} name="email" type="email" inputMode="email" label={f.labels.email} optionalLabel={f.optional} placeholder={f.placeholders.email} autoComplete="email" errorMessages={f.errors} />
                <TextField control={control} name="age" inputMode="numeric" label={b.labels.age} optionalLabel={f.optional} placeholder={b.placeholders.age} errorMessages={f.errors} />
              </div>
              <fieldset className="grid gap-2">
                <legend className="mb-2 text-sm font-medium">{b.labels.patientType}</legend>
                <div className="grid grid-cols-2 gap-2">
                  {(["new", "returning"] as const).map((t) => (
                    <label key={t} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-4 has-[:checked]:border-primary has-[:checked]:bg-accent has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
                      <input type="radio" value={t} className="size-4 accent-primary" {...register("patientType")} />
                      <span className="text-sm font-medium">{b.patientTypes[t]}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <TextareaField control={control} name="reason" label={b.labels.reason} optionalLabel={f.optional} placeholder={b.placeholders.reason} rows={3} errorMessages={f.errors} />
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <input type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
              </div>
              <CheckboxField
                control={control}
                name="consent"
                errorMessages={f.errors}
                label={
                  <span>
                    {f.labels.consent}
                    {privacy.href ? (
                      <>
                        {" "}
                        <Link href={privacy.href} className="font-medium underline underline-offset-4">
                          {privacy.label}
                        </Link>
                      </>
                    ) : null}
                  </span>
                }
              />
            </div>
          ) : null}

          {step === 4 ? (
            <div className="grid gap-4">
              <div className="rounded-xl border p-4">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-semibold">{b.summaryTitle}</h3>
                  <Button type="button" variant="ghost" size="sm" className="h-10" onClick={() => setStep(2)}>
                    {b.edit}
                  </Button>
                </div>
                <SummaryList rows={summaryRows} />
              </div>
              <div className="rounded-xl border p-4">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-semibold">{b.steps[3]}</h3>
                  <Button type="button" variant="ghost" size="sm" className="h-10" onClick={() => setStep(3)}>
                    {b.edit}
                  </Button>
                </div>
                <SummaryList
                  rows={[
                    [f.labels.name, getValues("name") || "—"],
                    [f.labels.phone, getValues("phone") || "—"],
                    [f.labels.email, getValues("email") || "—"],
                    [b.labels.age, getValues("age") || "—"],
                    [b.labels.patientType, b.patientTypes[getValues("patientType") ?? "new"]],
                    [b.labels.reason, getValues("reason") || "—"],
                  ]}
                />
              </div>
            </div>
          ) : null}

          {error ? (
            <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm font-medium text-destructive">
              {f.errorMessage}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-3">
            {step > 0 ? (
              <Button type="button" variant="outline" size="lg" className="h-12" onClick={() => setStep((s) => s - 1)}>
                {b.back}
              </Button>
            ) : null}
            {/* Distinct keys: React must not reuse the "Continue" button as the submit button. */}
            {step < total - 1 ? (
              <Button key="next" type="button" size="lg" className="h-12 flex-1 sm:flex-none" onClick={next}>
                {b.next}
              </Button>
            ) : (
              <Button key="submit" type="submit" size="lg" className="h-12 flex-1 sm:flex-none" disabled={formState.isSubmitting}>
                {formState.isSubmitting ? b.submitting : b.submit}
              </Button>
            )}
          </div>
        </form>
      </div>

      <aside className="h-fit rounded-2xl border bg-accent p-5 lg:sticky lg:top-[calc(var(--wt-header)+1.5rem)]" aria-live="polite">
        <p className="mb-3 flex items-center gap-2 font-heading text-lg font-bold">
          <CalendarCheck className="size-5 text-primary" aria-hidden="true" />
          {b.summaryTitle}
        </p>
        <SummaryList rows={summaryRows} compact />
        <p className="mt-4 flex gap-2 text-xs text-muted-foreground">
          <Clock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          {note}
        </p>
        {notice ? <p className="mt-2 text-xs font-medium text-accent-foreground">{notice}</p> : null}
      </aside>
    </div>
  );
}

function SummaryList({ rows, compact = false }: { rows: [string, string][]; compact?: boolean }) {
  return (
    <dl className={cn("grid gap-x-4 gap-y-1 text-sm", compact ? "grid-cols-[6rem_1fr]" : "sm:grid-cols-[10rem_1fr]")}>
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="text-muted-foreground">{k}</dt>
          <dd className={cn("break-words", compact ? "font-medium" : "mb-2 sm:mb-0")}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

type Choice = { value: string; title: string; text?: string; meta?: string; image?: ImageData };

/** Big radio cards (service, staff). */
function ChoiceCards({
  control,
  name,
  legend,
  options,
  errorMessages,
  onPick,
}: {
  control: ReturnType<typeof useForm<BookingFormInput, unknown, BookingFormValues>>["control"];
  name: "service" | "staff";
  legend: string;
  options: Choice[];
  errorMessages: Record<string, string>;
  onPick: () => void;
}) {
  const { field, fieldState } = useController({ control, name });
  const error = fieldState.error?.message ? (errorMessages[fieldState.error.message] ?? fieldState.error.message) : undefined;
  return (
    <fieldset className="grid gap-2" aria-invalid={error ? true : undefined}>
      <legend className="mb-2 text-sm font-medium">{legend}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors hover:border-primary/60 has-[:checked]:border-primary has-[:checked]:bg-accent has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
          >
            <input
              type="radio"
              name={field.name}
              value={o.value}
              checked={field.value === o.value}
              onChange={() => {
                if (field.value !== o.value) onPick();
                field.onChange(o.value);
              }}
              onBlur={field.onBlur}
              className="mt-1 size-4 shrink-0 accent-primary"
            />
            {name === "staff" ? (
              o.image ? (
                <Image image={o.image} sizes="48px" className="size-12 shrink-0 rounded-full object-cover" />
              ) : (
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-background text-primary">
                  <UserRound className="size-5" aria-hidden="true" />
                </span>
              )
            ) : null}
            <span className="flex min-w-0 flex-col gap-1">
              <span className="font-semibold">{o.title}</span>
              {o.text ? <span className="text-sm text-muted-foreground">{o.text}</span> : null}
              {o.meta ? <span className="text-xs font-medium text-highlight">{o.meta}</span> : null}
            </span>
          </label>
        ))}
      </div>
      {error ? (
        <p className="text-sm font-medium text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
