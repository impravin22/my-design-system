"use client";

import { Children, useCallback, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { childKey, hasRenderableContent } from "../lib/content";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/icons";
import { Button } from "./button";
import { carouselApi } from "./carousel.api";

export { carouselApi };

/** One press moves most of a screen, so the last item seen stays in view. */
const SHARE_OF_WIDTH = 0.8;
const EDGE_SLACK = 1;

/** Right-to-left strips count their scroll backwards, so only the distance matters. */
function endsOf(strip: HTMLElement): { start: boolean; end: boolean } {
  const travelled = Math.abs(strip.scrollLeft);
  return { start: travelled <= EDGE_SLACK, end: travelled + strip.clientWidth >= strip.scrollWidth - EDGE_SLACK };
}

export type CarouselProps = Omit<ComponentProps<"div">, "children"> & {
  label: string;
  heading?: ReactNode;
  previousLabel?: string | undefined;
  nextLabel?: string | undefined;
  itemClassName?: string | undefined;
  children: ReactNode;
};

/** A strip that scrolls sideways. It scrolls by touch, by the arrow keys and by its two buttons. */
export function Carousel({
  className,
  label,
  heading,
  previousLabel = "Previous",
  nextLabel = "Next",
  itemClassName,
  children,
  ...props
}: CarouselProps) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const items = Children.toArray(children);

  const measure = useCallback(() => {
    const strip = track.current;
    if (!strip) return;
    const ends = endsOf(strip);
    setAtStart(ends.start);
    setAtEnd(ends.end);
  }, []);

  useEffect(() => {
    measure();
    const strip = track.current;
    if (!strip || typeof ResizeObserver === "undefined") return undefined;
    const watcher = new ResizeObserver(measure);
    watcher.observe(strip);
    // An item that grows changes how far there is to scroll without changing the strip's own size.
    for (const item of strip.children) watcher.observe(item);
    return () => watcher.disconnect();
  }, [measure, items.length]);

  if (items.length === 0) return null;
  // With everything in view there is nothing to scroll, so it takes no focus and shows no buttons.
  const still = atStart && atEnd;

  const step = (direction: 1 | -1) => {
    const strip = track.current;
    if (!strip) return;
    // Read where it is now. The state can be a moment behind the strip.
    const ends = endsOf(strip);
    if (direction === -1 ? ends.start : ends.end) return;
    const forward = getComputedStyle(strip).direction === "rtl" ? -1 : 1;
    const calm = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.scrollBy({ left: direction * forward * strip.clientWidth * SHARE_OF_WIDTH, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <div data-slot="carousel" className={className} {...props}>
      <div className="flex items-end justify-between gap-6">
        <div className="min-w-0">{hasRenderableContent(heading) ? heading : null}</div>
        {/* At an end a button stays focusable and says so, because a disabled one would drop keyboard focus. */}
        <div className={cn("flex shrink-0 gap-2", still && "hidden")}>
          <Button
            variant="outline"
            size="icon"
            aria-label={previousLabel}
            aria-disabled={atStart ? true : undefined}
            onClick={() => step(-1)}
            className="aria-disabled:cursor-default aria-disabled:opacity-50 aria-disabled:hover:bg-background"
          >
            <ChevronLeftIcon className="rtl:-scale-x-100" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={nextLabel}
            aria-disabled={atEnd ? true : undefined}
            onClick={() => step(1)}
            className="aria-disabled:cursor-default aria-disabled:opacity-50 aria-disabled:hover:bg-background"
          >
            <ChevronRightIcon className="rtl:-scale-x-100" />
          </Button>
        </div>
      </div>
      {/* It takes focus so the arrow keys can scroll it. The role is written out because Safari drops list semantics once the bullets are gone. */}
      <ul
        ref={track}
        role="list"
        tabIndex={still ? undefined : 0}
        aria-label={label}
        onScroll={measure}
        className="-mx-1 mt-7 flex snap-x snap-mandatory scroll-px-1 gap-6 overflow-x-auto rounded-lg px-1 pt-1 pb-4 [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        {items.map((item, index) => (
          <li key={childKey(item, index)} className={cn("w-60 shrink-0 snap-start", itemClassName)}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
