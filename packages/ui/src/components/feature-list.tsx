import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { hasRenderableContent } from "../lib/content";
import { featureListApi } from "./feature-list.api";

export { featureListApi };

export function FeatureList({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="feature-list" className={cn("grid gap-10 md:grid-cols-3", className)} {...props} />;
}

export type FeatureProps = Omit<ComponentProps<"div">, "title"> & {
  title: ReactNode;
  action?: ReactNode;
  titleAs?: "h2" | "h3" | "h4" | undefined;
};

/** One reason, with no box round it. Space and type do the grouping. */
export function Feature({ className, title, action, titleAs: Title = "h3", children, ...props }: FeatureProps) {
  return (
    <div data-slot="feature" className={cn("min-w-0", className)} {...props}>
      <Title className="text-xl font-semibold text-foreground">{title}</Title>
      {hasRenderableContent(children) ? <div className="mt-2 text-muted-foreground">{children}</div> : null}
      {hasRenderableContent(action) ? <div className="mt-4 text-sm">{action}</div> : null}
    </div>
  );
}
