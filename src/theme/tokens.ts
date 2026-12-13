/**
 * Design tokens: the single source of the visual identity.
 *
 * tokensToCss() turns these into CSS custom properties (:root and .dark) that are
 * inlined in <head> by the root layout. Tailwind utilities (bg-primary, rounded-lg,
 * shadow-md, font-heading, py-section, max-w-container...) read those variables via
 * the @theme block in src/app/globals.css.
 *
 * To re-skin a niche: change the values here (and fonts in ./fonts.ts). Nothing else.
 * Colours use OKLCH. Keep foreground/background pairs at WCAG AA contrast (4.5:1).
 */

type ColorScale = {
  background: string;
  foreground: string;
  card: string;
  "card-foreground": string;
  popover: string;
  "popover-foreground": string;
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  muted: string;
  "muted-foreground": string;
  accent: string;
  "accent-foreground": string;
  destructive: string;
  "destructive-foreground": string;
  success: string;
  border: string;
  input: string;
  ring: string;
  /** Brand highlight used for eyebrows, stars, small accents. */
  highlight: string;
  /** Subtle tinted surface for alternating sections. */
  surface: string;
  /** WhatsApp button background + text/icon colour (keep 4.5:1 contrast: white text sits on it). */
  whatsapp: string;
  "whatsapp-foreground": string;
};

export type Tokens = {
  colors: { light: ColorScale; dark: ColorScale };
  radius: string;
  shadow: { light: Record<"sm" | "md" | "lg", string>; dark: Record<"sm" | "md" | "lg", string> };
  spacing: {
    /** Tailwind spacing unit (p-1 = 1 unit). */
    unit: string;
    /** Vertical padding of a default <Section>. */
    section: string;
    /** Vertical padding of a compact <Section size="sm">. */
    sectionSm: string;
    /** Max width of <Container>. */
    container: string;
    /** Horizontal padding of <Container>. */
    gutter: string;
    /** Height of the sticky header (used for scroll offsets). */
    header: string;
  };
  /** Social share image colours (hex/rgb only: the OG renderer has no oklch support). */
  og: { from: string; to: string; text: string };
  motion: {
    durationFast: string;
    durationBase: string;
    easing: string;
  };
};

export const tokens: Tokens = {
  colors: {
    light: {
      background: "oklch(0.995 0.002 250)",
      foreground: "oklch(0.21 0.03 260)",
      card: "oklch(1 0 0)",
      "card-foreground": "oklch(0.21 0.03 260)",
      popover: "oklch(1 0 0)",
      "popover-foreground": "oklch(0.21 0.03 260)",
      primary: "oklch(0.48 0.17 258)",
      "primary-foreground": "oklch(0.99 0 0)",
      secondary: "oklch(0.96 0.012 255)",
      "secondary-foreground": "oklch(0.27 0.05 260)",
      muted: "oklch(0.965 0.006 255)",
      "muted-foreground": "oklch(0.47 0.03 260)",
      accent: "oklch(0.95 0.025 255)",
      "accent-foreground": "oklch(0.27 0.05 260)",
      destructive: "oklch(0.55 0.21 27)",
      "destructive-foreground": "oklch(0.99 0 0)",
      success: "oklch(0.52 0.13 155)",
      border: "oklch(0.91 0.01 255)",
      input: "oklch(0.88 0.012 255)",
      ring: "oklch(0.55 0.17 258)",
      highlight: "oklch(0.5 0.16 258)",
      surface: "oklch(0.975 0.008 255)",
      whatsapp: "oklch(0.5 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
    dark: {
      background: "oklch(0.17 0.02 260)",
      foreground: "oklch(0.96 0.005 255)",
      card: "oklch(0.21 0.025 260)",
      "card-foreground": "oklch(0.96 0.005 255)",
      popover: "oklch(0.21 0.025 260)",
      "popover-foreground": "oklch(0.96 0.005 255)",
      primary: "oklch(0.74 0.13 255)",
      "primary-foreground": "oklch(0.2 0.04 260)",
      secondary: "oklch(0.27 0.03 260)",
      "secondary-foreground": "oklch(0.96 0.005 255)",
      muted: "oklch(0.25 0.025 260)",
      "muted-foreground": "oklch(0.75 0.02 255)",
      accent: "oklch(0.29 0.035 260)",
      "accent-foreground": "oklch(0.96 0.005 255)",
      destructive: "oklch(0.7 0.19 22)",
      "destructive-foreground": "oklch(0.2 0.04 260)",
      success: "oklch(0.72 0.15 155)",
      border: "oklch(1 0 0 / 0.1)",
      input: "oklch(1 0 0 / 0.16)",
      ring: "oklch(0.74 0.13 255)",
      highlight: "oklch(0.78 0.12 255)",
      surface: "oklch(0.2 0.022 260)",
      whatsapp: "oklch(0.5 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
  },
  radius: "0.75rem",
  shadow: {
    light: {
      sm: "0 1px 2px 0 oklch(0.21 0.03 260 / 0.06)",
      md: "0 4px 12px -2px oklch(0.21 0.03 260 / 0.08), 0 2px 4px -2px oklch(0.21 0.03 260 / 0.05)",
      lg: "0 16px 40px -8px oklch(0.21 0.03 260 / 0.14), 0 4px 8px -4px oklch(0.21 0.03 260 / 0.06)",
    },
    dark: {
      sm: "0 1px 2px 0 oklch(0 0 0 / 0.3)",
      md: "0 4px 12px -2px oklch(0 0 0 / 0.4)",
      lg: "0 16px 40px -8px oklch(0 0 0 / 0.5)",
    },
  },
  spacing: {
    unit: "0.25rem",
    section: "clamp(3.5rem, 8vw, 6rem)",
    sectionSm: "clamp(2.5rem, 5vw, 4rem)",
    container: "76rem",
    gutter: "clamp(1rem, 4vw, 2rem)",
    header: "4rem",
  },
  og: { from: "#1e3a8a", to: "#2563eb", text: "#ffffff" },
  motion: {
    durationFast: "150ms",
    durationBase: "300ms",
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
};

function declarations(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([name, value]) => `--${name}:${value};`)
    .join("");
}

/** Serialise tokens to CSS custom properties for :root (light) and .dark. */
export function tokensToCss(t: Tokens = tokens): string {
  const shared = {
    radius: t.radius,
    "wt-spacing": t.spacing.unit,
    "wt-section": t.spacing.section,
    "wt-section-sm": t.spacing.sectionSm,
    "wt-container": t.spacing.container,
    "wt-gutter": t.spacing.gutter,
    "wt-header": t.spacing.header,
    "wt-duration-fast": t.motion.durationFast,
    "wt-duration-base": t.motion.durationBase,
    "wt-easing": t.motion.easing,
  };
  const shadows = (s: Tokens["shadow"]["light"]) => ({
    "wt-shadow-sm": s.sm,
    "wt-shadow-md": s.md,
    "wt-shadow-lg": s.lg,
  });

  return (
    `:root{color-scheme:light;${declarations({ ...shared, ...t.colors.light, ...shadows(t.shadow.light) })}}` +
    `.dark{color-scheme:dark;${declarations({ ...t.colors.dark, ...shadows(t.shadow.dark) })}}`
  );
}
