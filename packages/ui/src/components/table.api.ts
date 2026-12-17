import type { ComponentDoc } from "../lib/component-doc";

export const tableApi = {
  name: "Table",
  slug: "table",
  description: "Rows to compare. It scrolls sideways inside its own frame, so the page never does. Set align=\"end\" on a TableHead and its TableCells for numbers, and scope=\"row\" on a TableHead that names its row.",
  props: [
    {
      name: "caption",
      type: "ReactNode",
      required: true,
      description: "Names the table for screen readers. Hidden on screen unless showCaption is set.",
    },
    { name: "tableClassName", type: "string", description: "Classes for the table itself. className goes to the scrolling frame." },
    { name: "showCaption", type: "boolean", defaultValue: "false", description: "Shows the caption above the rows." },
  ],
} as const satisfies ComponentDoc;
