import type { ComponentDoc } from "../lib/component-doc";

export const linkApi = {
  name: "Link",
  slug: "link",
  description: "Goes somewhere. If it does something instead, use Button. It is underlined, so it does not rely on color.",
  props: [
    { name: "href", type: "string", description: "Where it goes." },
    { name: "render", type: "ReactElement", description: "Swaps the anchor for another element, such as a router link. The look stays." },
    { name: "target", type: "string", description: 'With "_blank", "noopener noreferrer" is added to rel.' },
  ],
} as const satisfies ComponentDoc;
