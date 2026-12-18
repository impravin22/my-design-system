import type { ComponentDoc } from "../lib/component-doc";

export const skeletonApi = {
  name: "Skeleton",
  slug: "skeleton",
  description: "Holds the shape of content that is on its way, so nothing jumps. Give it a size with className, and set aria-busy on the container that is loading. Screen readers hear nothing from it, so say when the content has arrived.",
  props: [
    { name: "shape", type: '"rect" | "circle"', defaultValue: '"rect"', description: "A circle stands in for an avatar." },
  ],
} as const satisfies ComponentDoc;
