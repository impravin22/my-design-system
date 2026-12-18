import { Children, useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { childKey, hasRenderableContent } from "../lib/content";
import { siteFooterApi } from "./site-footer.api";

export { siteFooterApi };

export type SiteFooterProps = ComponentProps<"footer"> & {
  brand: ReactNode;
  description?: ReactNode;
};

/** The bottom of every page. Its children are SiteFooterList, one for each group of links. */
export function SiteFooter({ className, brand, description, children, ...props }: SiteFooterProps) {
  return (
    <footer
      data-slot="site-footer"
      className={cn("flex flex-col gap-8 border-t border-border py-10 text-sm md:flex-row", className)}
      {...props}
    >
      <div className="min-w-0 md:flex-[2]">
        <div className="text-lg font-semibold text-foreground">{brand}</div>
        {hasRenderableContent(description) ? <div className="mt-2 max-w-xs text-muted-foreground">{description}</div> : null}
      </div>
      {children}
    </footer>
  );
}

export type SiteFooterListProps = Omit<ComponentProps<"nav">, "title"> & {
  title: ReactNode;
  titleAs?: "h2" | "h3" | undefined;
};

/** One group of links, named by its title. Each child is a link, and becomes an item in the list. */
export function SiteFooterList({ className, title, titleAs: Title = "h2", children, ...props }: SiteFooterListProps) {
  const titleId = useId();

  return (
    <nav data-slot="site-footer-list" aria-labelledby={titleId} className={cn("min-w-0 md:flex-1", className)} {...props}>
      <Title id={titleId} className="font-semibold text-foreground">
        {title}
      </Title>
      {/* The role is written out because Safari drops list semantics once the bullets are gone. */}
      <ul role="list" className="mt-3 grid gap-2 [&_a]:rounded-sm [&_a]:text-muted-foreground [&_a:hover]:text-foreground">
        {Children.toArray(children).map((link, index) => (
          <li key={childKey(link, index)}>{link}</li>
        ))}
      </ul>
    </nav>
  );
}
