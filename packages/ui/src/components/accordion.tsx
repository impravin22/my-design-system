"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { createContext, useContext, useId, type ComponentProps, type KeyboardEvent } from "react";
import { cn } from "../lib/cn";
import { ChevronDownIcon } from "../lib/icons";
import { accordionApi } from "./accordion.api";

export { accordionApi };

function moveAccordionFocus(event: KeyboardEvent<HTMLDivElement>) {
  const key = event.key;
  if (key !== "ArrowDown" && key !== "ArrowUp" && key !== "Home" && key !== "End") return;

  const root = event.currentTarget;
  const active = document.activeElement;
  if (!(active instanceof HTMLElement) || !root.contains(active)) return;
  const current = active.closest<HTMLElement>("[data-slot='accordion-trigger']");
  if (!current || !root.contains(current)) return;

  const triggers = Array.from(root.querySelectorAll<HTMLElement>("[data-slot='accordion-trigger']")).filter((element) => {
    return !element.hasAttribute("disabled") && element.dataset.disabled === undefined && element.getAttribute("aria-disabled") !== "true";
  });
  const index = triggers.indexOf(current);
  if (index < 0 || triggers.length === 0) return;

  let nextIndex = index;
  if (key === "ArrowDown") nextIndex = (index + 1) % triggers.length;
  if (key === "ArrowUp") nextIndex = (index - 1 + triggers.length) % triggers.length;
  if (key === "Home") nextIndex = 0;
  if (key === "End") nextIndex = triggers.length - 1;

  const next = triggers[nextIndex];
  if (!next || next === current) return;
  event.preventDefault();
  next.focus();
}

export function Accordion({ className, onKeyDown, ...props }: ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      {...props}
      data-slot="accordion"
      className={cn("divide-y divide-border rounded-lg border border-border", className)}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented) moveAccordionFocus(event);
      }}
    />
  );
}

const AccordionItemContext = createContext<string | null>(null);

export function AccordionItem({ className, ...props }: ComponentProps<typeof AccordionPrimitive.Item>) {
  const panelId = useId();
  return (
    <AccordionItemContext.Provider value={panelId}>
      <AccordionPrimitive.Item data-slot="accordion-item" className={cn("px-4", className)} {...props} />
    </AccordionItemContext.Provider>
  );
}

export function AccordionTrigger({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Trigger>) {
  const panelId = useContext(AccordionItemContext);
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        {...props}
        data-slot="accordion-trigger"
        type="button"
        aria-controls={props["aria-controls"] ?? panelId ?? undefined}
        className={cn(
          "group flex flex-1 items-center justify-between gap-3 py-3 text-left text-sm font-medium outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-disabled:cursor-not-allowed data-disabled:opacity-50",
          className,
        )}
      >
        {children}
        <ChevronDownIcon className="transition-transform group-data-panel-open:rotate-180" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionPanel({ className, id, ...props }: ComponentProps<typeof AccordionPrimitive.Panel>) {
  const panelId = useContext(AccordionItemContext);
  return (
    <AccordionPrimitive.Panel
      {...props}
      data-slot="accordion-panel"
      id={id ?? panelId ?? undefined}
      className={cn("pb-3 text-sm text-muted-foreground", className)}
    />
  );
}
