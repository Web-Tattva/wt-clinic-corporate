"use client";

import { useId, type ReactNode } from "react";
import {
  useController,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

/**
 * Form fields wired to react-hook-form + zod.
 *
 * zod schemas in src/lib/schema.ts use error CODES as messages (e.g. "required").
 * Pass `errorMessages` (ui.form.errors from site.json) to turn codes into text,
 * so no user-facing copy lives in components or schemas.
 */

type BaseFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  /** Shown next to the label for optional fields, e.g. ui.form.optional. */
  optionalLabel?: string;
  description?: string;
  errorMessages: Record<string, string>;
  className?: string;
};

type FieldShellProps = {
  id: string;
  label: ReactNode;
  optionalLabel?: string;
  description?: string;
  error?: string;
  className?: string;
  children: ReactNode;
  labelAfter?: boolean;
};

function FieldShell({
  id,
  label,
  optionalLabel,
  description,
  error,
  className,
  children,
  labelAfter,
}: FieldShellProps) {
  const labelNode = (
    <Label htmlFor={id} className={cn(labelAfter && "leading-snug font-normal")}>
      {label}
      {optionalLabel ? (
        <span className="font-normal text-muted-foreground">({optionalLabel})</span>
      ) : null}
    </Label>
  );
  return (
    <div className={cn("grid gap-2", className)}>
      {labelAfter ? (
        <div className="flex items-start gap-3">
          {children}
          {labelNode}
        </div>
      ) : (
        <>
          {labelNode}
          {children}
        </>
      )}
      {description ? (
        <p id={`${id}-description`} className="text-sm text-muted-foreground">
          {description}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function fieldA11y(id: string, hasError: boolean, hasDescription: boolean) {
  const describedBy = [hasDescription && `${id}-description`, hasError && `${id}-error`]
    .filter(Boolean)
    .join(" ");
  return {
    "aria-invalid": hasError || undefined,
    "aria-describedby": describedBy || undefined,
  };
}

function messageFor(code: string | undefined, messages: Record<string, string>) {
  if (!code) return undefined;
  return messages[code] ?? code;
}

type TextFieldProps<T extends FieldValues> = BaseFieldProps<T> & {
  type?: "text" | "email" | "tel" | "url" | "number" | "date";
  /** Minimum value (e.g. today's date for type="date"). */
  min?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "url" | "numeric";
  placeholder?: string;
};

export function TextField<T extends FieldValues>({
  control,
  name,
  label,
  optionalLabel,
  description,
  errorMessages,
  className,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
  min,
}: TextFieldProps<T>) {
  const id = useId();
  const { field, fieldState } = useController({ control, name });
  const error = messageFor(fieldState.error?.message, errorMessages);
  return (
    <FieldShell
      id={id}
      label={label}
      optionalLabel={optionalLabel}
      description={description}
      error={error}
      className={className}
    >
      <Input
        id={id}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        min={min}
        className="h-11"
        {...fieldA11y(id, !!error, !!description)}
        {...field}
        value={field.value ?? ""}
      />
    </FieldShell>
  );
}

type TextareaFieldProps<T extends FieldValues> = BaseFieldProps<T> & {
  placeholder?: string;
  rows?: number;
};

export function TextareaField<T extends FieldValues>({
  control,
  name,
  label,
  optionalLabel,
  description,
  errorMessages,
  className,
  placeholder,
  rows = 5,
}: TextareaFieldProps<T>) {
  const id = useId();
  const { field, fieldState } = useController({ control, name });
  const error = messageFor(fieldState.error?.message, errorMessages);
  return (
    <FieldShell
      id={id}
      label={label}
      optionalLabel={optionalLabel}
      description={description}
      error={error}
      className={className}
    >
      <Textarea
        id={id}
        rows={rows}
        placeholder={placeholder}
        {...fieldA11y(id, !!error, !!description)}
        {...field}
        value={field.value ?? ""}
      />
    </FieldShell>
  );
}

type SelectFieldProps<T extends FieldValues> = BaseFieldProps<T> & {
  options: { value: string; label: string }[];
  /** Label of the empty first option, e.g. ui.form.selectService. */
  emptyLabel?: string;
};

/** Native <select>: fully accessible, zero JS cost, great on mobile. */
export function SelectField<T extends FieldValues>({
  control,
  name,
  label,
  optionalLabel,
  description,
  errorMessages,
  className,
  options,
  emptyLabel,
}: SelectFieldProps<T>) {
  const id = useId();
  const { field, fieldState } = useController({ control, name });
  const error = messageFor(fieldState.error?.message, errorMessages);
  return (
    <FieldShell
      id={id}
      label={label}
      optionalLabel={optionalLabel}
      description={description}
      error={error}
      className={className}
    >
      <select
        id={id}
        className={cn(
          "h-11 w-full rounded-md border border-input bg-background px-3 text-base shadow-xs outline-none md:text-sm",
          "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
          "aria-invalid:border-destructive",
        )}
        {...fieldA11y(id, !!error, !!description)}
        {...field}
        value={field.value ?? ""}
      >
        {emptyLabel !== undefined ? <option value="">{emptyLabel}</option> : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

type CheckboxFieldProps<T extends FieldValues> = Omit<BaseFieldProps<T>, "label"> & {
  label: ReactNode;
};

export function CheckboxField<T extends FieldValues>({
  control,
  name,
  label,
  description,
  errorMessages,
  className,
}: CheckboxFieldProps<T>) {
  const id = useId();
  const {
    field: { ref, name: fieldName, value, onChange, onBlur },
    fieldState,
  } = useController({ control, name });
  const error = messageFor(fieldState.error?.message, errorMessages);
  return (
    <FieldShell
      id={id}
      label={label}
      description={description}
      error={error}
      className={className}
      labelAfter
    >
      <Checkbox
        id={id}
        name={fieldName}
        ref={ref}
        checked={value === true}
        onCheckedChange={(checked) => onChange(checked === true)}
        onBlur={onBlur}
        className="mt-0.5 size-5"
        {...fieldA11y(id, !!error, !!description)}
      />
    </FieldShell>
  );
}
