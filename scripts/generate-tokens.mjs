import fs from "fs";

import generateCssVariables from "../src/desgin-system/build-tokens.mjs";
import tokens from "../src/desgin-system/tokens.json" with { type: "json" };

function getByPath(root, path) {
  const value = path.split(".").reduce((acc, key) => {
    const res = acc ? acc[key] : undefined;
    return res;
  }, root);

  return value;
}

function resolveValue(value, root) {
  if (typeof value === "string") {
    const resolved = value.replace(/{{\s*([\s\S]+?)\s*}}/g, (_, path) => {
      const v = getByPath(root, path.trim());

      return v !== undefined ? v : "";
    });

    return resolved;
  }

  if (Array.isArray(value)) {
    const resolvedArray = value.map((item) => resolveValue(item, root));

    return resolvedArray;
  }

  if (value && typeof value === "object") {
    const newObj = {};
    for (const k in value) {
      newObj[k] = resolveValue(value[k], root);
    }

    return newObj;
  }

  return value;
}

export function resolveRefs(obj, maxPasses = 5) {
  let prev;
  let result = obj;

  for (let i = 0; i < maxPasses; i++) {
    prev = JSON.stringify(result);
    result = resolveValue(result, result);
    if (prev === JSON.stringify(result)) {
      break;
    }
  }

  return result;
}

const resolveTokens = resolveRefs(tokens);

const css = generateCssVariables(resolveTokens);
fs.writeFileSync("src/styles/tokens.css", css);
