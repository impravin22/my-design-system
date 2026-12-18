"use client";

import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps } from "react";
import { cn } from "../lib/cn";
import { ChevronRightIcon } from "../lib/icons";
import { breadcrumbApi } from "./breadcrumb.api";

export { breadcrumbApi };

export function Breadcrumb({ className, children, ...props }: ComponentProps<"nav">) {
  return (
    <nav data-slot="breadcrumb" aria-label="Breadcrumb" className={className} {...props}>
      <ol className="flex flex-wrap items-center gap-2 text-sm">{children}</ol>
    </nav>
  );
}

export type BreadcrumbItemProps = useRender.ComponentProps<"a"> & {
  current?: boolean | undefined;
};

/** The page the visitor is on is text. Every other item is a link. */
export function BreadcrumbItem({ current = false, render, className, children, ...props }: BreadcrumbItemProps) {
  const link = useRender({
    defaultTagName: "a",
    render,
    enabled: !current,
    props: {
      ...props,
      children,
      className: cn(
        "rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      ),
    },
  });

  return (
    <li className="inline-flex items-center gap-2 [&:first-child>svg]:hidden">
      <ChevronRightIcon className="text-muted-foreground" />
      {current ? (
        <span aria-current="page" className={cn("font-medium text-foreground", className)}>
          {children}
        </span>
      ) : (
        link
      )}
    </li>
  );
}
