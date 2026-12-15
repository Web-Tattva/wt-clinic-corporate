import { Source_Sans_3, Source_Serif_4 } from "next/font/google";

/** "classic": Source Serif 4 headings + Source Sans 3 body. Lawyers, law firms, auditors, advisory. */
const body = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--wt-font-body",
});

const heading = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
  variable: "--wt-font-heading",
});

export const pairing = { name: "classic", body, heading } as const;
