import type { ComponentDoc } from "../lib/component-doc";

export const alertApi = {
  name: "Alert",
  slug: "alert",
  description: "Message that stays in the page until it is dealt with. Say what happened, then what to do. The icon is decorative, so the title must carry the meaning.",
  props: [
    {
      name: "tone",
      type: '"info" | "success" | "warning" | "destructive"',
      defaultValue: '"info"',
      description: "Sets the icon and its color. Destructive is announced at once, the others when the reader is idle.",
    },
  ],
} as const satisfies ComponentDoc;
