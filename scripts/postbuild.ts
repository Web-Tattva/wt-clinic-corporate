/**
 * Runs after `next build` (static export only).
 *
 * Works around a Next.js 16 static-export bug on Windows: prefetch segment files are
 * written as nested folders (out/about/__next.about/__PAGE__.txt) because the exporter
 * joins Windows paths with "\" but only converts "/" to ".". The client router requests
 * the flat name (out/about/__next.about.__PAGE__.txt), so every prefetch 404s and logs
 * console errors. This flattens them. On Linux/macOS (and Vercel) there is nothing to do.
 *
 * Also deletes placeholder pages generated for empty lists (see EMPTY_STATIC_PARAM).
 */
import { existsSync, readdirSync, renameSync, rmSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

import { EMPTY_STATIC_PARAM } from "../src/lib/routes";

const outDir = join(process.cwd(), "out");

if (process.env.WT_OUTPUT === "server" || !existsSync(outDir)) {
  process.exit(0);
}

function walk(dir: string, visit: (path: string) => void) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      visit(path);
      if (existsSync(path)) walk(path, visit);
    }
  }
}

function filesIn(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? filesIn(path) : [path];
  });
}

let moved = 0;
walk(outDir, (dir) => {
  const name = dir.split(sep).pop() ?? "";
  if (!name.startsWith("__next.")) return;
  const parent = join(dir, "..");
  for (const file of filesIn(dir)) {
    const flat = `${name}.${relative(dir, file).split(sep).join(".")}`;
    renameSync(file, join(parent, flat));
    moved += 1;
  }
  rmSync(dir, { recursive: true, force: true });
});

let removed = 0;
walk(outDir, (dir) => {
  if (dir.split(sep).pop() === EMPTY_STATIC_PARAM) {
    rmSync(dir, { recursive: true, force: true });
    removed += 1;
    const parent = join(dir, "..");
    if (readdirSync(parent).length === 0) rmSync(parent, { recursive: true, force: true });
  }
});

if (removed > 0) console.log(`postbuild: removed ${removed} empty-list placeholder page(s)`);
if (moved > 0) console.log(`postbuild: flattened ${moved} prefetch segment file(s) in out/`);
