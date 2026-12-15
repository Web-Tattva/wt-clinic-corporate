/**
 * Names of the colour presets. Plain strings only (no imports), so the zod schema in
 * src/lib/schema.ts can validate site.json `theme.colorPreset` without pulling theme
 * code into client bundles. The presets themselves live in ./tokens.ts (COLOR_PRESETS).
 * Font pairings are chosen in ./fonts.ts.
 */
export const COLOR_PRESET_NAMES = ["navy", "teal", "maroon"] as const;
export type ColorPresetName = (typeof COLOR_PRESET_NAMES)[number];
