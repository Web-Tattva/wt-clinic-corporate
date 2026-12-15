import { IBM_Plex_Sans, Inter } from "next/font/google";

/** "corporate": IBM Plex Sans headings + Inter body. CAs, consultants, contractors, agencies. */
const body = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--wt-font-body",
});

const heading = IBM_Plex_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
  variable: "--wt-font-heading",
});

export const pairing = { name: "corporate", body, heading } as const;
