import type { ComponentProps } from "react";
import { cn } from "../lib/cn";
import { skeletonApi } from "./skeleton.api";

export { skeletonApi };

export type SkeletonProps = Omit<ComponentProps<"div">, "children"> & {
  shape?: "rect" | "circle" | undefined;
};

/** Size it with className. Put aria-busy on the container that is loading. */
export function Skeleton({ className, shape = "rect", ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn("bg-muted forced-colors:bg-[GrayText] motion-safe:animate-pulse", shape === "circle" ? "rounded-full" : "rounded-sm", className)}
      {...props}
    />
  );
}
