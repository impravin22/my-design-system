import type { ComponentDoc } from "../lib/component-doc";

export const featureListApi = {
  name: "FeatureList",
  slug: "feature-list",
  description: "Two or three reasons side by side, each a Feature. They stack on a phone. These props belong to Feature.",
  props: [
    { name: "title", type: "ReactNode", required: true, description: "The reason, in a few words." },
    { name: "description", type: "ReactNode", description: "A sentence that backs the reason up." },
    { name: "actions", type: "ReactNode", description: "A link to more, shown under the text." },
    { name: "titleAs", type: '"h2" | "h3" | "h4"', defaultValue: '"h2"', description: "The heading level that fits the page. Features usually follow the page heading." },
  ],
} as const satisfies ComponentDoc;
