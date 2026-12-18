"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { DEFAULT_LOCALE } from "../lib/locale";
import { progressApi } from "./progress.api";

export { progressApi };

type RootProps = ComponentProps<typeof ProgressPrimitive.Root>;

export type ProgressProps = Omit<RootProps, "className" | "children" | "value"> & {
  className?: string | undefined;
  label: ReactNode;
  value: number;
};

export function Progress({ className, label, value, locale = DEFAULT_LOCALE, ...props }: ProgressProps) {
  // Base UI shows no number at all for a value that is not one, so it counts as the start.
  const amount = Number.isFinite(value) ? value : (props.min ?? 0);

  return (
    <ProgressPrimitive.Root data-slot="progress" className={cn("grid gap-2", className)} value={amount} locale={locale} {...props}>
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <ProgressPrimitive.Label className="font-medium text-foreground">{label}</ProgressPrimitive.Label>
        <ProgressPrimitive.Value className="text-muted-foreground tabular-nums" />
      </div>
      <ProgressPrimitive.Track className="h-2 overflow-hidden rounded-full bg-muted forced-colors:border forced-colors:border-solid forced-colors:border-[CanvasText]">
        <ProgressPrimitive.Indicator className="rounded-full bg-primary forced-colors:bg-[Highlight]" />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  );
}
