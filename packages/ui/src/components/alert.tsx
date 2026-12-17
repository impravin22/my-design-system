import type { ComponentProps } from "react";
import { cn } from "../lib/cn";
import { ErrorIcon, InfoIcon, SuccessIcon, WarningIcon } from "../lib/icons";
import { alertApi } from "./alert.api";

export { alertApi };

const tones = {
  info: { icon: InfoIcon, className: "bg-primary text-primary-foreground" },
  success: { icon: SuccessIcon, className: "bg-success text-success-foreground" },
  warning: { icon: WarningIcon, className: "bg-warning text-warning-foreground" },
  destructive: { icon: ErrorIcon, className: "bg-destructive text-destructive-foreground" },
} as const;

export type AlertProps = ComponentProps<"div"> & { tone?: keyof typeof tones | undefined };

export function Alert({ className, tone = "info", children, ...props }: AlertProps) {
  const { icon: ToneIcon, className: toneClass } = tones[tone];

  return (
    <div
      data-slot="alert"
      role={tone === "destructive" ? "alert" : "status"}
      className={cn("flex gap-3 rounded-lg border border-border bg-card p-4 text-card-foreground", className)}
      {...props}
    >
      <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full", toneClass)}>
        <ToneIcon />
      </span>
      <div className="grid min-w-0 flex-1 gap-1">{children}</div>
    </div>
  );
}

export function AlertTitle({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("pt-0.5 text-sm font-medium", className)} {...props} />;
}

export function AlertDescription({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("text-sm text-muted-foreground", className)} {...props} />;
}
