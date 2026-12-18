import type { ComponentDoc } from "../lib/component-doc";

export const avatarApi = {
  name: "Avatar",
  slug: "avatar",
  description: "A person or a shop. Initials stand in until there is a picture, and when the picture does not load.",
  props: [
    { name: "name", type: "string", required: true, description: "Read to screen readers, and turned into the initials." },
    { name: "src", type: "string", description: "Address of the picture." },
    { name: "size", type: '"sm" | "md" | "lg" | "xl"', defaultValue: '"md"', description: "24, 32, 40 or 56 pixels. The smallest shows one initial." },
    { name: "decorative", type: "boolean", defaultValue: "false", description: "Hides it from screen readers when the name is written beside it." },
  ],
} as const satisfies ComponentDoc;
