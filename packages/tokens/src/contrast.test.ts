import { beforeAll, describe, expect, it } from "vitest";
import { brandThemes } from "./brands/index";
import { compileTokens, requireResolved, type ResolvedTheme } from "./compile";
import { AA_NON_TEXT, AA_TEXT, contrast } from "./contrast";
import { builtinThemes } from "./themes";

describe("contrast", () => {
  it("matches the WCAG reference values", () => {
    expect(contrast("#ffffff", "#000000")).toBeCloseTo(21, 5);
    expect(contrast("#333333", "#333333")).toBe(1);
    expect(contrast("#767676", "#ffffff")).toBeCloseTo(4.54, 2);
  });

  it("is symmetric", () => {
    expect(contrast("#003333", "#f9f6f0")).toBe(contrast("#f9f6f0", "#003333"));
  });

  it("rejects colours it cannot measure", () => {
    expect(() => contrast("#00272780", "#ffffff")).toThrow("opaque");
    expect(() => contrast("teal", "#ffffff")).toThrow("opaque");
  });
});

const textPairs = [
  ["foreground", "background"],
  ["card-foreground", "card"],
  ["popover-foreground", "popover"],
  ["primary-foreground", "primary"],
  ["primary-foreground", "primary-hover"],
  ["secondary-foreground", "secondary"],
  ["secondary-foreground", "secondary-hover"],
  ["muted-foreground", "muted"],
  ["muted-foreground", "background"],
  ["muted-foreground", "card"],
  ["muted-foreground", "popover"],
  ["accent-foreground", "accent"],
  ["accent-foreground", "accent-hover"],
  ["destructive-foreground", "destructive"],
  ["destructive-foreground", "destructive-hover"],
  ["success-foreground", "success"],
  ["warning-foreground", "warning"],
  ["primary", "background"],
  ["primary", "card"],
  ["primary", "popover"],
  ["primary", "muted"],
  ["foreground", "muted"],
  ["destructive", "background"],
  ["destructive", "card"],
  ["destructive", "popover"],
] as const;

const controlPairs = [
  ["input", "background"],
  ["input", "card"],
  ["input", "muted"],
  ["ring", "background"],
  ["ring", "card"],
] as const;

describe.each([...builtinThemes, ...brandThemes].map((theme) => theme.id))("%s theme", (id) => {
  let themes: ResolvedTheme[];
  const value = (role: string): string => requireResolved(themes, id, `color.${role}`);

  beforeAll(async () => {
    ({ resolved: themes } = await compileTokens());
  });

  it.each(textPairs)("%s on %s meets WCAG AA for text", (text, surface) => {
    expect(contrast(value(text), value(surface))).toBeGreaterThanOrEqual(AA_TEXT);
  });

  it.each(controlPairs)("%s against %s meets WCAG AA for controls", (control, surface) => {
    expect(contrast(value(control), value(surface))).toBeGreaterThanOrEqual(AA_NON_TEXT);
  });
});

describe("secondary button edge", () => {
  it("shows in High contrast, where the button has the colour of the page", async () => {
    const { resolved } = await compileTokens();
    const edge = requireResolved(resolved, "high-contrast", "button.secondary.border");
    expect(requireResolved(resolved, "high-contrast", "button.secondary.background")).toBe(
      requireResolved(resolved, "high-contrast", "color.background"),
    );
    expect(contrast(edge, requireResolved(resolved, "high-contrast", "color.background"))).toBeGreaterThanOrEqual(AA_NON_TEXT);
  });

  it("stays invisible in the other themes", async () => {
    const { resolved } = await compileTokens();
    for (const { theme, tokens } of resolved.filter((entry) => entry.theme.id !== "high-contrast")) {
      expect(tokens.get("button.secondary.border"), theme.id).toBe("transparent");
    }
  });
});
