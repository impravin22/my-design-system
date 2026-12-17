"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { useFieldControl } from "../lib/field-context";
import { radioApi } from "./radio.api";

export { radioApi };

type GroupProps = ComponentProps<typeof RadioGroupPrimitive>;

export type RadioGroupProps = Omit<GroupProps, "className"> & {
  className?: string | undefined;
};

export function RadioGroup({ className, id, ...props }: RadioGroupProps) {
  const field = useFieldControl({
    id,
    "aria-describedby": props["aria-describedby"],
    "aria-invalid": props["aria-invalid"],
  });

  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid gap-2", className)}
      {...props}
      id={field.id}
      aria-describedby={field["aria-describedby"]}
      aria-invalid={field["aria-invalid"]}
    />
  );
}

type RootProps = ComponentProps<typeof RadioPrimitive.Root>;

export type RadioProps = Omit<RootProps, "className"> & {
  className?: string | undefined;
  label?: ReactNode;
};

export function Radio({ className, label, children, ...props }: RadioProps) {
  const text = label ?? children;
  return (
    <label className="inline-flex items-center gap-2 text-sm text-foreground">
      <RadioPrimitive.Root
        data-slot="radio"
        className={cn(
          "flex size-4 items-center justify-center rounded-full border-solid border-input-border bg-input-background outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-checked:border-button-primary data-disabled:opacity-50",
          className,
        )}
        style={{ borderWidth: "var(--ds-input-border-width, 1px)" }}
        {...props}
      >
        <RadioPrimitive.Indicator className="size-2 rounded-full bg-button-primary data-unchecked:hidden" />
      </RadioPrimitive.Root>
      {text ? <span>{text}</span> : null}
    </label>
  );
}
