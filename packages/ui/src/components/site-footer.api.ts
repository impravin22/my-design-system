import type { ComponentDoc } from "../lib/component-doc";

export const siteFooterApi = {
  name: "SiteFooter",
  slug: "site-footer",
  description: "The bottom of every page: the name, a line about it and groups of links. Each group is a SiteFooterList with a title, and each of its children is a SiteFooterLink.",
  props: [
    { name: "brand", type: "ReactNode", required: true, description: "The name or logo." },
    { name: "description", type: "ReactNode", description: "One line about the place." },
    { name: "label", type: "string", defaultValue: '"Footer"', description: "Names the navigation that holds the lists." },
  ],
} as const satisfies ComponentDoc;
