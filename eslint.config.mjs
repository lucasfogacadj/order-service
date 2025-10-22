import js from "@eslint/js";
import globals from "globals";
import jestPlugin from "eslint-plugin-jest";
import prettier from "eslint-config-prettier";

export default [
  {
    ignores: ["node_modules/", "coverage/", "docs/architecture.png"],
  },
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: {
        ...globals.node,
        ...globals.es2021,
      },
    },
    plugins: {
      jest: jestPlugin,
    },
    rules: {
      ...prettier.rules,
      "no-console": "off",
    },
  },
  {
    files: ["test/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
    plugins: {
      jest: jestPlugin,
    },
    rules: {
      "jest/no-disabled-tests": "warn",
      "jest/expect-expect": "off",
    },
  },
];
