import type { ComponentDoc } from "../lib/component-doc";

export const anchorLinksApi = {
  name: "AnchorLinks",
  slug: "anchor-links",
  description: "Links to places on the same page, for a long one. The section in view is marked. The sections have to be on the page when the links mount. Change its name with aria-label.",
  props: [
    { name: "links", type: "{ href: string; label: ReactNode }[]", required: true, description: 'Each href is "#" and the id of a section on the page.' },
  ],
} as const satisfies ComponentDoc;
