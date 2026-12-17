"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { toastApi } from "./toast.api";

export { toastApi };

export function ToastProvider({ children, ...props }: ComponentProps<typeof ToastPrimitive.Provider>) {
  return <ToastPrimitive.Provider {...props}>{children}</ToastPrimitive.Provider>;
}

export function Toaster({ className }: { className?: string | undefined }) {
  const { toasts } = ToastPrimitive.useToastManager();
  return (
    <ToastPrimitive.Portal>
      <ToastPrimitive.Viewport
        data-slot="toaster"
        aria-label="Notifications"
        className={cn(
          "fixed right-4 bottom-4 z-[70] flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-2 outline-none",
          className,
        )}
        style={{ zIndex: "var(--ds-z-toast, 70)" }}
      >
        {toasts.map((toast) => (
          <ToastPrimitive.Root
            key={toast.id}
            toast={toast}
            className="rounded-lg border border-border bg-popover text-popover-foreground shadow-lg"
          >
            <ToastPrimitive.Content className="grid gap-1 p-4">
              <ToastPrimitive.Title className="text-sm font-semibold" />
              <ToastPrimitive.Description className="text-sm text-muted-foreground" />
              <ToastPrimitive.Close className="mt-2 justify-self-end text-sm font-medium text-primary" aria-label="Dismiss notification">
                Dismiss
              </ToastPrimitive.Close>
            </ToastPrimitive.Content>
          </ToastPrimitive.Root>
        ))}
      </ToastPrimitive.Viewport>
    </ToastPrimitive.Portal>
  );
}

export interface ToastInput {
  title: ReactNode;
  description?: ReactNode;
}

export function useToast() {
  const manager = ToastPrimitive.useToastManager();
  return {
    toast(input: ToastInput) {
      return manager.add({ title: input.title, description: input.description });
    },
    dismiss(id: string) {
      manager.close(id);
    },
  };
}
