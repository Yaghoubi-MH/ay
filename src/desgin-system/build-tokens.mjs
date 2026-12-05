export default function generateCssVariables(obj) {
  const toVars = (o, prefix = "--") =>
    Object.entries(o)
      .map(([key, value]) => {
        if (typeof value === "object") {
          return toVars(value, `${prefix}${key}-`);
        }
        return `  ${prefix}${key}: ${value};`;
      })
      .join("\n");

  return `:root {\n${toVars(obj)}\n}`;
}
