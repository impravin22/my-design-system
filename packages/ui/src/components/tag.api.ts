import type { ComponentDoc } from "../lib/component-doc";

export const tagApi = {
  name: "Tag",
  slug: "tag",
  description: "A choice someone made, such as a filter. For a status, use Badge. After a tag is removed, move focus to the next tag or back to the field.",
  props: [
    { name: "onRemove", type: "() => void", description: "Adds a remove button and is called when it is pressed." },
    { name: "removeLabel", type: "string", defaultValue: '"Remove"', description: "The word for remove. Screen readers hear it followed by the tag text." },
  ],
} as const satisfies ComponentDoc;
