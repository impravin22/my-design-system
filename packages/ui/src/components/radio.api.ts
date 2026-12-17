import type { ComponentDoc } from "../lib/component-doc";

export const radioApi = {
  name: "Radio",
  slug: "radio",
  description: "Single choice from a RadioGroup. The group carries description and error references from Field.",
  props: [
    {
      name: "value",
      type: "string",
      required: true,
      description: "Value submitted when this radio is selected.",
    },
    {
      name: "label",
      type: "ReactNode",
      description: "Accessible name rendered beside the radio.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Prevents selecting this option.",
    },
  ],
} as const satisfies ComponentDoc;
