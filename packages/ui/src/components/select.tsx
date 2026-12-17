"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { useFieldControl } from "../lib/field-context";
import { CheckIcon, ChevronDownIcon } from "../lib/icons";
import { menuItemClass, popupClass } from "../lib/overlay";
import { selectApi } from "./select.api";

export { selectApi };

const SelectLoadingContext = createContext(false);

type RootProps = ComponentProps<typeof SelectPrimitive.Root>;

export type SelectProps = RootProps & {
  loading?: boolean | undefined;
};

export function Select({ loading = false, disabled, children, ...props }: SelectProps) {
  return (
    <SelectLoadingContext.Provider value={loading}>
      <SelectPrimitive.Root disabled={Boolean(disabled || loading)} {...props}>
        {children}
      </SelectPrimitive.Root>
    </SelectLoadingContext.Provider>
  );
}

type TriggerProps = ComponentProps<typeof SelectPrimitive.Trigger>;

export function SelectTrigger({ className, id, disabled, children, ...props }: TriggerProps) {
  const loading = useContext(SelectLoadingContext);
  const blocked = Boolean(disabled || loading);
  const field = useFieldControl({
    id,
    "aria-describedby": props["aria-describedby"],
    "aria-invalid": props["aria-invalid"],
  });

  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        "flex h-10 w-full items-center justify-between gap-2 rounded-md border-solid bg-input-background px-3 text-sm text-input-foreground shadow-sm outline-none border-input-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-disabled:cursor-not-allowed data-disabled:opacity-50 data-placeholder:text-input-placeholder",
        className,
      )}
      style={{ borderWidth: "var(--ds-input-border-width, 1px)" }}
      {...props}
      id={field.id}
      disabled={blocked}
      aria-busy={loading ? true : props["aria-busy"]}
      aria-describedby={field["aria-describedby"]}
      aria-invalid={field["aria-invalid"]}
      data-loading={loading ? "" : undefined}
    >
      {children}
      <SelectPrimitive.Icon className="text-muted-foreground">
        <ChevronDownIcon />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

export function SelectValue(props: ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

export function SelectContent({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Popup>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner className="z-50 outline-none" sideOffset={6}>
        <SelectPrimitive.Popup data-slot="select-content" className={cn(popupClass, "min-w-[var(--anchor-width)]", className)} {...props}>
          <SelectPrimitive.List className="max-h-60 overflow-y-auto p-1">{children}</SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

export function SelectItem({ className, children, ...props }: ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item data-slot="select-item" className={cn(menuItemClass, "gap-2 pr-8", className)} {...props}>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="ml-auto">
        <CheckIcon />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

export function SelectGroup({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}
