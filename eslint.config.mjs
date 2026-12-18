import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import storybook from "eslint-plugin-storybook";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
   { ignores: ["dist", "storybook-static", "coverage", "node_modules"] },
   js.configs.recommended,
   ...tseslint.configs.recommended,
   {
      files: ["**/*.{ts,tsx}"],
      languageOptions: { globals: { ...globals.browser } },
      plugins: { "react-hooks": reactHooks },
      rules: {
         ...reactHooks.configs.recommended.rules,
         "@typescript-eslint/no-unused-vars": [
            "error",
            { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
         ],
      },
   },
   ...storybook.configs["flat/recommended"]
);
