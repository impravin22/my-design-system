import type { ComponentProps } from "react";
import { cn } from "../lib/cn";
import { bentoApi } from "./bento.api";

export { bentoApi };

export function Bento({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="bento" className={cn("grid gap-4 md:grid-cols-6", className)} {...props} />;
}

const tones = {
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  accent: "bg-accent text-accent-foreground",
  muted: "bg-muted text-foreground",
} as const;

const sizes = {
  small: "md:col-span-2",
  half: "md:col-span-3",
  large: "md:col-span-4 md:row-span-2 md:min-h-96",
} as const;

export type BentoTileProps = ComponentProps<"div"> & {
  tone?: keyof typeof tones | undefined;
  size?: keyof typeof sizes | undefined;
};

/**
 * A tile keeps its first child at the top and its last at the bottom.
 * The edge only shows in the High contrast theme. On a primary or accent tile, give a Link the class text-inherit.
 */
export function BentoTile({ className, tone = "muted", size = "small", ...props }: BentoTileProps) {
  return (
    <div
      data-slot="bento-tile"
      className={cn(
        "flex min-w-0 flex-col justify-between gap-8 rounded-xl border border-solid border-button-secondary-border p-6 sm:p-8",
        tones[tone],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
