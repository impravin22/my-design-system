import type { ComponentDoc } from "../lib/component-doc";

export const selectApi = {
  name: "Select",
  slug: "select",
  description:
    "Chooses one value from a list. The loading prop sets aria-busy on the trigger and disables it so the control cannot be opened early.",
  props: [
    {
      name: "loading",
      type: "boolean",
      defaultValue: "false",
      description: "Sets aria-busy on the trigger and disables it.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Disables the select and its trigger.",
    },
    {
      name: "items",
      type: "ReadonlyArray<{ value: string; label: string }>",
      description: "Options passed to the root. Render them as SelectItem children, and set the empty label with SelectValue.",
    },
  ],
} as const satisfies ComponentDoc;
