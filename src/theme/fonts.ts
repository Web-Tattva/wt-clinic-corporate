import { Inter, Plus_Jakarta_Sans } from "next/font/google";

/**
 * Fonts are self-hosted at build time by next/font (no request to Google from the browser).
 * To change a font: swap the import and keep the `variable` names, which
 * src/app/globals.css maps to `font-sans` (body) and `font-heading`.
 * next/font needs literal options, so fonts live here and not in tokens.ts.
 */
export const fontBody = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--wt-font-body",
});

export const fontHeading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700", "800"],
  variable: "--wt-font-heading",
});

export const fontVariables = `${fontBody.variable} ${fontHeading.variable}`;
