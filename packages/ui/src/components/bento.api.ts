import type { ComponentDoc } from "../lib/component-doc";

export const bentoApi = {
  name: "Bento",
  slug: "bento",
  description: "A few stories of unequal weight, as tiles in a grid: one large, the rest small. They stack on a phone. These props belong to BentoTile.",
  props: [
    { name: "size", type: '"small" | "half" | "large"', defaultValue: '"small"', description: "Two, three or four of the six columns. Large is also two rows tall." },
    { name: "tone", type: '"muted" | "primary" | "secondary" | "accent"', defaultValue: '"muted"', description: "The surface. Use primary for the one tile that matters most." },
  ],
} as const satisfies ComponentDoc;
