"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { progressApi } from "./progress.api";

export { progressApi };

type RootProps = ComponentProps<typeof ProgressPrimitive.Root>;

export type ProgressProps = Omit<RootProps, "className" | "children" | "value"> & {
  className?: string | undefined;
  label: ReactNode;
  value: number;
};

export function Progress({ className, label, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive.Root data-slot="progress" className={cn("grid gap-2", className)} {...props}>
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <ProgressPrimitive.Label className="font-medium text-foreground">{label}</ProgressPrimitive.Label>
        <ProgressPrimitive.Value className="text-muted-foreground tabular-nums" />
      </div>
      <ProgressPrimitive.Track className="h-2 overflow-hidden rounded-full bg-muted">
        <ProgressPrimitive.Indicator className="rounded-full bg-primary" />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  );
}
