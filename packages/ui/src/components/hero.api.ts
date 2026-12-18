import type { ComponentDoc } from "../lib/component-doc";

export const heroApi = {
  name: "Hero",
  slug: "hero",
  description: "The first screen of a page: one heading, one sentence, one or two actions and a picture. Keep the heading to about seven words.",
  props: [
    { name: "title", type: "ReactNode", required: true, description: "The heading of the page." },
    { name: "description", type: "ReactNode", description: "One sentence under the heading." },
    { name: "actions", type: "ReactNode", description: "One or two buttons. The first is the main thing to do." },
    { name: "note", type: "ReactNode", description: "A quiet line under the actions, such as an address and opening hours." },
    { name: "media", type: "ReactNode", description: "The picture. Without it the text takes the full width." },
    { name: "titleAs", type: '"h1" | "h2"', defaultValue: '"h1"', description: "Use h2 when the page already has its h1." },
  ],
} as const satisfies ComponentDoc;
