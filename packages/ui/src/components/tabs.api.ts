import type { ComponentDoc } from "../lib/component-doc";

export const tabsApi = {
  name: "Tabs",
  slug: "tabs",
  description: "Switches between panels. The tab list scrolls horizontally instead of overflowing on a narrow viewport.",
  props: [
    {
      name: "defaultValue",
      type: "string",
      description: "Initially selected tab.",
    },
    {
      name: "value",
      type: "string",
      description: "Controlled selected tab.",
    },
  ],
} as const satisfies ComponentDoc;
