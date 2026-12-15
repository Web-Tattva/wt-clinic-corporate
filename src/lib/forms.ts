/**
 * Form submission. Client-safe: never import data.ts or content JSON here, or the whole
 * content tree ends up in the browser bundle. The page reads `site.forms.endpoint` on the
 * server and passes it to the form component, which passes it in here.
 *
 * This is the client-side half of the data layer: forms and bookings are UI-only.
 * - if `endpoint` is set (site.json forms.endpoint), POSTs JSON to it;
 * - otherwise it returns a MOCK response (a fake reference number) after a short delay.
 * A backend can replace this body later; the form UI does not change.
 */
import {
  contactFormSchema,
  bookingFormSchema,
  type ContactFormInput,
  type BookingFormInput,
  type SubmitFormResult,
} from "./schema";

type Submission = { kind: "contact"; input: ContactFormInput } | { kind: "booking"; input: BookingFormInput };

/** Mock reference like "B-7K3D9" (B = booking, C = contact). */
function mockReference(kind: Submission["kind"]): string {
  const id = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${kind === "booking" ? "B" : "C"}-${id}`;
}

export async function submitForm(submission: Submission, endpoint: string): Promise<SubmitFormResult> {
  const parsed =
    submission.kind === "contact"
      ? contactFormSchema.safeParse(submission.input)
      : bookingFormSchema.safeParse(submission.input);
  if (!parsed.success) return { ok: false, error: "invalid" };

  const { company, ...values } = parsed.data;
  const reference = mockReference(submission.kind);
  if (company) return { ok: true, reference }; // honeypot filled: silently drop spam

  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[submitForm mock] ${submission.kind}`, values);
    }
    await new Promise((resolve) => setTimeout(resolve, 700));
    return { ok: true, reference };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form: submission.kind, reference, ...values }),
    });
    return res.ok ? { ok: true, reference } : { ok: false, error: "network" };
  } catch {
    return { ok: false, error: "network" };
  }
}
