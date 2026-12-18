import type { ComponentDoc } from "../lib/component-doc";

export const sliderApi = {
  name: "Slider",
  slug: "slider",
  description: "A rough amount where the exact number does not matter, such as sweetness. The arrow keys step it, and the value is shown beside the label.",
  props: [
    { name: "label", type: "ReactNode", required: true, description: "Says what is being set, and names the slider for screen readers." },
    { name: "value", type: "number", description: "The amount, when the parent keeps it." },
    { name: "defaultValue", type: "number", description: "The amount to start with." },
    { name: "onValueChange", type: "(value: number) => void", description: "Called as the amount changes." },
    { name: "min", type: "number", defaultValue: "0", description: "The smallest amount." },
    { name: "max", type: "number", defaultValue: "100", description: "The largest amount." },
    { name: "step", type: "number", defaultValue: "1", description: "How far one arrow key press moves it." },
    { name: "format", type: "Intl.NumberFormatOptions", description: "How the amount is written, such as a percentage." },
    { name: "locale", type: "string", defaultValue: '"en-GB"', description: "Language the amount is written in. It is fixed, so the server and the browser write the same text." },
    { name: "disabled", type: "boolean", defaultValue: "false", description: "Stops it from being moved." },
  ],
} as const satisfies ComponentDoc;
