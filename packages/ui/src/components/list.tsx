"use client";

import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { ChevronRightIcon } from "../lib/icons";
import { listApi } from "./list.api";

export { listApi };

/** The role is written out because Safari drops list semantics once the bullets are gone. */
export function List({ className, ...props }: ComponentProps<"ul">) {
  // eslint-disable-next-line jsx-a11y/no-redundant-roles
  return <ul data-slot="list" role="list" className={cn("divide-y divide-border", className)} {...props} />;
}

export type ListItemProps = Omit<ComponentProps<"li">, "title" | "children"> & {
  title: ReactNode;
  description?: ReactNode;
  trailing?: ReactNode;
  href?: string | undefined;
  render?: useRender.RenderProp | undefined;
};

const shown = (node: ReactNode) => node !== undefined && node !== null && node !== false;

export function ListItem({ className, title, description, trailing, href, render, ...props }: ListItemProps) {
  const linked = href !== undefined || render !== undefined;
  const row = (
    <>
      <span className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)]">
        <span className={cn("text-sm font-medium [overflow-wrap:anywhere] text-foreground", linked && "group-hover:underline")}>{title}</span>
        {shown(description) ? <span className="text-sm [overflow-wrap:anywhere] text-muted-foreground">{description}</span> : null}
      </span>
      {shown(trailing) ? <span className="shrink-0 text-sm text-foreground">{trailing}</span> : null}
      {linked ? <ChevronRightIcon className="shrink-0 text-muted-foreground rtl:-scale-x-100" /> : null}
    </>
  );
  const link = useRender({
    defaultTagName: "a",
    render,
    enabled: linked,
    props: {
      ...(href === undefined ? {} : { href }),
      children: row,
      className:
        "group flex items-center gap-4 rounded-sm py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    },
  });

  return (
    <li data-slot="list-item" className={className} {...props}>
      {linked ? link : <div className="flex items-center gap-4 py-3">{row}</div>}
    </li>
  );
}
