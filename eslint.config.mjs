import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Our <Image> primitive (src/components/primitives/image.tsx) takes an `image`
      // object whose `alt` is required by the zod schema and TypeScript, so the
      // name-based check misfires. Plain <img> elements are still checked.
      "jsx-a11y/alt-text": ["warn", { elements: ["img"], img: [] }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
