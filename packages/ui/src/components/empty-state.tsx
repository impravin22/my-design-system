import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { emptyStateApi } from "./empty-state.api";

export { emptyStateApi };

export type EmptyStateProps = Omit<ComponentProps<"div">, "title"> & {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  titleAs?: "h2" | "h3" | "h4" | "p" | undefined;
};

const shown = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== "";

export function EmptyState({ className, title, description, icon, titleAs: Title = "h3", children, ...props }: EmptyStateProps) {
  return (
    <div data-slot="empty-state" className={cn("flex flex-col items-center gap-4 p-8 text-center", className)} {...props}>
      {shown(icon) ? (
        <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground [&_svg]:size-6">
          {icon}
        </span>
      ) : null}
      <div className="grid max-w-sm gap-1">
        <Title className="text-base font-semibold text-foreground">{title}</Title>
        {shown(description) ? <div className="text-sm text-muted-foreground">{description}</div> : null}
      </div>
      {children}
    </div>
  );
}
