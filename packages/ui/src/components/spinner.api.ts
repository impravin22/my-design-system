import type { ComponentDoc } from "../lib/component-doc";

export const spinnerApi = {
  name: "Spinner",
  slug: "spinner",
  description: "Waiting of unknown length. It turns only for people who have not asked for less motion. Past a few seconds, say what is happening.",
  props: [
    { name: "label", type: "string", defaultValue: '"Loading"', description: "Read to screen readers in place of the icon." },
    { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "16, 24 or 32 pixels." },
  ],
} as const satisfies ComponentDoc;
