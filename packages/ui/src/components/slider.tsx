"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { DEFAULT_LOCALE } from "../lib/locale";
import { sliderApi } from "./slider.api";

export { sliderApi };

type RootProps = SliderPrimitive.Root.Props<number>;

/** One thumb on a horizontal track is all this draws, so the options for more are left out. */
export type SliderProps = Omit<
  RootProps,
  "className" | "children" | "render" | "orientation" | "thumbAlignment" | "thumbCollisionBehavior" | "minStepsBetweenValues"
> & {
  className?: string | undefined;
  label: ReactNode;
};

export function Slider({ className, label, locale = DEFAULT_LOCALE, ...props }: SliderProps) {
  return (
    <SliderPrimitive.Root<number> data-slot="slider" className={cn("grid gap-2 data-disabled:opacity-50", className)} locale={locale} {...props}>
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <SliderPrimitive.Label className="font-medium text-foreground">{label}</SliderPrimitive.Label>
        <SliderPrimitive.Value className="text-muted-foreground tabular-nums" />
      </div>
      <SliderPrimitive.Control className="flex h-5 touch-none items-center select-none">
        <SliderPrimitive.Track className="h-1.5 w-full rounded-full bg-muted forced-colors:bg-[GrayText]">
          <SliderPrimitive.Indicator className="rounded-full bg-primary forced-colors:bg-[Highlight]" />
          <SliderPrimitive.Thumb className="size-5 rounded-full border-2 border-solid border-primary bg-background forced-colors:border-[CanvasText] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring" />
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}
