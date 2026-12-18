"use client";

import { useRender } from "@base-ui/react/use-render";
import { cn } from "../lib/cn";
import { linkApi } from "./link.api";

export { linkApi };

export type LinkProps = useRender.ComponentProps<"a">;

export function Link({ render, className, rel, ...props }: LinkProps) {
  const safeRel = rel ?? (props.target === "_blank" ? "noopener noreferrer" : undefined);

  return useRender({
    defaultTagName: "a",
    render,
    props: {
      "data-slot": "link",
      ...props,
      ...(safeRel === undefined ? {} : { rel: safeRel }),
      className: cn(
        "rounded-sm text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      ),
    },
  });
}
