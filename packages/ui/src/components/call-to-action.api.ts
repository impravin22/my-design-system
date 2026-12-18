import type { ComponentDoc } from "../lib/component-doc";

export const callToActionApi = {
  name: "CallToAction",
  slug: "call-to-action",
  description: "The band that closes a page: what to do next, said once.",
  props: [
    { name: "title", type: "ReactNode", required: true, description: "What to do, as a heading. It also names the band for screen readers." },
    { name: "description", type: "ReactNode", description: "A line of facts that help, such as an address." },
    { name: "actions", type: "ReactNode", description: "One or two buttons. The first is the main thing to do." },
    { name: "tone", type: '"secondary" | "primary" | "muted"', defaultValue: '"secondary"', description: "The surface." },
    { name: "titleAs", type: '"h2" | "h3"', defaultValue: '"h2"', description: "The heading level that fits the page." },
  ],
} as const satisfies ComponentDoc;
