import { brandThemes } from "./brands/index";
import { builtinThemes } from "./themes";

export { brandThemes } from "./brands/index";
export { builtinThemes } from "./themes";
export type { BrandThemeId } from "./brands/index";
export type { BuiltinThemeId, ColorScheme, ThemeDefinition } from "./themes";

export const themes = [...builtinThemes, ...brandThemes] as const;

export type ThemeId = (typeof themes)[number]["id"];
