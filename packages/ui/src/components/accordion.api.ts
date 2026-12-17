import type { ComponentDoc } from "../lib/component-doc";

export const accordionApi = {
  name: "Accordion",
  slug: "accordion",
  description:
    "Stacked disclosures. Arrow keys, Home, and End move between headers. Multiple and disabled items are supported.",
  props: [
    {
      name: "multiple",
      type: "boolean",
      defaultValue: "false",
      description: "When true, more than one panel can stay open.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Disables every item, or a single item when set on Accordion.Item.",
    },
    {
      name: "defaultValue",
      type: "string[]",
      description: "Values of the panels that start open.",
    },
  ],
} as const satisfies ComponentDoc;
