import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { hasRenderableContent } from "../lib/content";
import { quoteApi } from "./quote.api";

export { quoteApi };

export type QuoteProps = Omit<ComponentProps<"figure">, "children"> & {
  children: ReactNode;
  source?: ReactNode;
  cite?: string | undefined;
};

/** Somebody's words, set large, with who said them. Only ever real words. */
export function Quote({ className, children, source, cite, ...props }: QuoteProps) {
  return (
    <figure data-slot="quote" className={cn("max-w-3xl", className)} {...props}>
      <blockquote cite={cite} className="text-3xl leading-snug font-semibold text-balance text-foreground sm:text-4xl">
        {children}
      </blockquote>
      {hasRenderableContent(source) ? <figcaption className="mt-6 text-sm text-muted-foreground">{source}</figcaption> : null}
    </figure>
  );
}
