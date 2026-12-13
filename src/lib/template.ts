/**
 * Fill {{key}} (legal.json) and {key} (site.json strings like copyright) placeholders.
 * Throws on an unknown {{key}} so a typo fails the build instead of shipping "{{nmae}}".
 * Single-brace {key} is only replaced when the key exists, since plain text may contain braces.
 */
export function fillTemplate(
  input: string,
  vars: Record<string, string>,
  source = "template",
): string {
  const doubled = input.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, key: string) => {
    const value = vars[key];
    if (value === undefined) {
      throw new Error(
        `Unknown placeholder {{${key}}} in ${source}. Known: ${Object.keys(vars).join(", ")}`,
      );
    }
    return value;
  });
  return doubled.replace(/\{([\w.]+)\}/g, (match, key: string) => vars[key] ?? match);
}
