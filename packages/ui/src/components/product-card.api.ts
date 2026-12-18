import type { ComponentDoc } from "../lib/component-doc";

export const productCardApi = {
  name: "ProductCard",
  slug: "product-card",
  description: "A thing for sale: a picture, a name, a line about it and a price. With an address, the whole card takes the click.",
  props: [
    { name: "title", type: "ReactNode", required: true, description: "The name." },
    { name: "description", type: "ReactNode", description: "One line about it." },
    { name: "price", type: "ReactNode", description: "The price, written out with its currency." },
    { name: "media", type: "ReactNode", description: "The picture. A plain img is cropped to four by five, and an ImageFrame keeps its own shape. Give it an empty alt when the name says the same." },
    { name: "href", type: "string", description: "Makes the name a link to the product. A button or link in the description or price still takes its own click." },
    { name: "render", type: "ReactElement", description: "Makes the link another element, such as a router link." },
    { name: "titleAs", type: '"h2" | "h3" | "h4"', defaultValue: '"h3"', description: "The heading level that fits the page." },
  ],
} as const satisfies ComponentDoc;
