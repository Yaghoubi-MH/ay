/**
 * Style Dictionary config.
 * - tokens.css: all tokens (brand, alias, mapped) in :root with var() refs.
 * - theme-tokens.css: only mapped tokens as @theme for Tailwind (--color-*: var(--mapped-*)).
 */

import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname);

/** @type {import('style-dictionary').Config} */
const config = {
  source: [join(root, "src/desgin-system/tokens.json")],
  hooks: {
    formats: {
      /**
       * Outputs @theme inline for Tailwind from mapped tokens.
       * Each typography property is a separate utility (text-*, font-*, leading-*, tracking-*).
       */
      "tailwind-theme": (args) => {
        const allTokens = args.dictionary?.allTokens ?? args.allTokens ?? [];
        const mappedTokens = allTokens.filter(
          (t) => t && Array.isArray(t.path) && t.path[0] === "mapped"
        );
        const varName = (t) => t.name || t.path.join("-");

        const themeCategory = {
          colors: "color",
          spacing: "spacing",
          sizing: "spacing",
          radius: "radius",
        };
        const typographyPrefix = {
          "font-family": "font",
          "font-size": "text",
          "font-weight": "font-weight",
          "line-height": "leading",
          "letter-spacing": "tracking",
        };

        const lines = mappedTokens.map((t) => {
          let prefix;
          let themeKey;

          if (t.path[1] === "typography" && typographyPrefix[t.path[2]]) {
            prefix = typographyPrefix[t.path[2]];
            themeKey = t.path.slice(3).join("-");
          } else if (t.path[1] === "border" && t.path[2] === "width") {
            prefix = "border-width";
            themeKey = t.path.slice(3).join("-");
          } else {
            prefix = themeCategory[t.path[1]] ?? t.path[1];
            themeKey =
              t.path.length > 2 ? t.path.slice(2).join("-") : t.path[t.path.length - 1];
          }

          return `  --${prefix}-${themeKey}: var(--${varName(t)});`;
        });

        if (lines.length === 0) {
          return "/* No mapped tokens */\n";
        }
        return `/** Do not edit directly, auto-generated from tokens.json */\n\n@theme inline {\n${lines.join("\n")}\n}\n`;
      },
    },
  },
  platforms: {
    css: {
      transformGroup: "css",
      buildPath: join(root, "src", "styles"),
      files: [
        {
          destination: "tokens.css",
          format: "css/variables",
          options: {
            selector: ":root",
            outputReferences: true,
          },
        },
        {
          destination: "theme-tokens.css",
           format: "tailwind-theme",
        },
      ],
    },
  },
};

export default config;
