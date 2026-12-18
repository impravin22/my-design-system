import { Children, type ComponentProps, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { childKey, hasRenderableContent } from "../lib/content";
import { siteHeaderApi } from "./site-header.api";

export { siteHeaderApi };

export type SiteHeaderProps = Omit<ComponentProps<"header">, "children"> & {
  brand: ReactNode;
  actions?: ReactNode;
  label?: string | undefined;
  children?: ReactNode;
};

/** The top of every page. Each child is one place to go, and becomes an item in the list. */
export function SiteHeader({ className, brand, actions, label = "Main", children, ...props }: SiteHeaderProps) {
  const places = Children.toArray(children);

  return (
    <header
      data-slot="site-header"
      className={cn("flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-border py-4", className)}
      {...props}
    >
      <div className="text-lg font-semibold text-foreground [&_a]:rounded-sm">{brand}</div>
      {places.length > 0 ? (
        <nav aria-label={label} className="order-3 w-full sm:order-none sm:w-auto">
          {/* The role is written out because Safari drops list semantics once the bullets are gone. */}
          <ul
            role="list"
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm [&_a]:rounded-sm [&_a]:text-muted-foreground [&_a:hover]:text-foreground [&_a[aria-current=page]]:font-medium [&_a[aria-current=page]]:text-foreground"
          >
            {places.map((place, index) => (
              <li key={childKey(place, index)}>{place}</li>
            ))}
          </ul>
        </nav>
      ) : null}
      {hasRenderableContent(actions) ? <div className="flex items-center gap-2">{actions}</div> : null}
    </header>
  );
}
