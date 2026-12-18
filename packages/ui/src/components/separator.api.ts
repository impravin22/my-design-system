import type { ComponentDoc } from "../lib/component-doc";

export const separatorApi = {
  name: "Separator",
  slug: "separator",
  description: "A line for where space alone cannot show the break, such as inside a menu or between two values in a row.",
  props: [
    { name: "orientation", type: '"horizontal" | "vertical"', defaultValue: '"horizontal"', description: "A vertical line takes the height of its row." },
    { name: "decorative", type: "boolean", defaultValue: "false", description: "Hides the line from screen readers when it separates nothing they need to know about." },
  ],
} as const satisfies ComponentDoc;
