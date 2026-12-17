import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { tableApi } from "./table.api";

export { tableApi };

export type TableProps = ComponentProps<"table"> & {
  caption: ReactNode;
  showCaption?: boolean | undefined;
  tableClassName?: string | undefined;
};

/** className styles the frame and tableClassName the table inside it. The frame takes focus so a keyboard user can scroll a wide table with the arrow keys. */
export function Table({ className, caption, showCaption = false, tableClassName, children, ...props }: TableProps) {
  const captionId = useId();

  return (
    <div
      data-slot="table"
      role="region"
      aria-labelledby={captionId}
      tabIndex={0}
      className={cn("overflow-x-auto rounded-lg border border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", className)}
    >
      <table className={cn("w-full border-collapse text-left text-sm text-foreground", tableClassName)} {...props}>
        <caption id={captionId} className={showCaption ? "px-4 py-3 text-left text-sm text-muted-foreground" : "sr-only"}>
          {caption}
        </caption>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return <thead className={cn("bg-muted", className)} {...props} />;
}

export function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return <tbody className={cn("divide-y divide-border", className)} {...props} />;
}

export function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return <tr className={className} {...props} />;
}

type Align = { align?: "start" | "end" | undefined };

/** Use align="end" for numbers people compare, on the header and its cells. */
const alignClass = (align: Align["align"]): string | false => align === "end" && "text-right tabular-nums";

export function TableHead({ className, align, scope = "col", ...props }: Omit<ComponentProps<"th">, "align"> & Align) {
  return (
    <th scope={scope} className={cn("h-12 px-4 font-medium whitespace-nowrap", alignClass(align), className)} {...props} />
  );
}

export function TableCell({ className, align, ...props }: Omit<ComponentProps<"td">, "align"> & Align) {
  return <td className={cn("h-12 px-4 py-3", alignClass(align), className)} {...props} />;
}
