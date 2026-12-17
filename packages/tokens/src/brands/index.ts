import type { ThemeDefinition } from "../themes";

/**
 * Brand themes plug in beside the built-in set.
 * Add a semantic token file and register it here. Component code stays untouched:
 * semantic aliases resolve into the same component token names.
 */
export const brandThemes = [
  {
    id: "blend-n-bubbles",
    label: "Blend N Bubbles",
    description: "Deep teal, caramel, gold, and cream from the Blend N Bubbles site.",
    scheme: "light",
    source: "semantic/blend-n-bubbles.tokens.json",
    builtin: false,
  },
] as const satisfies readonly ThemeDefinition[];

export type BrandThemeId = (typeof brandThemes)[number]["id"];
