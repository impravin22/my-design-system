"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import type { ComponentProps } from "react";
import { cn } from "../lib/cn";
import { useFieldControl } from "../lib/field-context";
import { segmentedControlApi } from "./segmented-control.api";

export { segmentedControlApi };

type GroupProps = ComponentProps<typeof RadioGroupPrimitive>;

/** Values are strings here. The primitive would take anything, which hides a wrong value from the type checker. */
export type SegmentedControlProps = Omit<GroupProps, "className" | "aria-label" | "value" | "defaultValue" | "onValueChange"> & {
  className?: string | undefined;
  label: string;
  value?: string | undefined;
  defaultValue?: string | undefined;
  onValueChange?: ((value: string) => void) | undefined;
};

/** A radio group drawn as one strip, so the arrow keys move the choice. */
export function SegmentedControl({ className, label, onValueChange, id, ...props }: SegmentedControlProps) {
  const field = useFieldControl({
    id,
    "aria-describedby": props["aria-describedby"],
    "aria-invalid": props["aria-invalid"],
  });

  return (
    <RadioGroupPrimitive
      data-slot="segmented-control"
      aria-label={label}
      className={cn("inline-flex max-w-full gap-1 overflow-x-auto rounded-md bg-muted p-1", className)}
      {...props}
      id={field.id}
      aria-describedby={field["aria-describedby"]}
      aria-invalid={field["aria-invalid"]}
      onValueChange={(next) => {
        if (typeof next === "string") onValueChange?.(next);
      }}
    />
  );
}

type SegmentRootProps = ComponentProps<typeof RadioPrimitive.Root>;

export type SegmentProps = Omit<SegmentRootProps, "className" | "value"> & {
  className?: string | undefined;
  value: string;
};

export function Segment({ className, ...props }: SegmentProps) {
  return (
    <RadioPrimitive.Root
      data-slot="segment"
      className={cn(
        "shrink-0 cursor-default rounded-sm px-4 py-1.5 text-sm font-medium whitespace-nowrap text-muted-foreground select-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-checked:bg-background data-checked:text-foreground data-checked:shadow-sm data-disabled:opacity-50 forced-colors:data-checked:bg-[Highlight] forced-colors:data-checked:text-[HighlightText]",
        className,
      )}
      {...props}
    />
  );
}
