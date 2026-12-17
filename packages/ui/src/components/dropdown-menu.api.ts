import type { ComponentDoc } from "../lib/component-doc";

export const dropdownMenuApi = {
  name: "DropdownMenu",
  slug: "dropdown-menu",
  description: "Menu of actions anchored to a button.",
  props: [
    {
      name: "open",
      type: "boolean",
      description: "Controlled open state. Set disabled on DropdownMenu.Item to skip an action.",
    },
  ],
} as const satisfies ComponentDoc;
