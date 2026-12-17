import type { CSSProperties } from "react";

/** Viewport cap shared by dialogs. The token overrides this when the theme stylesheet is loaded. */
export const DIALOG_MAX_HEIGHT = "var(--ds-dialog-max-height, min(85dvh, 40rem))";

export const dialogPopupStyle: CSSProperties = {
  maxHeight: DIALOG_MAX_HEIGHT,
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  boxSizing: "border-box",
  zIndex: "var(--ds-z-modal, 60)",
};

export const dialogBodyStyle: CSSProperties = {
  overflowY: "auto",
  minHeight: 0,
  flex: "1 1 auto",
};

export const dialogBackdropStyle: CSSProperties = {
  zIndex: "var(--ds-z-modal, 60)",
};

export const popupClass =
  "z-50 rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg outline-none origin-[var(--transform-origin)] data-starting-style:scale-[0.98] data-starting-style:opacity-0 data-ending-style:scale-[0.98] data-ending-style:opacity-0";

export const menuItemClass =
  "flex cursor-default items-center rounded-md px-2 py-1.5 text-sm outline-none select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50";
