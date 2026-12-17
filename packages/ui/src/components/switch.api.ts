import type { ComponentDoc } from "../lib/component-doc";

export const switchApi = {
  name: "Switch",
  slug: "switch",
  description: "On/off control for an immediate setting.",
  props: [
    {
      name: "label",
      type: "ReactNode",
      description: "Accessible name rendered beside the switch.",
    },
    {
      name: "checked",
      type: "boolean",
      description: "Controlled on state.",
    },
    {
      name: "defaultChecked",
      type: "boolean",
      defaultValue: "false",
      description: "Initial state when uncontrolled.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Prevents toggling.",
    },
  ],
} as const satisfies ComponentDoc;
