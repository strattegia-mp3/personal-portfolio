import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    // MDXRemote accepts arbitrary component props; this adapter is the typed
    // boundary between untyped MDX nodes and the design-system components.
    files: ["src/components/mdx/mdx.tsx", "src/utils/utils.ts"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
]);
