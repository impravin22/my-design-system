import type { ComponentDoc } from "../lib/component-doc";

export const quoteApi = {
  name: "Quote",
  slug: "quote",
  description: "Somebody's words, set large, with who said them. Use it for real words only, never for ones written to fill the space.",
  props: [
    { name: "children", type: "ReactNode", required: true, description: "The words, without quotation marks." },
    { name: "source", type: "ReactNode", description: "Who said it, or where it is from." },
    { name: "cite", type: "string", description: "Address of the source, for machines." },
  ],
} as const satisfies ComponentDoc;
