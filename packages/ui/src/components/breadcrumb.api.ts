import type { ComponentDoc } from "../lib/component-doc";

export const breadcrumbApi = {
  name: "Breadcrumb",
  slug: "breadcrumb",
  description: "Where this page sits, once there are more than two levels. Otherwise one back link is enough. These props belong to BreadcrumbItem. Breadcrumb takes aria-label to change its name.",
  props: [
    { name: "href", type: "string", description: "Where the item goes." },
    { name: "current", type: "boolean", defaultValue: "false", description: "Marks the page the visitor is on. It is shown as text, not as a link." },
    { name: "render", type: "ReactElement", description: "Swaps the anchor for another element, such as a router link." },
  ],
} as const satisfies ComponentDoc;
