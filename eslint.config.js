import { FlatCompat } from "@eslint/eslintrc";
import tseslint from "@typescript-eslint/eslint-plugin";
// @ts-ignore -- no types for this plugin
import drizzle from "eslint-plugin-drizzle";
import { fileURLToPath } from "node:url";

const compat = new FlatCompat({
  baseDirectory: fileURLToPath(new URL(".", import.meta.url)),
});

/**
 * Ensure the value is returned as an array.
 * @param {unknown} value
 * @returns {unknown[]}
 */
function ensureConfigArray(value) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

export default [
  {
    ignores: [".next"],
  },
  ...compat.extends("next/core-web-vitals"),
  {
    files: ["**/*.ts", "**/*.tsx"],
    // Register both plugins so rules like "@typescript-eslint/..." work
    plugins: {
      drizzle,
      "@typescript-eslint": tseslint,
    },
    // Provide a TypeScript parser and type-aware parser options
    languageOptions: {
      parser: "@typescript-eslint/parser",
      parserOptions: {
        // point to your tsconfig for type-aware rules
        project: ["./tsconfig.json"],
      },
    },
    extends: [
      ...ensureConfigArray(tseslint.configs?.recommended),
      ...ensureConfigArray(tseslint.configs?.recommendedTypeChecked),
      ...ensureConfigArray(tseslint.configs?.stylisticTypeChecked),
    ],
    rules: {
      "@typescript-eslint/array-type": "off",
      "@typescript-eslint/consistent-type-definitions": "off",
      "@typescript-eslint/consistent-type-imports": [
        "warn",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/require-await": "off",
      "@typescript-eslint/no-misused-promises": [
        "error",
        { checksVoidReturn: { attributes: false } },
      ],
      "drizzle/enforce-delete-with-where": [
        "error",
        { drizzleObjectName: ["db", "ctx.db"] },
      ],
      "drizzle/enforce-update-with-where": [
        "error",
        { drizzleObjectName: ["db", "ctx.db"] },
      ],
    },
  },
  {
    linterOptions: {
      reportUnusedDisableDirectives: true,
    },
    languageOptions: {
      parserOptions: {
        // keep projectService if you want the TypeScript language service integration
        projectService: true,
      },
    },
  },
];
