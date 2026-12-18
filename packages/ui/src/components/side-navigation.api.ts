import type { ComponentDoc } from "../lib/component-doc";

export const sideNavigationApi = {
  name: "SideNavigation",
  slug: "side-navigation",
  description: "The main places in an app that has more than five of them. On a phone, put it in a Sheet. SideNavigation takes a label that names it. These props belong to SideNavigationItem.",
  props: [
    { name: "href", type: "string", description: "Where the item goes." },
    { name: "current", type: "boolean", defaultValue: "false", description: "Marks the place the visitor is in." },
    { name: "icon", type: "ReactNode", description: "Shown before the words and hidden from screen readers." },
    { name: "render", type: "ReactElement", description: "Swaps the anchor for another element, such as a router link." },
  ],
} as const satisfies ComponentDoc;
