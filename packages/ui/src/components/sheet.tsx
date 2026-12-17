"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import type { ComponentProps, CSSProperties } from "react";
import { cn } from "../lib/cn";
import { dialogBackdropStyle, dialogBodyStyle } from "../lib/overlay";
import { sheetApi } from "./sheet.api";

export { sheetApi };

const sheetPopupStyle: CSSProperties = {
  maxHeight: "100dvh",
  height: "100dvh",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  boxSizing: "border-box",
  zIndex: "var(--ds-z-modal, 60)",
};

export function Sheet(props: ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root {...props} />;
}

export function SheetTrigger(props: ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

export function SheetPopup({
  className,
  style,
  side = "right",
  ...props
}: ComponentProps<typeof DialogPrimitive.Popup> & { side?: "left" | "right" | undefined }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 bg-overlay" style={dialogBackdropStyle} />
      <DialogPrimitive.Popup
        data-slot="sheet-popup"
        data-side={side}
        className={cn(
          "fixed inset-y-0 w-[min(24rem,100vw)] border-border bg-popover text-popover-foreground shadow-lg outline-none",
          side === "left" ? "left-0 border-r" : "right-0 border-l",
          className,
        )}
        style={{ ...sheetPopupStyle, ...style }}
        {...props}
      />
    </DialogPrimitive.Portal>
  );
}

export function SheetHeader({ className, ...props }: ComponentProps<"header">) {
  return <header className={cn("grid gap-1 px-6 pt-6", className)} {...props} />;
}

export function SheetTitle({ className, ...props }: ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title className={cn("text-lg font-semibold", className)} {...props} />;
}

export function SheetDescription({ className, ...props }: ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export function SheetBody({ className, style, ...props }: ComponentProps<"div">) {
  return <div data-slot="sheet-body" className={cn("px-6 py-4", className)} style={{ ...dialogBodyStyle, ...style }} {...props} />;
}

export function SheetClose(props: ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close {...props} />;
}
