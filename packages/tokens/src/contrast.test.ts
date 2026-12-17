import { beforeAll, describe, expect, it } from "vitest";
import { compileTokens, requireResolved, type ResolvedTheme } from "./compile";

const BRAND = "blend-n-bubbles";
const AA_TEXT = 4.5;
const AA_NON_TEXT = 3;

function channel(value: number): number {
  const scaled = value / 255;
  return scaled <= 0.03928 ? scaled / 12.92 : ((scaled + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  const digits = match?.[1];
  if (!digits) throw new Error(`Expected an opaque #rrggbb colour, got ${hex}.`);
  const part = (offset: number): number => channel(parseInt(digits.slice(offset, offset + 2), 16));
  return 0.2126 * part(0) + 0.7152 * part(2) + 0.0722 * part(4);
}

/** WCAG 2.1 contrast ratio between two opaque colours. */
function contrast(first: string, second: string): number {
  const firstLuminance = luminance(first);
  const secondLuminance = luminance(second);
  const light = Math.max(firstLuminance, secondLuminance);
  const dark = Math.min(firstLuminance, secondLuminance);
  return (light + 0.05) / (dark + 0.05);
}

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

describe("Blend N Bubbles theme", () => {
  let themes: ResolvedTheme[];
  let base: Map<string, string>;
  const brand = (tokenPath: string): string => requireResolved(themes, BRAND, tokenPath).toLowerCase();

  beforeAll(async () => {
    ({ resolved: themes, base } = await compileTokens());
  });

  it("uses the colours from the brand's own site", () => {
    const site = {
      "color.bnb.teal": "#003333",
      "color.bnb.teal-deep": "#002727",
      "color.bnb.caramel": "#bb8750",
      "color.bnb.caramel-ink": "#8a5a2e",
      "color.bnb.gold": "#ceaa67",
      "color.bnb.orange": "#ff9933",
      "color.bnb.cream": "#f9f6f0",
      "color.bnb.blush": "#f9e4db",
      "color.bnb.ink": "#333333",
      "color.bnb.ink-soft": "#666666",
    };
    for (const [tokenPath, hex] of Object.entries(site)) {
      expect(base.get(tokenPath)?.toLowerCase(), tokenPath).toBe(hex);
    }
  });

  it("puts deep teal on the primary button and cream behind the page", () => {
    expect(brand("button.primary.background")).toBe("#003333");
    expect(brand("color.background")).toBe("#f9f6f0");
    expect(brand("color.secondary")).toBe("#bb8750");
    expect(brand("color.accent")).toBe("#ff9933");
  });

  it("no longer references the removed milk, boba or matcha palettes", () => {
    for (const tokenPath of base.keys()) {
      expect(tokenPath).not.toMatch(/^color\.(milk|boba|matcha)\./);
    }
  });

  it.each([
    ["color.foreground", "color.background"],
    ["color.card-foreground", "color.card"],
    ["color.popover-foreground", "color.popover"],
    ["color.primary-foreground", "color.primary"],
    ["color.primary-foreground", "color.primary-hover"],
    ["color.secondary-foreground", "color.secondary"],
    ["color.secondary-foreground", "color.secondary-hover"],
    ["color.muted-foreground", "color.muted"],
    ["color.muted-foreground", "color.background"],
    ["color.muted-foreground", "color.card"],
    ["color.accent-foreground", "color.accent"],
    ["color.accent-foreground", "color.accent-hover"],
    ["color.destructive-foreground", "color.destructive"],
    ["color.destructive-foreground", "color.destructive-hover"],
    ["color.success-foreground", "color.success"],
    ["color.warning-foreground", "color.warning"],
    ["color.primary", "color.background"],
    ["color.primary", "color.card"],
    ["color.primary", "color.popover"],
    ["color.primary", "color.muted"],
    ["color.foreground", "color.muted"],
    ["color.muted-foreground", "color.popover"],
    ["color.destructive", "color.background"],
    ["color.destructive", "color.card"],
    ["color.destructive", "color.popover"],
  ])("%s on %s meets WCAG AA for text", (text, surface) => {
    expect(contrast(brand(text), brand(surface))).toBeGreaterThanOrEqual(AA_TEXT);
  });

  it.each([
    ["color.input", "color.background"],
    ["color.ring", "color.background"],
    ["color.ring", "color.card"],
    ["color.input", "color.muted"],
  ])("%s against %s meets WCAG AA for controls", (control, surface) => {
    expect(contrast(brand(control), brand(surface))).toBeGreaterThanOrEqual(AA_NON_TEXT);
  });
});
