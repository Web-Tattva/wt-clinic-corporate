/**
 * pnpm images
 *
 * Converts every .jpg/.jpeg/.png under public/images to WebP next to the original:
 * max 1920px wide (never upscaled), quality 75. Prints the src/width/height to paste
 * into content/data JSON. Originals are kept; delete them once the JSON points at .webp.
 *
 * Why: the static export has no image optimiser, so images must be optimised before
 * they ship. Do not use large SVG illustrations as content images either: rasterising
 * one cost about 1 s of main-thread time in Lighthouse on this template.
 */
import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

import sharp from "sharp";

const root = join(process.cwd(), "public", "images");
const MAX_WIDTH = 1920;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

async function main() {
  const inputs = walk(root).filter((file) => /\.(jpe?g|png)$/i.test(file));
  if (inputs.length === 0) {
    console.log("No .jpg/.jpeg/.png files in public/images.");
    return;
  }

  for (const input of inputs) {
    const output = input.replace(/\.(jpe?g|png)$/i, ".webp");
    const info = await sharp(input)
      .rotate() // respect EXIF orientation
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(output);
    const src = `/${relative(join(process.cwd(), "public"), output).split("\\").join("/")}`;
    const before = Math.round(statSync(input).size / 1024);
    const after = Math.round(info.size / 1024);
    console.log(`${src}  width: ${info.width}, height: ${info.height}  (${before} KB -> ${after} KB)`);
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
