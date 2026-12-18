import type { ComponentDoc } from "../lib/component-doc";

export const buttonApi = {
  name: "Button",
  slug: "button",
  description:
    "Action button that defaults to type=\"button\", and exposes a loading state that sets aria-busy and blocks interaction on native and composed elements.",
  props: [
    {
      name: "variant",
      type: '"primary" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
      defaultValue: '"primary"',
      description: "Visual style. Colors come from component tokens, so themes restyle it without code changes. To go somewhere, use ButtonLink: it takes the same variant and size and stays a link for screen readers.",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg" | "icon"',
      defaultValue: '"md"',
      description: "Control size.",
    },
    {
      name: "type",
      type: '"button" | "submit" | "reset"',
      defaultValue: '"button"',
      description: "Native button type. Defaults to button so a control inside a form does not submit it.",
    },
    {
      name: "loading",
      type: "boolean",
      defaultValue: "false",
      description: "Sets aria-busy, disables interaction, and keeps the control focusable while work is in flight.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Prevents interaction.",
    },
    {
      name: "nativeButton",
      type: "boolean",
      defaultValue: "true",
      description: "Set false when render replaces the element with a non-button. Loading still blocks activation.",
    },
  ],
} as const satisfies ComponentDoc;
