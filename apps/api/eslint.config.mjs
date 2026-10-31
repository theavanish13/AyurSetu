import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";

export default [
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/no-explicit-any": "off",
      "no-restricted-imports": [
        "error",
        {
          "patterns": [
            {
              "group": [
                "**/modules/*/**",
                "!**/modules/*",
                "!**/modules/*/dto/**",
                "!**/modules/*/*.module"
              ],
              "message": "Illegal deep module import. Cross-module imports must strictly target the module public entry point (e.g. import { ProductsService } from '../products')."
            }
          ]
        }
      ],
    },
  },
  {
    files: ["**/*.spec.ts", "**/*.test.ts"],
    rules: {
      "no-restricted-imports": "off",
    },
  },
];
