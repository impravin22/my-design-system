import type { ComponentDoc } from "../lib/component-doc";

export const dialogApi = {
  name: "Dialog",
  slug: "dialog",
  description:
    "Modal dialog. The popup is capped with max-height and Dialog.Body scrolls, so tall content stays on screen.",
  props: [
    {
      name: "open",
      type: "boolean",
      description: "Controlled open state.",
    },
    {
      name: "defaultOpen",
      type: "boolean",
      defaultValue: "false",
      description: "Initial open state when uncontrolled.",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean) => void",
      description: "Called when the dialog opens or closes.",
    },
  ],
} as const satisfies ComponentDoc;
