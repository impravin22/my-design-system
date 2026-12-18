import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { hasRenderableContent } from "../lib/content";
import { callToActionApi } from "./call-to-action.api";

export { callToActionApi };

const tones = {
  secondary: "bg-secondary text-secondary-foreground",
  primary: "bg-primary text-primary-foreground",
  muted: "bg-muted text-foreground",
} as const;

export type CallToActionProps = Omit<ComponentProps<"section">, "title"> & {
  title: ReactNode;
  description?: ReactNode;
  tone?: keyof typeof tones | undefined;
  titleAs?: "h2" | "h3" | undefined;
};

/** The band that closes a page: what to do next, said once. Its children are the actions. */
export function CallToAction({ className, title, description, tone = "secondary", titleAs: Title = "h2", children, ...props }: CallToActionProps) {
  const titleId = useId();

  return (
    <section
      data-slot="call-to-action"
      aria-labelledby={titleId}
      className={cn(
        "flex min-w-0 flex-col justify-between gap-8 rounded-xl border border-solid border-button-secondary-border p-6 sm:p-8 md:flex-row md:items-end",
        tones[tone],
        className,
      )}
      {...props}
    >
      <div className="min-w-0">
        <Title id={titleId} className="text-4xl font-semibold text-balance">
          {title}
        </Title>
        {hasRenderableContent(description) ? <div className="mt-3 max-w-md">{description}</div> : null}
      </div>
      {hasRenderableContent(children) ? <div className="flex shrink-0 flex-wrap gap-3">{children}</div> : null}
    </section>
  );
}
