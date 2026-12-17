import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { brandThemes } from "./brands/index";
import { builtinThemes, type ThemeDefinition } from "./themes";

const tokensDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "tokens");

export interface RawToken {
  path: string;
  value: string;
  type: string | undefined;
  description: string | undefined;
}

export interface ResolvedTheme {
  theme: ThemeDefinition;
  tokens: Map<string, string>;
}

const REFERENCE_SOURCE = "\\{([a-zA-Z0-9.-]+)\\}";

/** Base tokens a brand theme may replace for itself: typeface, weights and corner radii. */
const BRAND_OVERRIDES = /^(font\.(family|weight)|radius)\./;

const tailwindVars: Record<string, string> = {
  "color.background": "--color-background",
  "color.foreground": "--color-foreground",
  "color.card": "--color-card",
  "color.card-foreground": "--color-card-foreground",
  "color.popover": "--color-popover",
  "color.popover-foreground": "--color-popover-foreground",
  "color.primary": "--color-primary",
  "color.primary-foreground": "--color-primary-foreground",
  "color.primary-hover": "--color-primary-hover",
  "color.secondary": "--color-secondary",
  "color.secondary-foreground": "--color-secondary-foreground",
  "color.secondary-hover": "--color-secondary-hover",
  "color.muted": "--color-muted",
  "color.muted-foreground": "--color-muted-foreground",
  "color.accent": "--color-accent",
  "color.accent-foreground": "--color-accent-foreground",
  "color.accent-hover": "--color-accent-hover",
  "color.destructive": "--color-destructive",
  "color.destructive-foreground": "--color-destructive-foreground",
  "color.destructive-hover": "--color-destructive-hover",
  "color.success": "--color-success",
  "color.success-foreground": "--color-success-foreground",
  "color.warning": "--color-warning",
  "color.warning-foreground": "--color-warning-foreground",
  "color.border": "--color-border",
  "color.input": "--color-input",
  "color.ring": "--color-ring",
  "color.overlay": "--color-overlay",
  "button.primary.background": "--color-button-primary",
  "button.primary.foreground": "--color-button-primary-foreground",
  "button.primary.hover": "--color-button-primary-hover",
  "button.secondary.background": "--color-button-secondary",
  "button.secondary.foreground": "--color-button-secondary-foreground",
  "button.secondary.hover": "--color-button-secondary-hover",
  "button.secondary.border": "--color-button-secondary-border",
  "button.destructive.background": "--color-button-destructive",
  "button.destructive.foreground": "--color-button-destructive-foreground",
  "button.destructive.hover": "--color-button-destructive-hover",
  "input.background": "--color-input-background",
  "input.foreground": "--color-input-foreground",
  "input.border": "--color-input-border",
  "input.placeholder": "--color-input-placeholder",
  "radius.sm": "--radius-sm",
  "radius.md": "--radius-md",
  "radius.lg": "--radius-lg",
  "radius.xl": "--radius-xl",
  "radius.full": "--radius-full",
  "font.family.sans": "--font-sans",
  "font.family.mono": "--font-mono",
  "font.weight.medium": "--font-weight-medium",
  "shadow.sm": "--shadow-sm",
  "shadow.md": "--shadow-md",
  "shadow.lg": "--shadow-lg",
};

export function cssVar(tokenPath: string): string {
  return `--ds-${tokenPath.replaceAll(".", "-")}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isLeaf(value: unknown): value is { $value: unknown; $type?: unknown; $description?: unknown } {
  return isRecord(value) && "$value" in value;
}

export function collectTokens(
  node: unknown,
  tokenPath: string[] = [],
  inheritedType: string | undefined = undefined,
  out: Map<string, RawToken> = new Map(),
): Map<string, RawToken> {
  if (!isRecord(node)) return out;
  const groupType = typeof node.$type === "string" ? node.$type : inheritedType;

  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith("$")) continue;
    const next = [...tokenPath, key];
    if (isLeaf(value)) {
      if (typeof value.$value !== "string" && typeof value.$value !== "number") {
        throw new Error(`Token ${next.join(".")} is missing a string $value.`);
      }
      out.set(next.join("."), {
        path: next.join("."),
        value: String(value.$value),
        type: typeof value.$type === "string" ? value.$type : groupType,
        description: typeof value.$description === "string" ? value.$description : undefined,
      });
      continue;
    }
    collectTokens(value, next, groupType, out);
  }

  return out;
}

export function resolveTokens(tokens: Map<string, RawToken>): Map<string, string> {
  const resolved = new Map<string, string>();

  function resolveValue(raw: string, stack: string[]): string {
    return raw.replace(new RegExp(REFERENCE_SOURCE, "g"), (_match, ref: string) => {
      if (stack.includes(ref)) {
        throw new Error(`Cyclic token reference: ${[...stack, ref].join(" -> ")}`);
      }
      const token = tokens.get(ref);
      if (!token) {
        throw new Error(`Unresolved token reference {${ref}}.`);
      }
      return resolveValue(token.value, [...stack, ref]);
    });
  }

  for (const [tokenPath, token] of tokens) {
    const value = resolveValue(token.value, [tokenPath]);
    if (new RegExp(REFERENCE_SOURCE).test(value)) {
      throw new Error(`Token ${tokenPath} still contains a reference after resolution: ${value}`);
    }
    resolved.set(tokenPath, value);
  }

  return resolved;
}

async function readTokenFile(relativePath: string): Promise<Map<string, RawToken>> {
  const file = path.join(tokensDir, relativePath);
  const parsed: unknown = JSON.parse(await readFile(file, "utf8"));
  return collectTokens(parsed);
}

function mergeTokens(...groups: Map<string, RawToken>[]): Map<string, RawToken> {
  const merged = new Map<string, RawToken>();
  for (const group of groups) {
    for (const [key, token] of group) merged.set(key, token);
  }
  return merged;
}

function sortedEntries(tokens: Map<string, string>, prefix?: string): [string, string][] {
  return [...tokens.entries()]
    .filter(([tokenPath]) => (prefix ? tokenPath.startsWith(prefix) : true))
    .sort(([a], [b]) => a.localeCompare(b));
}

function declarationBlock(selector: string, lines: string[], scheme?: string): string {
  const body = [...(scheme ? [`  color-scheme: ${scheme};`] : []), ...lines];
  return `${selector} {\n${body.join("\n")}\n}`;
}

/**
 * The base tokens a theme replaces for itself. Built-in themes share the whole base layer, and a
 * brand may only replace its type and radii, so a brand can never change spacing or another palette.
 */
export function baseOverrides(
  theme: ThemeDefinition,
  layer: ReadonlyMap<string, RawToken>,
  base: ReadonlyMap<string, RawToken>,
): Set<string> {
  const overrides = [...layer.keys()].filter((tokenPath) => base.has(tokenPath));
  for (const tokenPath of overrides) {
    if (theme.builtin || !BRAND_OVERRIDES.test(tokenPath)) {
      throw new Error(`Theme "${theme.id}" cannot override base token ${tokenPath}.`);
    }
  }
  return new Set(overrides);
}

export async function loadLayers(): Promise<{
  base: Map<string, RawToken>;
  component: Map<string, RawToken>;
  semantic: Map<string, Map<string, RawToken>>;
  themes: ThemeDefinition[];
}> {
  const themes: ThemeDefinition[] = [...builtinThemes, ...brandThemes];
  const base = await readTokenFile("base.tokens.json");
  const component = await readTokenFile("component.tokens.json");
  const semantic = new Map<string, Map<string, RawToken>>();

  for (const theme of themes) {
    semantic.set(theme.id, await readTokenFile(theme.source));
  }

  return { base, component, semantic, themes };
}

export async function compileTokens(): Promise<{
  tokensCss: string;
  themeCss: string;
  resolved: ResolvedTheme[];
  base: Map<string, string>;
}> {
  const { base, component, semantic, themes } = await loadLayers();
  const semanticPaths = new Set<string>();

  for (const theme of themes) {
    const layer = semantic.get(theme.id);
    if (!layer) throw new Error(`Missing semantic layer for ${theme.id}.`);
    const overrides = baseOverrides(theme, layer, base);
    for (const tokenPath of layer.keys()) {
      if (!overrides.has(tokenPath)) semanticPaths.add(tokenPath);
    }
  }

  for (const theme of themes) {
    const layer = semantic.get(theme.id);
    if (!layer) continue;
    for (const tokenPath of semanticPaths) {
      if (!layer.has(tokenPath)) {
        throw new Error(`Theme "${theme.id}" is missing semantic token ${tokenPath}.`);
      }
    }
  }

  const resolvedBase = resolveTokens(base);
  const resolvedThemes: ResolvedTheme[] = [];

  for (const theme of themes) {
    const layer = semantic.get(theme.id);
    if (!layer) throw new Error(`Missing semantic layer for ${theme.id}.`);
    const merged = mergeTokens(base, layer, component);
    const resolved = resolveTokens(merged);
    for (const tokenPath of base.keys()) {
      if (!layer.has(tokenPath)) resolved.delete(tokenPath);
    }
    resolvedThemes.push({ theme, tokens: resolved });
  }

  const primitiveLines = sortedEntries(resolvedBase).map(
    ([tokenPath, value]) => `  ${cssVar(tokenPath)}: ${value};`,
  );

  const themeBlocks = resolvedThemes.map(({ theme, tokens }) => {
    const selector =
      theme.id === "light" ? `:root,\n[data-theme="light"]` : `[data-theme="${theme.id}"]`;
    const lines = sortedEntries(tokens).map(([tokenPath, value]) => `  ${cssVar(tokenPath)}: ${value};`);
    return declarationBlock(selector, lines, theme.scheme);
  });

  const tokensCss = [
    "/* Generated from W3C design tokens. Do not edit by hand. */",
    declarationBlock(":root", primitiveLines),
    ...themeBlocks,
    "",
  ].join("\n\n");

  const themeMappings = Object.entries(tailwindVars)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([tokenPath, variable]) => `  ${variable}: var(${cssVar(tokenPath)});`);

  const themeCss = [
    tokensCss.trimEnd(),
    "",
    "/* Tailwind CSS v4 utilities track the runtime token variables. */",
    "@theme inline {",
    ...themeMappings,
    "}",
    "",
  ].join("\n");

  return { tokensCss, themeCss, resolved: resolvedThemes, base: resolvedBase };
}

export function requireResolved(themes: ResolvedTheme[], themeId: string, tokenPath: string): string {
  const theme = themes.find((entry) => entry.theme.id === themeId);
  const value = theme?.tokens.get(tokenPath);
  if (!theme || value === undefined) {
    throw new Error(`Expected ${themeId} to resolve ${tokenPath}.`);
  }
  return value;
}
