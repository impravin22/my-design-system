import type { ComponentDoc } from "../lib/component-doc";

export const siteHeaderApi = {
  name: "SiteHeader",
  slug: "site-header",
  description: "The top of every page: the name, a few places to go and one action. Each child is one SiteHeaderLink, and becomes an item in the list, so do not wrap several in a fragment. Mark the current page with aria-current on its link.",
  props: [
    { name: "brand", type: "ReactNode", required: true, description: "The name or logo, usually a link home." },
    { name: "actions", type: "ReactNode", description: "One button at the end, such as Order." },
    { name: "label", type: "string", defaultValue: '"Main"', description: "Names the list of places for screen readers." },
  ],
} as const satisfies ComponentDoc;
