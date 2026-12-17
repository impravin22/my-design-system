"use client";

import type { ComponentProps } from "react";
import { cn } from "../lib/cn";
import { useFieldControl } from "../lib/field-context";
import { textareaApi } from "./textarea.api";

export { textareaApi };

export type TextareaProps = ComponentProps<"textarea">;

export function Textarea({ className, id, style, ...props }: TextareaProps) {
  const field = useFieldControl({
    id,
    "aria-describedby": props["aria-describedby"],
    "aria-invalid": props["aria-invalid"],
  });

  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "min-h-24 w-full rounded-md border-solid bg-input-background px-3 py-2 text-sm text-input-foreground shadow-sm outline-none transition-colors border-input-border placeholder:text-input-placeholder focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
        className,
      )}
      style={{ borderWidth: "var(--ds-input-border-width, 1px)", ...style }}
      {...props}
      id={field.id}
      aria-describedby={field["aria-describedby"]}
      aria-invalid={field["aria-invalid"]}
    />
  );
}
