"use client";

import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { hasRenderableContent } from "../lib/content";
import { productCardApi } from "./product-card.api";

export { productCardApi };

export type ProductCardProps = Omit<ComponentProps<"article">, "title"> & {
  title: ReactNode;
  description?: ReactNode;
  price?: ReactNode;
  media?: ReactNode;
  href?: string | undefined;
  render?: useRender.RenderProp | undefined;
  titleAs?: "h2" | "h3" | "h4" | undefined;
};

/** A thing for sale. With an address, the name is the link and the whole card takes the click. */
export function ProductCard({ className, title, description, price, media, href, render, titleAs: Title = "h3", ...props }: ProductCardProps) {
  const linked = href !== undefined || render !== undefined;
  const link = useRender({
    defaultTagName: "a",
    render,
    enabled: linked,
    props: {
      ...(href === undefined ? {} : { href }),
      children: title,
      className:
        "rounded-sm after:absolute after:inset-0 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    },
  });

  return (
    <article data-slot="product-card" className={cn("relative min-w-0", className)} {...props}>
      {hasRenderableContent(media) ? (
        <div className="mb-4 [&_img]:aspect-[4/5] [&_img]:w-full [&_img]:rounded-lg [&_img]:object-cover">{media}</div>
      ) : null}
      <Title className="font-semibold text-foreground">{linked ? link : title}</Title>
      {hasRenderableContent(description) ? <div className="mt-1 text-sm text-muted-foreground">{description}</div> : null}
      {hasRenderableContent(price) ? <div className="mt-3 text-sm font-medium text-foreground">{price}</div> : null}
    </article>
  );
}
