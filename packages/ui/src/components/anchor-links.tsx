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
/** A band a little above the middle of the screen, where the eye is while reading. */
const READING_BAND = "-40% 0px -55% 0px";

/** The id of the section in the reading band. Ids come as one string, so a new array each render does not start it again. */
function useSectionInView(ids: string): string | undefined {
  const [inView, setInView] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (ids === "" || typeof IntersectionObserver === "undefined") return undefined;
    const watcher = new IntersectionObserver(
      (entries) => {
        const seen = entries.find((entry) => entry.isIntersecting);
        if (seen) setInView(seen.target.id);
      },
      { rootMargin: READING_BAND },
    );
    for (const id of ids.split(BETWEEN_IDS)) {
      const section = document.getElementById(id);
      if (section) watcher.observe(section);
    }
    return () => watcher.disconnect();
  }, [ids]);

  return inView;
}

/** Links to places on the same page. The one in view is marked for the eye and for screen readers. */
export function AnchorLinks({ className, links, ...props }: AnchorLinksProps) {
  const ids = links.flatMap((link) => (link.href.startsWith("#") && link.href.length > 1 ? [link.href.slice(1)] : []));
  const inView = useSectionInView(ids.join(BETWEEN_IDS));

  return (
    <nav data-slot="anchor-links" aria-label="On this page" className={cn("overflow-x-auto border-b border-border", className)} {...props}>
      {/* The role is written out because Safari drops list semantics once the bullets are gone. */}
      <ul role="list" className="flex gap-6 text-sm">
        {links.map((link) => (
          <li key={link.href} className="shrink-0">
            <a
              href={link.href}
              aria-current={inView !== undefined && link.href === `#${inView}` ? "location" : undefined}
              className="inline-block border-b-2 border-solid border-transparent py-3 text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current=location]:border-primary aria-[current=location]:text-foreground"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
