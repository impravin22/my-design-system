import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { hasRenderableContent } from "../lib/content";
import { imageFrameApi } from "./image-frame.api";

export { imageFrameApi };

const ratios = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  landscape: "aspect-[3/2]",
  wide: "aspect-video",
} as const;

export type ImageFrameProps = Omit<ComponentProps<"img">, "src" | "alt" | "children"> & {
  src: string;
  alt: string;
  ratio?: keyof typeof ratios | undefined;
  caption?: ReactNode;
  imageClassName?: string | undefined;
};

/**
 * A picture held to a shape, so the page does not jump while it loads.
 * With a caption it is a figure. The muted fill shows until the picture arrives.
 * className styles the frame, as it does on every other component, and imageClassName the picture.
 */
export function ImageFrame({ className, imageClassName, src, alt, ratio = "landscape", caption, ...props }: ImageFrameProps) {
  const picture = (
    <img
      {...props}
      data-slot="image-frame-image"
      src={src}
      alt={alt}
      className={cn("w-full rounded-lg bg-muted object-cover", ratios[ratio], imageClassName)}
    />
  );

  if (!hasRenderableContent(caption)) {
    return (
      <div data-slot="image-frame" className={cn("min-w-0", className)}>
        {picture}
      </div>
    );
  }

  return (
    <figure data-slot="image-frame" className={cn("min-w-0", className)}>
      {picture}
      <figcaption className="mt-3 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}
