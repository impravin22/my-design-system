import type { ComponentDoc } from "../lib/component-doc";

export const toastApi = {
  name: "Toast",
  slug: "toast",
  description: "Transient status message. Mount ToastProvider and Toaster, then call useToast().toast().",
  props: [
    {
      name: "title",
      type: "string",
      required: true,
      description: "Toast heading passed to useToast().toast().",
    },
    {
      name: "description",
      type: "string",
      description: "Optional supporting line.",
    },
  ],
} as const satisfies ComponentDoc;
