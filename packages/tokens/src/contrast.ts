/** Smallest WCAG AA contrast for text below 24px, or 18.66px bold. */
export const AA_TEXT = 4.5;
/** Smallest WCAG AA contrast for the parts of a control. */
export const AA_NON_TEXT = 3;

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
export function contrast(first: string, second: string): number {
  const firstLuminance = luminance(first);
  const secondLuminance = luminance(second);
  const light = Math.max(firstLuminance, secondLuminance);
  const dark = Math.min(firstLuminance, secondLuminance);
  return (light + 0.05) / (dark + 0.05);
}
