import type { ComponentDoc } from "../lib/component-doc";

export const fieldApi = {
  name: "Field",
  slug: "field",
  description:
    "Label, description, and error for a single control. aria-describedby only includes description and error ids that are actually rendered.",
  props: [
    {
      name: "invalid",
      type: "boolean",
      defaultValue: "false",
      description: "Marks the control invalid even when an error message is not shown.",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "Label, control, description, and error. Description and Error must be direct children or fragment children.",
      required: true,
    },
  ],
} as const satisfies ComponentDoc;
