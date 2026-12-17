import type { ThemeDefinition } from "../themes";

/**
 * Brand themes plug in beside the built-in set.
 * Add a semantic token file and register it here. Component code stays untouched:
 * semantic aliases resolve into the same component token names. A brand file may also replace the
 * base typeface, font weights and corner radii for its own theme.
 */
export const brandThemes = [
  {
    id: "blend-n-bubbles",
    label: "Blend N Bubbles",
    description: "Deep teal and light terracotta on warm paper, with Open Sans and pill buttons.",
    scheme: "light",
    source: "semantic/blend-n-bubbles.tokens.json",
    builtin: false,
  },
] as const satisfies readonly ThemeDefinition[];

export type BrandThemeId = (typeof brandThemes)[number]["id"];
