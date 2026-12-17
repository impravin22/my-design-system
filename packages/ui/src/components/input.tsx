"use client";

import { Input as BaseInput } from "@base-ui/react/input";
import type { ComponentProps } from "react";
import { cn } from "../lib/cn";
import { useFieldControl } from "../lib/field-context";
import { inputApi } from "./input.api";

export { inputApi };

const controlClass =
  "h-10 w-full rounded-md border-solid bg-input-background px-3 text-sm text-input-foreground shadow-sm outline-none transition-colors border-input-border placeholder:text-input-placeholder focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive";

export type InputProps = Omit<ComponentProps<typeof BaseInput>, "className"> & {
  className?: string | undefined;
};

export function Input({ className, id, style, ...props }: InputProps) {
  const field = useFieldControl({
    id,
    "aria-describedby": props["aria-describedby"],
    "aria-invalid": props["aria-invalid"],
  });

  return (
    <BaseInput
      data-slot="input"
      className={cn(controlClass, className)}
      style={{ borderWidth: "var(--ds-input-border-width, 1px)", ...style }}
      {...props}
      id={field.id}
      aria-describedby={field["aria-describedby"]}
      aria-invalid={field["aria-invalid"]}
    />
  );
}
