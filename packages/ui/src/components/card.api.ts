import type { ComponentDoc } from "../lib/component-doc";

export const cardApi = {
  name: "Card",
  slug: "card",
  description: "Surface for a heading, body, and optional footer. Colors follow the card component tokens.",
  props: [
    {
      name: "children",
      type: "ReactNode",
      required: true,
      description: "Card.Header, Card.Content, and Card.Footer.",
    },
  ],
} as const satisfies ComponentDoc;
