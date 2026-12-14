import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // The site is a static export with unoptimized images, so a plain <img> is right.
  { rules: { "@next/next/no-img-element": "off" } },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Vendored shadcn / Magic UI components, kept as the registry ships them.
    "src/components/ui/**",
    // Vendored by flow's policy-install; rewritten on each install.
    ".github/flow/**",
  ]),
]);

export default eslintConfig;
