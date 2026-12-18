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
      {/* eslint-disable-next-line jsx-a11y/no-redundant-roles -- Safari drops list semantics once the numbers are gone */}
      <ol role="list" className="flex flex-wrap items-center gap-2 text-sm">
        {children}
      </ol>
    </nav>
  );
}

export type BreadcrumbItemProps = useRender.ComponentProps<"a"> & {
  current?: boolean | undefined;
};

/** The page the visitor is on is text, so it takes no href. Every other item is a link. */
export function BreadcrumbItem({ current = false, render, className, children, href, target, rel, download, ...props }: BreadcrumbItemProps) {
  const item = useRender({
    defaultTagName: current ? "span" : "a",
    render: current ? undefined : render,
    props: current
      ? { ...props, "aria-current": "page", children, className: cn("font-medium text-foreground", className) }
      : {
          ...props,
          ...(href === undefined ? {} : { href }),
          ...(target === undefined ? {} : { target }),
          ...(rel === undefined ? {} : { rel }),
          ...(download === undefined ? {} : { download }),
          children,
          className: cn(
            "rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            className,
          ),
        },
  });

  return (
    <li className="inline-flex min-w-0 items-center gap-2 [overflow-wrap:anywhere] [&:first-child>svg]:hidden">
      <ChevronRightIcon className="shrink-0 text-muted-foreground rtl:-scale-x-100" />
      {item}
    </li>
  );
}
