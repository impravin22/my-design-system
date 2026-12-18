import type { ComponentDoc } from "../lib/component-doc";

export const listApi = {
  name: "List",
  slug: "list",
  description: "A short set of things, one per row, where a table would be too much. These props belong to ListItem. Its other props go to the list item itself, so use render to set anything on the link.",
  props: [
    { name: "title", type: "ReactNode", required: true, description: "The first line of the row." },
    { name: "description", type: "ReactNode", description: "A second, quieter line." },
    { name: "trailing", type: "ReactNode", description: "Shown at the end of the row, such as a count." },
    { name: "href", type: "string", description: "Makes the whole row a link." },
    { name: "render", type: "ReactElement", description: "Makes the row another element, such as a router link." },
  ],
} as const satisfies ComponentDoc;
