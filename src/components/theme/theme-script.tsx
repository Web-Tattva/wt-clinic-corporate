import type { Site } from "@/lib/schema";

import { THEME_STORAGE_KEY } from "./theme-constants";

/**
 * Inline, render-blocking script in <head> that applies the light/dark class before
 * first paint (no flash). Server component: renders a plain <script> tag.
 * The user's choice (from ThemeToggle) wins when the toggle is enabled.
 */
export function ThemeScript({ site }: { site: Site }) {
  const mode = JSON.stringify(site.theme.defaultMode);
  const allowUserChoice = site.features.themeToggle ? "true" : "false";
  const code = `(function(){try{var d=document.documentElement,t=${mode},s=${allowUserChoice}?localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)}):null;if(s==="light"||s==="dark")t=s;if(t==="system")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.classList.toggle("dark",t==="dark");}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
