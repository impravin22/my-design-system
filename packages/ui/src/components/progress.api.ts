import type { ComponentDoc } from "../lib/component-doc";

export const progressApi = {
  name: "Progress",
  slug: "progress",
  description: "Waiting with a known end. The number is always shown. For a wait of unknown length, use Spinner.",
  props: [
    { name: "label", type: "ReactNode", required: true, description: "Says what is under way, and names the bar for screen readers." },
    { name: "value", type: "number", required: true, description: "How far along it is, between min and max." },
    { name: "max", type: "number", defaultValue: "100", description: "The value at which it is done." },
    { name: "min", type: "number", defaultValue: "0", description: "The value at which it starts." },
  ],
} as const satisfies ComponentDoc;
