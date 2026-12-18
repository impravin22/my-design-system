import type { ComponentDoc } from "../lib/component-doc";

export const segmentedControlApi = {
  name: "SegmentedControl",
  slug: "segmented-control",
  description: "Two to four views of the same data. For more, use Tabs or Select. It is a radio group, so the arrow keys move the choice. Each option is a Segment with a value.",
  props: [
    { name: "label", type: "string", required: true, description: "Names the group for screen readers." },
    { name: "value", type: "string", description: "The chosen segment, when the parent keeps it." },
    { name: "defaultValue", type: "string", description: "The segment to start on." },
    { name: "onValueChange", type: "(value: string) => void", description: "Called with the value of the chosen segment." },
    { name: "disabled", type: "boolean", defaultValue: "false", description: "Stops the choice from changing." },
  ],
} as const satisfies ComponentDoc;
