import type { ComponentDoc } from "../lib/component-doc";

export const textareaApi = {
  name: "Textarea",
  slug: "textarea",
  description: "Multi-line text field with the same Field labelling rules as Input.",
  props: [
    {
      name: "rows",
      type: "number",
      description: "Visible row count.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Prevents editing.",
    },
  ],
} as const satisfies ComponentDoc;
