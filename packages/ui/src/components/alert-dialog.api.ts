import type { ComponentDoc } from "../lib/component-doc";

export const alertDialogApi = {
  name: "AlertDialog",
  slug: "alert-dialog",
  description: "Confirmation dialog that keeps a scrolling body inside a viewport-capped popup.",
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
      description: "Called when the alert dialog opens or closes.",
    },
  ],
} as const satisfies ComponentDoc;
