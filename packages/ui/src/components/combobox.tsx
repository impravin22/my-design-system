"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import type { AriaAttributes, ComponentProps } from "react";
import { cn } from "../lib/cn";
import { useFieldControl } from "../lib/field-context";
import { CheckIcon, ChevronDownIcon } from "../lib/icons";
import { menuItemClass, popupClass } from "../lib/overlay";
import { comboboxApi } from "./combobox.api";

export { comboboxApi };

export interface ComboboxOption {
  value: string;
  label: string;
}

type RootProps = ComponentProps<typeof ComboboxPrimitive.Root>;

export type ComboboxProps = Omit<RootProps, "items" | "children"> & {
  items: readonly ComboboxOption[];
  placeholder?: string | undefined;
  className?: string | undefined;
  id?: string | undefined;
  "aria-describedby"?: string | undefined;
  "aria-invalid"?: AriaAttributes["aria-invalid"] | undefined;
};

export function Combobox({
  items,
  placeholder,
  className,
  id,
  disabled,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: ComboboxProps) {
  const field = useFieldControl({
    id,
    "aria-describedby": ariaDescribedBy,
    "aria-invalid": ariaInvalid,
  });

  return (
    <ComboboxPrimitive.Root
      items={items}
      disabled={disabled}
      itemToStringLabel={(item) => (item as ComboboxOption).label}
      {...props}
    >
      <ComboboxPrimitive.InputGroup
        className={cn(
          "flex h-10 w-full items-center rounded-md border-solid bg-input-background text-input-foreground shadow-sm border-input-border focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring",
          className,
        )}
        style={{ borderWidth: "var(--ds-input-border-width, 1px)" }}
      >
        <ComboboxPrimitive.Input
          data-slot="combobox-input"
          placeholder={placeholder}
          id={field.id}
          aria-describedby={field["aria-describedby"]}
          aria-invalid={field["aria-invalid"]}
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-input-placeholder disabled:cursor-not-allowed"
        />
        <ComboboxPrimitive.Trigger
          aria-label="Open options"
          className="inline-flex size-8 items-center justify-center text-muted-foreground disabled:opacity-50"
          disabled={disabled}
        >
          <ChevronDownIcon />
        </ComboboxPrimitive.Trigger>
      </ComboboxPrimitive.InputGroup>
      <ComboboxPrimitive.Portal>
        <ComboboxPrimitive.Positioner className="z-50 outline-none" sideOffset={6}>
          <ComboboxPrimitive.Popup className={cn(popupClass, "w-[var(--anchor-width)]")}>
            <ComboboxPrimitive.Empty className="px-3 py-2 text-sm text-muted-foreground">No matches.</ComboboxPrimitive.Empty>
            <ComboboxPrimitive.List className="max-h-60 overflow-y-auto p-1">
              {(item: ComboboxOption) => (
                <ComboboxPrimitive.Item key={item.value} value={item} className={cn(menuItemClass, "gap-2")}>
                  <span className="flex-1">{item.label}</span>
                  <ComboboxPrimitive.ItemIndicator>
                    <CheckIcon />
                  </ComboboxPrimitive.ItemIndicator>
                </ComboboxPrimitive.Item>
              )}
            </ComboboxPrimitive.List>
          </ComboboxPrimitive.Popup>
        </ComboboxPrimitive.Positioner>
      </ComboboxPrimitive.Portal>
    </ComboboxPrimitive.Root>
  );
}
