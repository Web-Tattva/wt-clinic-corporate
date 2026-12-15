import { ImageResponse } from "next/og";

import { getSite } from "@/lib/data";
import { OG_IMAGE_SIZE } from "@/lib/seo/og";
import { COLOR_PRESETS } from "@/theme/tokens";

// Prerendered at build time to out/og.png (a real .png file, so every static host
// serves it as image/png). Referenced by every page via src/lib/seo/metadata.ts.
export const dynamic = "force-static";

/**
 * Branded 1200x630 social image from site.json (name, tagline, city).
 * Colours come from the active colour preset's `og` (hex, because the OG renderer does not support oklch()).
 * To use a photo instead: delete this folder and put a 1200x630 og.png in /public.
 */
export async function GET() {
  const site = await getSite();
  const og = COLOR_PRESETS[site.theme.colorPreset].og;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: `linear-gradient(135deg, ${og.from} 0%, ${og.to} 100%)`,
          color: og.text,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, opacity: 0.85 }}>
          {site.contact.address.city}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
            {site.business.name}
          </div>
          <div style={{ display: "flex", fontSize: 38, opacity: 0.9, lineHeight: 1.25 }}>
            {site.business.tagline}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, opacity: 0.85 }}>
          {site.url.replace(/^https?:\/\//, "")}
        </div>
      </div>
    ),
    OG_IMAGE_SIZE,
  );
}
