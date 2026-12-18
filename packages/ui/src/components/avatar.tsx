"use client";

import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import type { ComponentProps } from "react";
import { cn } from "../lib/cn";
import { avatarApi } from "./avatar.api";

export { avatarApi };

const sizes = {
  sm: "size-6 text-xs",
  md: "size-8 text-xs",
  lg: "size-10 text-sm",
  xl: "size-14 text-base font-semibold",
} as const;

type RootProps = ComponentProps<typeof AvatarPrimitive.Root>;

export type AvatarProps = Omit<RootProps, "className" | "children"> & {
  className?: string | undefined;
  name: string;
  src?: string | undefined;
  size?: keyof typeof sizes | undefined;
  decorative?: boolean | undefined;
};

const firstLetter = (word: string | undefined) => Array.from(word ?? "")[0] ?? "";

/** toUpperCase, not the locale version, so the server and the browser agree. */
function initialsOf(name: string, count: 1 | 2): string {
  const words = name.trim().split(/\s+/);
  const last = count === 2 && words.length > 1 ? firstLetter(words.at(-1)) : "";
  return `${firstLetter(words[0])}${last}`.toUpperCase();
}

export function Avatar({ className, name, src, size = "md", decorative = false, ...props }: AvatarProps) {
  // With no name there is nothing to announce, and an image without a name is a fault.
  const hidden = decorative || name.trim() === "";
  const naming = hidden ? { "aria-hidden": true } : { role: "img", "aria-label": name };

  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      {...naming}
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-solid border-button-secondary-border bg-secondary font-medium text-secondary-foreground select-none",
        sizes[size],
        className,
      )}
      {...props}
    >
      {src ? <AvatarPrimitive.Image src={src} alt="" className="size-full object-cover" /> : null}
      <AvatarPrimitive.Fallback>{initialsOf(name, size === "sm" ? 1 : 2)}</AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  );
}
