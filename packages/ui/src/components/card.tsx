import type { ComponentProps } from "react";
import { cn } from "../lib/cn";
import { cardApi } from "./card.api";

export { cardApi };

export function Card({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      data-slot="card"
      className={cn("rounded-lg border border-border bg-card text-card-foreground shadow-md", className)}
      style={{
        backgroundColor: "var(--ds-card-background)",
        color: "var(--ds-card-foreground)",
        borderColor: "var(--ds-card-border)",
        borderRadius: "var(--ds-card-radius, 0.875rem)",
        boxShadow: "var(--ds-card-shadow)",
      }}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<"header">) {
  return <header className={cn("grid gap-1 px-6 pt-6", className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 className={cn("text-base font-semibold", className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("px-6 py-4", className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<"footer">) {
  return <footer className={cn("flex items-center px-6 pb-6", className)} {...props} />;
}
