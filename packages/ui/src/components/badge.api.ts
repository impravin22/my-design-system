import type { ComponentDoc } from "../lib/component-doc";

export const badgeApi = {
  name: "Badge",
  slug: "badge",
  description: "Compact status label.",
  props: [
    {
      name: "variant",
      type: '"neutral" | "primary" | "success" | "warning" | "destructive"',
      defaultValue: '"neutral"',
      description: "Semantic color.",
    },
  ],
} as const satisfies ComponentDoc;
