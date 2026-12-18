"use client";

import { useRender } from "@base-ui/react/use-render";
import { Children, useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { childKey, hasRenderableContent } from "../lib/content";
import { siteFooterApi } from "./site-footer.api";

export { siteFooterApi };

export type SiteFooterProps = ComponentProps<"footer"> & {
  brand: ReactNode;
  description?: ReactNode;
  label?: string | undefined;
};

/** The bottom of every page. Its children are SiteFooterList, one for each group of links, inside one navigation. */
export function SiteFooter({ className, brand, description, label = "Footer", children, ...props }: SiteFooterProps) {
  return (
    <footer
      data-slot="site-footer"
      className={cn("flex flex-col gap-8 border-t border-border py-10 text-sm md:flex-row", className)}
      {...props}
    >
      <div className="min-w-0 md:flex-1">
        <div className="text-lg font-semibold text-foreground">{brand}</div>
        {hasRenderableContent(description) ? <div className="mt-2 max-w-xs text-muted-foreground">{description}</div> : null}
      </div>
      {hasRenderableContent(children) ? (
        <nav aria-label={label} className="flex min-w-0 flex-col gap-8 sm:flex-row md:flex-1">
          {children}
        </nav>
      ) : null}
    </footer>
  );
}

export type SiteFooterListProps = Omit<ComponentProps<"div">, "title"> & {
  title: ReactNode;
  titleAs?: "h2" | "h3" | undefined;
};

/** One group of links, named by its title. Each child is a link, and becomes an item in the list. */
export function SiteFooterList({ className, title, titleAs: Title = "h2", children, ...props }: SiteFooterListProps) {
  const titleId = useId();

  return (
    <div data-slot="site-footer-list" className={cn("min-w-0 flex-1", className)} {...props}>
      <Title id={titleId} className="font-semibold text-foreground">
        {title}
      </Title>
      {/* The role is written out because Safari drops list semantics once the bullets are gone. */}
      <ul role="list" aria-labelledby={titleId} className="mt-3 grid gap-2">
        {Children.toArray(children).map((link, index) => (
          <li key={childKey(link, index)}>{link}</li>
        ))}
      </ul>
    </div>
  );
}

export type SiteFooterLinkProps = useRender.ComponentProps<"a">;

/** One link in the footer. It carries its own look, so a class of yours on it still wins. */
export function SiteFooterLink({ render, className, ...props }: SiteFooterLinkProps) {
  return useRender({
    defaultTagName: "a",
    render,
    props: { "data-slot": "site-footer-link", ...props, className: cn("rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", className) },
  });
}
