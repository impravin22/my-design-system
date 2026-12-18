import type { ComponentProps } from "react";
import { cn } from "../lib/cn";
import { separatorApi } from "./separator.api";

export { separatorApi };

export type SeparatorProps = Omit<ComponentProps<"div">, "children" | "role"> & {
  orientation?: "horizontal" | "vertical" | undefined;
  decorative?: boolean | undefined;
};

export function Separator({ className, orientation = "horizontal", decorative = false, ...props }: SeparatorProps) {
  const vertical = orientation === "vertical";

  return (
    <div
      data-slot="separator"
      role={decorative ? "none" : "separator"}
      aria-orientation={vertical && !decorative ? "vertical" : undefined}
      className={cn("shrink-0 bg-border forced-colors:bg-[CanvasText]", vertical ? "w-px self-stretch" : "h-px w-full", className)}
      {...props}
    />
  );
}
