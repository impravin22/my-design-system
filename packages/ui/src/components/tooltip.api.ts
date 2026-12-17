import type { ComponentDoc } from "../lib/component-doc";

export const tooltipApi = {
  name: "Tooltip",
  slug: "tooltip",
  description: "Short label for an icon or truncated control. Wrap a group in TooltipProvider.",
  props: [
    {
      name: "defaultOpen",
      type: "boolean",
      defaultValue: "false",
      description: "Opens the tooltip initially. Delay lives on TooltipProvider.",
    },
  ],
} as const satisfies ComponentDoc;
