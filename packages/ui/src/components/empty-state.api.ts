import type { ComponentDoc } from "../lib/component-doc";

export const emptyStateApi = {
  name: "EmptyState",
  slug: "empty-state",
  description: "What belongs here and how to start, for a screen with nothing in it. Pass the one action as children.",
  props: [
    { name: "title", type: "ReactNode", required: true, description: "Says what is missing." },
    { name: "description", type: "ReactNode", description: "Says what will fill it, or what to do." },
    { name: "icon", type: "ReactNode", description: "A picture in a circle. It is hidden from screen readers." },
    { name: "titleAs", type: '"h2" | "h3" | "h4" | "p"', defaultValue: '"h3"', description: "The heading level that fits the page." },
  ],
} as const satisfies ComponentDoc;
