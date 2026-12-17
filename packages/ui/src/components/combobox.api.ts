import type { ComponentDoc } from "../lib/component-doc";

export const comboboxApi = {
  name: "Combobox",
  slug: "combobox",
  description: "Filterable list. The input keeps its accessible name and Field description wiring.",
  props: [
    {
      name: "items",
      type: "ReadonlyArray<{ value: string; label: string }>",
      required: true,
      description: "Options filtered as the user types.",
    },
    {
      name: "placeholder",
      type: "string",
      description: "Input placeholder.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Disables typing and the popup trigger.",
    },
  ],
} as const satisfies ComponentDoc;
