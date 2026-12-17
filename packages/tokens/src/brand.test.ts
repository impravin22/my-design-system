import { beforeAll, describe, expect, it } from "vitest";
import { baseOverrides, compileTokens, requireResolved, type RawToken, type ResolvedTheme } from "./compile";
import { AA_NON_TEXT, AA_TEXT, contrast } from "./contrast";
import type { ThemeDefinition } from "./themes";

const BRAND = "blend-n-bubbles";
describe("Blend N Bubbles theme", () => {
  let themes: ResolvedTheme[];
  let base: Map<string, string>;
  let tokensCss: string;
  const brand = (tokenPath: string): string => requireResolved(themes, BRAND, tokenPath).toLowerCase();

  beforeAll(async () => {
    ({ resolved: themes, base, tokensCss } = await compileTokens());
  });

  it("uses the 2026 identity palette", () => {
    const identity = {
      "color.bnb.deep-teal": "#002727",
      "color.bnb.light-terracotta": "#f9e4db",
      "color.bnb.bubble": "#ba5b4a",
      "color.bnb.deep-spice": "#cb6c42",
      "color.bnb.cream": "#f1e3c8",
      "color.bnb.midnight-meadow": "#4f5f3d",
      "color.bnb.true-ochre": "#d2953c",
      "color.bnb.burnt-toffee": "#8d5d3f",
    };
    for (const [tokenPath, hex] of Object.entries(identity)) {
      expect(base.get(tokenPath)?.toLowerCase(), tokenPath).toBe(hex);
    }
  });

  it("maps the main roles as the public site does", () => {
    expect(brand("button.primary.background")).toBe("#002727");
    expect(brand("button.primary.foreground")).toBe("#f9e4db");
    expect(brand("button.primary.hover")).toBe("#0f4443");
    expect(brand("color.background")).toBe("#fffaf7");
    expect(brand("card.background")).toBe("#f9e4db");
    expect(brand("input.border")).toBe("#7d6a62");
    expect(brand("focus.ring")).toBe("#a1452f");
  });

  it("drops every earlier palette", () => {
    for (const tokenPath of base.keys()) {
      expect(tokenPath).not.toMatch(/^color\.(milk|boba|matcha)\./);
      expect(tokenPath).not.toMatch(/^color\.bnb\.(teal|caramel|caramel-ink|gold|orange|blush|ink|ink-soft|white)$/);
    }
  });

  it("carries the brand's type and shape", () => {
    expect(brand("font.family.sans")).toContain('"open sans"');
    expect(brand("font.weight.medium")).toBe("600");
    expect(brand("button.radius")).toBe("9999px");
    expect(brand("input.radius")).toBe("0.5rem");
    expect(brand("card.radius")).toBe("1rem");
  });

  it("leaves type and shape alone in the built-in themes", () => {
    for (const { theme, tokens } of themes.filter((entry) => entry.theme.builtin)) {
      expect(tokens.get("button.radius"), theme.id).toBe("0.625rem");
      expect(tokens.get("card.radius"), theme.id).toBe("0.875rem");
      expect(tokens.has("font.family.sans"), theme.id).toBe(false);
      expect(tokens.has("radius.md"), theme.id).toBe(false);
    }
  });

  it("writes the overrides only inside the brand's own block", () => {
    const block = (id: string): string => tokensCss.split(`[data-theme="${id}"] {`)[1]?.split("}")[0] ?? "";
    expect(block(BRAND)).toContain("--ds-radius-md: 0.5rem;");
    expect(block(BRAND)).toContain("--ds-font-weight-medium: 600;");
    expect(block("dark")).not.toContain("--ds-radius-md");
    expect(block("dark")).not.toContain("--ds-font-");
  });

  it("keeps the shared defaults in the base layer", () => {
    expect(base.get("font.weight.medium")).toBe("500");
    expect(base.get("radius.md")).toBe("0.625rem");
  });

  it("gives every font variable a fallback, so an undefined one cannot void the declaration", () => {
    const families = [base.get("font.family.sans"), brand("font.family.sans")];
    for (const family of families) {
      expect(family).toMatch(/^var\(--font-[a-z-]+, [^)]+\), /);
    }
  });

  it("offers warning as a fill only, because True Ochre is too light for text", () => {
    expect(contrast(brand("color.warning"), brand("color.background"))).toBeLessThan(AA_NON_TEXT);
    expect(contrast(brand("color.warning-foreground"), brand("color.warning"))).toBeGreaterThanOrEqual(AA_TEXT);
  });
});

describe("baseOverrides", () => {
  const token = (tokenPath: string): [string, RawToken] => [
    tokenPath,
    { path: tokenPath, value: "1", type: undefined, description: undefined },
  ];
  const baseLayer = new Map([token("radius.md"), token("space.4"), token("font.family.sans"), token("color.red.700")]);
  const theme = (builtin: boolean): ThemeDefinition => ({
    id: "sample",
    label: "Sample",
    description: "Sample theme.",
    scheme: "light",
    source: "semantic/sample.tokens.json",
    builtin,
  });

  it("returns the type and radius tokens a brand replaces", () => {
    const layer = new Map([token("radius.md"), token("font.family.sans"), token("color.primary")]);
    expect([...baseOverrides(theme(false), layer, baseLayer)]).toEqual(["radius.md", "font.family.sans"]);
  });

  it("returns nothing for a layer of semantic tokens only", () => {
    expect(baseOverrides(theme(true), new Map([token("color.primary")]), baseLayer).size).toBe(0);
  });

  it.each(["space.4", "color.red.700"])("stops a brand from replacing %s", (tokenPath) => {
    expect(() => baseOverrides(theme(false), new Map([token(tokenPath)]), baseLayer)).toThrow(
      `Theme "sample" cannot override base token ${tokenPath}.`,
    );
  });

  it("stops a built-in theme from replacing any base token", () => {
    expect(() => baseOverrides(theme(true), new Map([token("radius.md")]), baseLayer)).toThrow(
      'Theme "sample" cannot override base token radius.md.',
    );
  });
});
