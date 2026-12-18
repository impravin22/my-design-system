"use client";

import { useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { anchorLinksApi } from "./anchor-links.api";

export { anchorLinksApi };

export interface AnchorLink {
  href: string;
  label: ReactNode;
}

export type AnchorLinksProps = Omit<ComponentProps<"nav">, "children"> & {
  links: readonly AnchorLink[];
};

const BETWEEN_IDS = "\n";
/** A section counts as reached once its top has passed this share of the screen height. */
const READING_LINE = 0.35;
const END_SLACK = 2;

/** The id an href points at on this page. An address written with percent signs is read back first. */
function idOf(href: string): string | undefined {
  if (!href.startsWith("#") || href.length < 2) return undefined;
  try {
    return decodeURIComponent(href.slice(1));
  } catch {
    return href.slice(1);
  }
}

/**
 * The section being read: the lowest one whose top has passed the reading line.
 * At the very end of the page a short last section may never reach the line, so the lowest one on screen wins.
 */
function sectionInView(ids: readonly string[]): string | undefined {
  const line = window.innerHeight * READING_LINE;
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - END_SLACK;
  let reached: { id: string; top: number } | undefined;
  let lowestOnScreen: { id: string; top: number } | undefined;
  for (const id of ids) {
    const section = document.getElementById(id);
    if (!section) continue;
    const top = section.getBoundingClientRect().top;
    if (top <= line && (!reached || top > reached.top)) reached = { id, top };
    if (top < window.innerHeight && (!lowestOnScreen || top > lowestOnScreen.top)) lowestOnScreen = { id, top };
  }
  return atEnd && lowestOnScreen ? lowestOnScreen.id : reached?.id;
}

/** Ids come as one string, so a new array on each render does not start the listeners again. */
function useSectionInView(ids: string): string | undefined {
  const [inView, setInView] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (ids === "") return undefined;
    const order = ids.split(BETWEEN_IDS);
    // Sections are looked up on each read, so one that arrives later is still found.
    const read = () => setInView(sectionInView(order));
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [ids]);

  return inView;
}

/** Links to places on the same page. The section being read is marked for the eye and for screen readers. */
export function AnchorLinks({ className, links, ...props }: AnchorLinksProps) {
  const ids = links.flatMap((link) => idOf(link.href) ?? []);
  const inView = useSectionInView(ids.join(BETWEEN_IDS));

  return (
    <nav data-slot="anchor-links" aria-label="On this page" className={cn("overflow-x-auto border-b border-border", className)} {...props}>
      {/* The role is written out because Safari drops list semantics once the bullets are gone. */}
      <ul role="list" className="flex gap-6 text-sm">
        {links.map((link, index) => (
          // Two links may share an address, so the place is part of the key.
          <li key={`${link.href} ${index}`} className="shrink-0">
            <a
              href={link.href}
              aria-current={inView !== undefined && idOf(link.href) === inView ? "location" : undefined}
              className="inline-block border-b-2 border-solid border-transparent py-3 text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current=location]:border-primary aria-[current=location]:font-medium aria-[current=location]:text-foreground forced-colors:aria-[current=location]:border-[Highlight]"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
