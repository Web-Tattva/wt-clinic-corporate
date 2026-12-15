/**
 * Design tokens: the single source of the visual identity.
 *
 * tokensToCss() turns these into CSS custom properties (:root and .dark) that are
 * inlined in <head> by the root layout. Tailwind utilities (bg-primary, bg-band, rounded-lg,
 * shadow-md, font-heading, py-section, max-w-container...) read those variables via
 * the @theme block in src/app/globals.css.
 *
 * "Corporate Trust" style: calm blue/neutral layout, crisp small radius, thin borders,
 * and a deep "band" colour for the stats counters, top bar and footer.
 * - `tokens.colors` holds the neutral base (white, slate greys, text, borders).
 * - COLOR_PRESETS hold the brand set (primary, highlight, band...). Pick one in site.json
 *   `theme.colorPreset` (navy | teal | maroon). A preset overrides only those variables.
 * - Fonts: src/theme/fonts.ts.
 *
 * To add a preset: add its name to ./presets.ts and an entry to COLOR_PRESETS below.
 * Colours use OKLCH. Keep foreground/background pairs at WCAG AA contrast (4.5:1).
 */
import type { ColorPresetName } from "./presets";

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
  /** Emergency bar background + text (keep 4.5:1). */
  emergency: string;
  "emergency-foreground": string;
  /** Deep brand band: stats counters, top bar, footer. Text on it uses band-foreground / band-muted. */
  band: string;
  "band-foreground": string;
  /** Secondary text on the band (keep 4.5:1 on band). */
  "band-muted": string;
  /** Counter numbers and icons on the band. */
  "band-accent": string;
};

/** The accent-related variables a colour preset sets. */
type AccentKeys =
  | "primary"
  | "primary-foreground"
  | "accent"
  | "accent-foreground"
  | "ring"
  | "highlight"
  | "surface"
  | "band"
  | "band-foreground"
  | "band-muted"
  | "band-accent";

export type ColorPreset = {
  light: Pick<ColorScale, AccentKeys>;
  dark: Pick<ColorScale, AccentKeys>;
  og: Tokens["og"];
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
      background: "oklch(1 0 0)",
      foreground: "oklch(0.22 0.035 258)",
      card: "oklch(1 0 0)",
      "card-foreground": "oklch(0.22 0.035 258)",
      popover: "oklch(1 0 0)",
      "popover-foreground": "oklch(0.22 0.035 258)",
      primary: "oklch(0.42 0.14 260)",
      "primary-foreground": "oklch(0.99 0 0)",
      secondary: "oklch(0.955 0.012 255)",
      "secondary-foreground": "oklch(0.27 0.05 260)",
      muted: "oklch(0.965 0.006 255)",
      "muted-foreground": "oklch(0.46 0.03 258)",
      accent: "oklch(0.95 0.022 255)",
      "accent-foreground": "oklch(0.27 0.05 260)",
      destructive: "oklch(0.55 0.21 27)",
      "destructive-foreground": "oklch(0.99 0 0)",
      success: "oklch(0.5 0.12 155)",
      border: "oklch(0.905 0.012 255)",
      input: "oklch(0.86 0.015 255)",
      ring: "oklch(0.52 0.15 260)",
      highlight: "oklch(0.46 0.15 258)",
      surface: "oklch(0.972 0.009 252)",
      whatsapp: "oklch(0.5 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
      emergency: "oklch(0.5 0.2 27)",
      "emergency-foreground": "oklch(1 0 0)",
      band: "oklch(0.26 0.075 262)",
      "band-foreground": "oklch(0.985 0.004 255)",
      "band-muted": "oklch(0.83 0.035 255)",
      "band-accent": "oklch(0.83 0.1 232)",
    },
    dark: {
      background: "oklch(0.17 0.02 260)",
      foreground: "oklch(0.96 0.005 255)",
      card: "oklch(0.21 0.025 260)",
      "card-foreground": "oklch(0.96 0.005 255)",
      popover: "oklch(0.21 0.025 260)",
      "popover-foreground": "oklch(0.96 0.005 255)",
      primary: "oklch(0.74 0.12 255)",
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
      ring: "oklch(0.74 0.12 255)",
      highlight: "oklch(0.78 0.11 255)",
      surface: "oklch(0.2 0.022 260)",
      whatsapp: "oklch(0.5 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
      emergency: "oklch(0.5 0.2 27)",
      "emergency-foreground": "oklch(1 0 0)",
      band: "oklch(0.13 0.03 262)",
      "band-foreground": "oklch(0.97 0.005 255)",
      "band-muted": "oklch(0.78 0.03 255)",
      "band-accent": "oklch(0.8 0.1 232)",
    },
  },
  radius: "0.4rem",
  shadow: {
    light: {
      sm: "0 1px 2px 0 oklch(0.22 0.04 258 / 0.06)",
      md: "0 2px 8px -2px oklch(0.22 0.04 258 / 0.08), 0 1px 3px -1px oklch(0.22 0.04 258 / 0.06)",
      lg: "0 12px 32px -8px oklch(0.22 0.04 258 / 0.16), 0 4px 8px -4px oklch(0.22 0.04 258 / 0.06)",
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
  og: { from: "#0f1f4d", to: "#1d4ed8", text: "#ffffff" },
  motion: {
    durationFast: "150ms",
    durationBase: "300ms",
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
};

/**
 * Brand colour presets ("Corporate Trust": one calm brand colour plus a deep band).
 * - navy:   corporate blue. CAs, tax consultants, company secretaries, auditors, insurance,
 *           ISPs, security systems, packers and movers.
 * - teal:   calm teal. Consultants (HR, management, immigration, study abroad), cleaning,
 *           pest control, solar, home automation, agricultural consultants.
 * - maroon: maroon + gold. Lawyers, law firms, advocates, wedding bands, event services.
 */
export const COLOR_PRESETS: Record<ColorPresetName, ColorPreset> = {
  navy: {
    light: {
      primary: "oklch(0.42 0.14 260)",
      "primary-foreground": "oklch(0.99 0 0)",
      accent: "oklch(0.95 0.022 255)",
      "accent-foreground": "oklch(0.27 0.05 260)",
      ring: "oklch(0.52 0.15 260)",
      highlight: "oklch(0.46 0.15 258)",
      surface: "oklch(0.972 0.009 252)",
      band: "oklch(0.26 0.075 262)",
      "band-foreground": "oklch(0.985 0.004 255)",
      "band-muted": "oklch(0.83 0.035 255)",
      "band-accent": "oklch(0.83 0.1 232)",
    },
    dark: {
      primary: "oklch(0.74 0.12 255)",
      "primary-foreground": "oklch(0.2 0.04 260)",
      accent: "oklch(0.29 0.035 260)",
      "accent-foreground": "oklch(0.96 0.005 255)",
      ring: "oklch(0.74 0.12 255)",
      highlight: "oklch(0.78 0.11 255)",
      surface: "oklch(0.2 0.022 260)",
      band: "oklch(0.13 0.03 262)",
      "band-foreground": "oklch(0.97 0.005 255)",
      "band-muted": "oklch(0.78 0.03 255)",
      "band-accent": "oklch(0.8 0.1 232)",
    },
    og: { from: "#0f1f4d", to: "#1d4ed8", text: "#ffffff" },
  },
  teal: {
    light: {
      primary: "oklch(0.45 0.085 200)",
      "primary-foreground": "oklch(0.99 0 0)",
      accent: "oklch(0.955 0.022 195)",
      "accent-foreground": "oklch(0.3 0.05 200)",
      ring: "oklch(0.55 0.09 200)",
      highlight: "oklch(0.46 0.085 200)",
      surface: "oklch(0.975 0.008 200)",
      band: "oklch(0.28 0.05 215)",
      "band-foreground": "oklch(0.985 0.004 200)",
      "band-muted": "oklch(0.84 0.03 200)",
      "band-accent": "oklch(0.85 0.1 185)",
    },
    dark: {
      primary: "oklch(0.76 0.1 195)",
      "primary-foreground": "oklch(0.2 0.04 200)",
      accent: "oklch(0.29 0.035 200)",
      "accent-foreground": "oklch(0.96 0.005 200)",
      ring: "oklch(0.76 0.1 195)",
      highlight: "oklch(0.8 0.09 195)",
      surface: "oklch(0.2 0.02 210)",
      band: "oklch(0.14 0.025 215)",
      "band-foreground": "oklch(0.97 0.005 200)",
      "band-muted": "oklch(0.78 0.03 200)",
      "band-accent": "oklch(0.82 0.1 185)",
    },
    og: { from: "#0b3a44", to: "#0e7490", text: "#ffffff" },
  },
  maroon: {
    light: {
      primary: "oklch(0.42 0.13 18)",
      "primary-foreground": "oklch(0.99 0 0)",
      accent: "oklch(0.96 0.018 30)",
      "accent-foreground": "oklch(0.32 0.08 18)",
      ring: "oklch(0.52 0.14 18)",
      highlight: "oklch(0.44 0.13 18)",
      surface: "oklch(0.976 0.008 50)",
      band: "oklch(0.27 0.07 15)",
      "band-foreground": "oklch(0.985 0.005 60)",
      "band-muted": "oklch(0.85 0.03 50)",
      "band-accent": "oklch(0.85 0.11 85)",
    },
    dark: {
      primary: "oklch(0.76 0.11 20)",
      "primary-foreground": "oklch(0.2 0.04 18)",
      accent: "oklch(0.29 0.035 18)",
      "accent-foreground": "oklch(0.96 0.005 30)",
      ring: "oklch(0.76 0.11 20)",
      highlight: "oklch(0.82 0.1 70)",
      surface: "oklch(0.2 0.02 20)",
      band: "oklch(0.14 0.03 15)",
      "band-foreground": "oklch(0.97 0.005 60)",
      "band-muted": "oklch(0.8 0.03 50)",
      "band-accent": "oklch(0.84 0.11 85)",
    },
    og: { from: "#4a0f17", to: "#8f1d2c", text: "#ffffff" },
  },
};

/** Base tokens with a colour preset applied. */
export function withPreset(preset: ColorPresetName, t: Tokens = tokens): Tokens {
  const p = COLOR_PRESETS[preset];
  return {
    ...t,
    colors: { light: { ...t.colors.light, ...p.light }, dark: { ...t.colors.dark, ...p.dark } },
    og: p.og,
  };
}

function declarations(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([name, value]) => `--${name}:${value};`)
    .join("");
}

/** Serialise tokens (with a colour preset) to CSS custom properties for :root (light) and .dark. */
export function tokensToCss(preset: ColorPresetName, base: Tokens = tokens): string {
  const t = withPreset(preset, base);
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
