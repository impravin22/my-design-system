import type { ComponentDoc } from "../lib/component-doc";

export const articleCardApi = {
  name: "ArticleCard",
  slug: "article-card",
  description: "Something to read: a story, a piece of news or a guide. With an address, the whole card takes the click.",
  props: [
    { name: "title", type: "ReactNode", required: true, description: "The headline." },
    { name: "description", type: "ReactNode", description: "A sentence that says what it is about." },
    { name: "meta", type: "ReactNode", description: "A quiet line above the headline, such as a date or the kind of piece. Plain words, not capitals." },
    { name: "media", type: "ReactNode", description: "A picture. A plain img is cropped to three by two, and an ImageFrame keeps its own shape." },
    { name: "href", type: "string", description: "Makes the headline a link. A button or link in the other slots still takes its own click." },
    { name: "render", type: "ReactElement", description: "Makes the link another element, such as a router link." },
    { name: "titleAs", type: '"h2" | "h3" | "h4"', defaultValue: '"h3"', description: "The heading level that fits the page." },
  ],
} as const satisfies ComponentDoc;
