import { useId, type ComponentProps } from "react";
import { cn } from "../lib/cn";
import { CloseIcon } from "../lib/icons";
import { tagApi } from "./tag.api";

export { tagApi };

export type TagProps = ComponentProps<"span"> & {
  onRemove?: (() => void) | undefined;
  removeLabel?: string | undefined;
};

export function Tag({ className, children, onRemove, removeLabel = "Remove", ...props }: TagProps) {
  const textId = useId();
  const buttonId = useId();

  return (
    <span
      data-slot="tag"
      className={cn(
        "inline-flex h-7 max-w-full items-center gap-1 rounded-full border border-solid border-button-secondary-border bg-secondary text-xs font-medium text-secondary-foreground",
        onRemove ? "ps-3 pe-1" : "px-3",
        className,
      )}
      {...props}
    >
      <span id={textId} className="truncate">
        {children}
      </span>
      {onRemove ? (
        <button
          type="button"
          id={buttonId}
          aria-label={removeLabel}
          // Its own word, then the tag text: "Remove Less ice".
          aria-labelledby={`${buttonId} ${textId}`}
          onClick={() => onRemove()}
          className="flex size-5 shrink-0 items-center justify-center rounded-full hover:bg-secondary-hover focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
        >
          <CloseIcon className="size-3" />
        </button>
      ) : null}
    </span>
  );
}
