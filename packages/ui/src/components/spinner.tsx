import type { ComponentProps } from "react";
import { cn } from "../lib/cn";
import { Spinner as SpinnerIcon } from "../lib/icons";
import { spinnerApi } from "./spinner.api";

export { spinnerApi };

const sizes = { sm: "size-4", md: "size-6", lg: "size-8" } as const;

export type SpinnerProps = Omit<ComponentProps<"span">, "children"> & {
  size?: keyof typeof sizes | undefined;
  label?: string | undefined;
};

export function Spinner({ className, size = "md", label = "Loading", ...props }: SpinnerProps) {
  return (
    <span data-slot="spinner" role="status" className={cn("inline-flex text-primary", className)} {...props}>
      <SpinnerIcon className={cn(sizes[size], "motion-safe:animate-spin")} />
      <span className="sr-only">{label}</span>
    </span>
  );
}
