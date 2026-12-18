import type { ComponentDoc } from "../lib/component-doc";

export const carouselApi = {
  name: "Carousel",
  slug: "carousel",
  description: "A strip of like things that scrolls sideways, such as a shelf of products. It moves by touch, by the arrow keys and by two buttons, and never by itself.",
  props: [
    { name: "label", type: "string", required: true, description: "Names the strip for screen readers." },
    { name: "heading", type: "ReactNode", description: "Shown beside the buttons, usually a heading and a line of text." },
    { name: "previousLabel", type: "string", defaultValue: '"Previous"', description: "Name of the back button." },
    { name: "nextLabel", type: "string", defaultValue: '"Next"', description: "Name of the forward button." },
    { name: "itemClassName", type: "string", description: "Classes for each item, such as another width than the default w-60." },
  ],
} as const satisfies ComponentDoc;
