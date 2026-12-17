import type { ComponentDoc } from "../lib/component-doc";

export const popoverApi = {
  name: "Popover",
  slug: "popover",
  description: "Floating panel anchored to a trigger.",
  props: [
    {
      name: "open",
      type: "boolean",
      description: "Controlled open state.",
    },
    {
      name: "defaultOpen",
      type: "boolean",
      defaultValue: "false",
      description: "Initial open state when uncontrolled.",
    },
  ],
} as const satisfies ComponentDoc;
