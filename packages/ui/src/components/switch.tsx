"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { useFieldControl } from "../lib/field-context";
import { switchApi } from "./switch.api";

export { switchApi };

type RootProps = ComponentProps<typeof SwitchPrimitive.Root>;

export type SwitchProps = Omit<RootProps, "className"> & {
  className?: string | undefined;
  label?: ReactNode;
};

export function Switch({ className, label, children, id, ...props }: SwitchProps) {
  const field = useFieldControl({
    id,
    "aria-describedby": props["aria-describedby"],
    "aria-invalid": props["aria-invalid"],
  });
  const text = label ?? children;

  const control = (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "inline-flex h-6 w-10 shrink-0 items-center rounded-full border-solid border-input-border bg-muted p-0.5 outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-checked:border-button-primary data-checked:bg-button-primary data-disabled:opacity-50",
        className,
      )}
      style={{ borderWidth: "var(--ds-input-border-width, 1px)" }}
      {...props}
      id={field.id}
      aria-describedby={field["aria-describedby"]}
      aria-invalid={field["aria-invalid"]}
    >
      <SwitchPrimitive.Thumb className="size-4 rounded-full bg-background shadow-sm transition-transform data-checked:translate-x-4" />
    </SwitchPrimitive.Root>
  );

  if (text === undefined || text === null || text === false) return control;

  return (
    <label className="inline-flex items-center gap-2 text-sm text-foreground">
      {control}
      <span>{text}</span>
    </label>
  );
}
