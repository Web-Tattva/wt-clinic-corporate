/**
 * Form submission. Client-safe: never import data.ts or content JSON here, or the whole
 * content tree ends up in the browser bundle. The page reads `site.forms.endpoint` on the
 * server and passes it to the form component, which passes it in here.
 *
 * Today:
 * - if `endpoint` is set (site.json forms.endpoint), POSTs JSON to it;
 * - otherwise it is a stub that validates and resolves successfully (nothing is sent).
 * A backend can replace this body later; the contact form UI does not change.
 */
import { contactFormSchema, type ContactFormInput, type FormKind, type SubmitFormResult } from "./schema";

export async function submitForm(
  kind: FormKind,
  input: ContactFormInput,
  endpoint: string,
): Promise<SubmitFormResult> {
  const parsed = contactFormSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };

  const { company, ...values } = parsed.data;
  if (company) return { ok: true }; // honeypot filled: silently drop spam

  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[submitForm stub] ${kind}`, values);
    }
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { ok: true };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form: kind, ...values }),
    });
    return res.ok ? { ok: true } : { ok: false, error: "network" };
  } catch {
    return { ok: false, error: "network" };
  }
}
