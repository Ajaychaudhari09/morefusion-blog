import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",

    // Repo/tooling noise:
    ".agents/**",
    ".qodo/**",
    ".vscode/**",
    "node_modules/**",
  ]),
  {
    rules: {
      // Content pages often include apostrophes/quotes; don't fail CI over this.
      "react/no-unescaped-entities": "off",

      // This codebase uses `any` in a few integration points; keep it visible without blocking.
      "@typescript-eslint/no-explicit-any": "warn",

      // Prefer const is good, but not worth blocking builds on legacy code.
      "prefer-const": "warn",

      // React 19 guidance is evolving; don't hard-fail on this until refactors land.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
]);

export default eslintConfig;
