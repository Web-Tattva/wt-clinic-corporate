/**
 * Active font pairing. To switch, change the import below to another file in ./font-pairings/:
 *
 *   corporate -> IBM Plex Sans + Inter              (CAs, consultants, contractors, agencies)  [default]
 *   classic   -> Source Serif 4 + Source Sans 3     (lawyers, law firms, auditors, advisory)
 *
 * Why an import and not a site.json value: next/font preloads every font a module imports.
 * Importing only the active pairing means only its two fonts are preloaded and downloaded,
 * which is worth about 0.9 s of First Contentful Paint on Lighthouse mobile.
 *
 * Fonts are self-hosted at build time by next/font (no request to Google from the browser).
 * To add a pairing: copy a file in ./font-pairings/, keep the two `variable` names
 * (--wt-font-body, --wt-font-heading), which src/app/globals.css maps to font-sans / font-heading.
 */
import { pairing } from "./font-pairings/corporate";

export const FONT_PAIRING = pairing.name;

/** className for <html> that defines --wt-font-body and --wt-font-heading. */
export const fontVariables = `${pairing.body.variable} ${pairing.heading.variable}`;
