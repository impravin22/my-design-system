import type { ComponentDoc } from "../lib/component-doc";

export const sheetApi = {
  name: "Sheet",
  slug: "sheet",
  description: "Edge panel. It fills the viewport height and scrolls inside the body instead of growing off screen.",
  props: [
    {
      name: "open",
      type: "boolean",
      description: "Controlled open state. Sheet.Popup accepts side=\"left\" | \"right\" (default right).",
    },
  ],
} as const satisfies ComponentDoc;
