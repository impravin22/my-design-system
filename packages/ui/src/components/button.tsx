"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, CSSProperties } from "react";
import { cn } from "../lib/cn";
import { Spinner } from "../lib/icons";
import { buttonApi } from "./button.api";

export { buttonApi };

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 border-solid whitespace-nowrap rounded-[var(--ds-button-radius,0.625rem)] font-medium select-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 aria-busy:cursor-progress [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "border-transparent bg-button-primary text-button-primary-foreground hover:bg-button-primary-hover",
        secondary:
          "border-button-secondary-border bg-button-secondary text-button-secondary-foreground hover:bg-button-secondary-hover",
        outline: "border-border bg-background text-foreground hover:bg-muted",
        ghost: "border-transparent bg-transparent text-foreground hover:bg-muted",
        destructive:
          "border-transparent bg-button-destructive text-button-destructive-foreground hover:bg-button-destructive-hover",
        link: "h-auto border-transparent bg-transparent px-0 text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-11 px-5 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

const borderWidth = "var(--ds-button-border-width, 1px)";

type BaseProps = ComponentProps<typeof BaseButton>;

export type ButtonProps = Omit<BaseProps, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string | undefined;
    loading?: boolean | undefined;
  };

export function Button({
  className,
  variant,
  size,
  loading = false,
  disabled,
  type,
  nativeButton = true,
  focusableWhenDisabled,
  onClick,
  onKeyDown,
  children,
  style,
  ref,
  ...props
}: ButtonProps) {
  const blocked = Boolean(disabled || loading);
  const borderStyle: CSSProperties = { borderWidth };

  return (
    <BaseButton
      {...props}
      ref={ref}
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      style={{ ...borderStyle, ...style }}
      nativeButton={nativeButton}
      disabled={blocked}
      aria-busy={loading ? true : props["aria-busy"]}
      aria-disabled={blocked ? true : props["aria-disabled"]}
      data-loading={loading ? "" : undefined}
      focusableWhenDisabled={focusableWhenDisabled}
      {...(nativeButton ? { type: type ?? "button" } : {})}
      onClick={(event) => {
        if (blocked) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        onClick?.(event);
      }}
      onKeyDown={(event) => {
        if (blocked && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        onKeyDown?.(event);
      }}
    >
      {loading ? <Spinner className="size-4 motion-safe:animate-spin" /> : null}
      {children}
    </BaseButton>
  );
}

export type ButtonLinkProps = useRender.ComponentProps<"a"> & VariantProps<typeof buttonVariants>;

/**
 * A link that looks like a button, for going somewhere.
 * Button with a render prop would announce the link as a button, and this does not.
 */
export function ButtonLink({ render, className, variant, size, style, ...props }: ButtonLinkProps) {
  return useRender({
    defaultTagName: "a",
    render,
    props: {
      "data-slot": "button-link",
      ...props,
      className: cn(buttonVariants({ variant, size }), className),
      style: { borderWidth, ...style },
    },
  });
}
