import type { ComponentDoc } from "../lib/component-doc";

export const inputApi = {
  name: "Input",
  slug: "input",
  description: "Single-line text field. Inside Field, it receives the label id and only the description or error ids that are rendered.",
  props: [
    {
      name: "placeholder",
      type: "string",
      description: "Placeholder text, colored by the input placeholder token.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Prevents editing.",
    },
    {
      name: "type",
      type: "string",
      defaultValue: '"text"',
      description: "Native input type.",
    },
  ],
} as const satisfies ComponentDoc;
