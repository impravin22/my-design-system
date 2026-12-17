"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { useFieldControl } from "../lib/field-context";
import { CheckIcon, MinusIcon } from "../lib/icons";
import { checkboxApi } from "./checkbox.api";

export { checkboxApi };

const boxClass =
  "flex size-4 shrink-0 items-center justify-center rounded-[4px] border-solid border-input-border bg-input-background text-button-primary-foreground outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-checked:border-button-primary data-checked:bg-button-primary data-indeterminate:border-button-primary data-indeterminate:bg-button-primary data-disabled:opacity-50";

type RootProps = ComponentProps<typeof CheckboxPrimitive.Root>;

export type CheckboxProps = Omit<RootProps, "className"> & {
  className?: string | undefined;
  label?: ReactNode;
};

export function Checkbox({ className, label, id, children, ...props }: CheckboxProps) {
  const field = useFieldControl({
    id,
    "aria-describedby": props["aria-describedby"],
    "aria-invalid": props["aria-invalid"],
  });
  const text = label ?? children;

  const control = (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(boxClass, className)}
      style={{ borderWidth: "var(--ds-input-border-width, 1px)" }}
      {...props}
      id={field.id}
      aria-describedby={field["aria-describedby"]}
      aria-invalid={field["aria-invalid"]}
    >
      <CheckboxPrimitive.Indicator className="flex data-unchecked:hidden">
        {props.indeterminate ? <MinusIcon className="size-3" /> : <CheckIcon className="size-3" />}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );

  if (text === undefined || text === null || text === false) return control;

  return (
    <label className="inline-flex items-center gap-2 text-sm text-foreground">
      {control}
      <span>{text}</span>
    </label>
  );
}
