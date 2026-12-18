import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { hasRenderableContent } from "../lib/content";
import { heroApi } from "./hero.api";

export { heroApi };

export type HeroProps = Omit<ComponentProps<"section">, "title" | "children"> & {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  note?: ReactNode;
  media?: ReactNode;
  titleAs?: "h1" | "h2" | undefined;
};

/** The first screen of a page: one heading, one sentence, one or two actions and a picture. */
export function Hero({ className, title, description, actions, note, media, titleAs: Title = "h1", ...props }: HeroProps) {
  const pictured = hasRenderableContent(media);

  return (
    <section data-slot="hero" className={cn("grid items-center gap-10 py-12 lg:py-16", pictured && "lg:grid-cols-12", className)} {...props}>
      <div className={cn("min-w-0", pictured ? "lg:col-span-6" : "max-w-3xl")}>
        <Title className="text-5xl font-semibold text-balance break-words text-foreground sm:text-6xl">{title}</Title>
        {hasRenderableContent(description) ? <div className="mt-5 max-w-md text-lg text-muted-foreground">{description}</div> : null}
        {hasRenderableContent(actions) ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
        {hasRenderableContent(note) ? <div className="mt-8 text-sm text-muted-foreground">{note}</div> : null}
      </div>
      {pictured ? <div className="relative min-w-0 lg:col-span-6">{media}</div> : null}
    </section>
  );
}
