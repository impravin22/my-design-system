export type ColorScheme = "light" | "dark";

export interface ThemeDefinition {
  id: string;
  label: string;
  description: string;
  scheme: ColorScheme;
  source: string;
  builtin: boolean;
}

/** Themes that ship as part of the core system. */
export const builtinThemes = [
  {
    id: "light",
    label: "Light",
    description: "Default ink-on-paper theme.",
    scheme: "light",
    source: "semantic/light.tokens.json",
    builtin: true,
  },
  {
    id: "dark",
    label: "Dark",
    description: "Low-glare theme for dim environments.",
    scheme: "dark",
    source: "semantic/dark.tokens.json",
    builtin: true,
  },
  {
    id: "high-contrast",
    label: "High contrast",
    description: "Black, white, and yellow with heavier borders.",
    scheme: "dark",
    source: "semantic/high-contrast.tokens.json",
    builtin: true,
  },
] as const satisfies readonly ThemeDefinition[];

export type BuiltinThemeId = (typeof builtinThemes)[number]["id"];
