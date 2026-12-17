import type { ComponentDoc } from "../lib/component-doc";

export const checkboxApi = {
  name: "Checkbox",
  slug: "checkbox",
  description: "Binary choice with an optional indeterminate state.",
  props: [
    {
      name: "label",
      type: "ReactNode",
      description: "Accessible name rendered beside the control. Omit it when a Field.Label points at the checkbox.",
    },
    {
      name: "checked",
      type: "boolean",
      description: "Controlled checked state.",
    },
    {
      name: "defaultChecked",
      type: "boolean",
      defaultValue: "false",
      description: "Initial checked state for an uncontrolled checkbox.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Prevents toggling.",
    },
    {
      name: "indeterminate",
      type: "boolean",
      defaultValue: "false",
      description: "Mixed state, for parent checkboxes.",
    },
  ],
} as const satisfies ComponentDoc;
