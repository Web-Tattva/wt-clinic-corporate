"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { CheckboxField, SelectField, TextareaField, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { submitForm } from "@/lib/forms";
import {
  contactFormSchema,
  type ContactFormInput,
  type ContactFormValues,
  type UiStrings,
} from "@/lib/schema";

type ContactFormProps = {
  copy: UiStrings["form"];
  /** Privacy page link text + href (null if the privacy page is disabled). */
  privacy: { label: string; href: string | null };
  services: { value: string; label: string }[];
  /** site.json forms.endpoint (empty = stub). */
  endpoint: string;
};

const DEFAULTS: ContactFormInput = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
  consent: false,
  company: "",
};

export function ContactForm({ copy, privacy, services, endpoint }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const form = useForm<ContactFormInput, unknown, ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: DEFAULTS,
    mode: "onTouched",
  });
  const { control, handleSubmit, register, formState, reset } = form;
  const errors = copy.errors;

  async function onSubmit(values: ContactFormValues) {
    setStatus("idle");
    const result = await submitForm({ kind: "contact", input: values }, endpoint);
    if (result.ok) {
      reset(DEFAULTS);
      setStatus("success");
    } else {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-3 rounded-xl border bg-card p-8 text-center">
        <CircleCheck className="size-10 text-success" aria-hidden="true" />
        <p className="font-heading text-xl font-semibold">{copy.successTitle}</p>
        <p className="text-muted-foreground">{copy.successMessage}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          control={control}
          name="name"
          label={copy.labels.name}
          placeholder={copy.placeholders.name}
          autoComplete="name"
          errorMessages={errors}
        />
        <TextField
          control={control}
          name="phone"
          type="tel"
          inputMode="tel"
          label={copy.labels.phone}
          placeholder={copy.placeholders.phone}
          autoComplete="tel"
          errorMessages={errors}
        />
      </div>
      <TextField
        control={control}
        name="email"
        type="email"
        inputMode="email"
        label={copy.labels.email}
        optionalLabel={copy.optional}
        placeholder={copy.placeholders.email}
        autoComplete="email"
        errorMessages={errors}
      />
      {services.length > 0 ? (
        <SelectField
          control={control}
          name="service"
          label={copy.labels.service}
          optionalLabel={copy.optional}
          emptyLabel={copy.selectService}
          options={services}
          errorMessages={errors}
        />
      ) : null}
      <TextareaField
        control={control}
        name="message"
        label={copy.labels.message}
        placeholder={copy.placeholders.message}
        errorMessages={errors}
      />

      {/* Honeypot: hidden from people and assistive tech, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <CheckboxField
        control={control}
        name="consent"
        errorMessages={errors}
        label={
          <span>
            {copy.labels.consent}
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

      {status === "error" ? (
        <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm font-medium text-destructive">
          {copy.errorMessage}
        </p>
      ) : null}

      <Button type="submit" size="lg" className="h-12 w-full sm:w-auto sm:justify-self-start" disabled={formState.isSubmitting}>
        {formState.isSubmitting ? copy.submitting : copy.submit}
      </Button>
    </form>
  );
}
