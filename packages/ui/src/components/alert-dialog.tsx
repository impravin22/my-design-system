"use client";

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import type { ComponentProps } from "react";
import { cn } from "../lib/cn";
import { dialogBackdropStyle, dialogBodyStyle, dialogPopupStyle } from "../lib/overlay";
import { alertDialogApi } from "./alert-dialog.api";

export { alertDialogApi };

export function AlertDialog(props: ComponentProps<typeof AlertDialogPrimitive.Root>) {
  return <AlertDialogPrimitive.Root {...props} />;
}

export function AlertDialogTrigger(props: ComponentProps<typeof AlertDialogPrimitive.Trigger>) {
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

export function AlertDialogPopup({ className, style, ...props }: ComponentProps<typeof AlertDialogPrimitive.Popup>) {
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Backdrop className="fixed inset-0 bg-overlay" style={dialogBackdropStyle} />
      <AlertDialogPrimitive.Popup
        data-slot="alert-dialog-popup"
        className={cn(
          "fixed top-1/2 left-1/2 w-[min(28rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border bg-popover text-popover-foreground shadow-lg outline-none",
          className,
        )}
        style={{ ...dialogPopupStyle, ...style }}
        {...props}
      />
    </AlertDialogPrimitive.Portal>
  );
}

export function AlertDialogTitle({ className, ...props }: ComponentProps<typeof AlertDialogPrimitive.Title>) {
  return <AlertDialogPrimitive.Title className={cn("text-lg font-semibold", className)} {...props} />;
}

export function AlertDialogDescription({ className, ...props }: ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return <AlertDialogPrimitive.Description className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export function AlertDialogHeader({ className, ...props }: ComponentProps<"header">) {
  return <header className={cn("grid gap-1 px-6 pt-6", className)} {...props} />;
}

export function AlertDialogBody({ className, style, ...props }: ComponentProps<"div">) {
  return (
    <div data-slot="alert-dialog-body" className={cn("px-6 py-4", className)} style={{ ...dialogBodyStyle, ...style }} {...props} />
  );
}

export function AlertDialogFooter({ className, ...props }: ComponentProps<"footer">) {
  return <footer className={cn("flex justify-end gap-2 px-6 pb-6", className)} {...props} />;
}

export function AlertDialogClose(props: ComponentProps<typeof AlertDialogPrimitive.Close>) {
  return <AlertDialogPrimitive.Close {...props} />;
}
