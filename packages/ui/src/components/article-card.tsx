"use client";

import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { hasRenderableContent } from "../lib/content";
import { articleCardApi } from "./article-card.api";

export { articleCardApi };

export type ArticleCardProps = Omit<ComponentProps<"article">, "title" | "children"> & {
  title: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  media?: ReactNode;
  href?: string | undefined;
  render?: useRender.RenderProp | undefined;
  titleAs?: "h2" | "h3" | "h4" | undefined;
};

/** The link is stretched over the card. Anything else to press inside it is lifted above the link. */
const ABOVE_THE_LINK = "[&_a]:relative [&_a]:z-10 [&_button]:relative [&_button]:z-10";

/** Something to read: a story, a piece of news or a guide. With an address, the whole card takes the click. */
export function ArticleCard({ className, title, description, meta, media, href, render, titleAs: Title = "h3", ...props }: ArticleCardProps) {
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
    <article data-slot="article-card" className={cn("relative min-w-0 [overflow-wrap:anywhere]", className)} {...props}>
      {hasRenderableContent(media) ? (
        <div
          className={cn(
            "mb-4 [&_img:not([data-slot])]:aspect-[3/2] [&_img:not([data-slot])]:w-full [&_img:not([data-slot])]:rounded-lg [&_img:not([data-slot])]:object-cover",
            ABOVE_THE_LINK,
          )}
        >
          {media}
        </div>
      ) : null}
      {hasRenderableContent(meta) ? <div className={cn("mb-2 text-sm text-muted-foreground", ABOVE_THE_LINK)}>{meta}</div> : null}
      <Title className="text-xl font-semibold text-foreground">{linked ? link : title}</Title>
      {hasRenderableContent(description) ? <div className={cn("mt-2 text-muted-foreground", ABOVE_THE_LINK)}>{description}</div> : null}
    </article>
  );
}
