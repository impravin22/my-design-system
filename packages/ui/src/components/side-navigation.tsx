"use client";

import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { sideNavigationApi } from "./side-navigation.api";

export { sideNavigationApi };

export type SideNavigationProps = Omit<ComponentProps<"nav">, "aria-label"> & {
  label: string;
};

export function SideNavigation({ className, label, children, ...props }: SideNavigationProps) {
  return (
    <nav data-slot="side-navigation" aria-label={label} className={className} {...props}>
      {/* eslint-disable-next-line jsx-a11y/no-redundant-roles -- Safari drops list semantics once the bullets are gone */}
      <ul role="list" className="grid gap-1">
        {children}
      </ul>
    </nav>
  );
}

export type SideNavigationItemProps = useRender.ComponentProps<"a"> & {
  current?: boolean | undefined;
  icon?: ReactNode;
};

export function SideNavigationItem({ current = false, icon, render, className, children, ...props }: SideNavigationItemProps) {
  const link = useRender({
    defaultTagName: "a",
    render,
    props: {
      ...props,
      ...(current ? { "aria-current": "page" as const } : {}),
      className: cn(
        "flex min-h-10 items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-accent-foreground forced-colors:aria-[current=page]:bg-[Highlight] forced-colors:aria-[current=page]:text-[HighlightText]",
        className,
      ),
      children: (
        <>
          {icon ? (
            <span aria-hidden="true" className="flex shrink-0 [&_svg]:size-4">
              {icon}
            </span>
          ) : null}
          <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
        </>
      ),
    },
  });

  return <li>{link}</li>;
}
