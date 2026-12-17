"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import { hasRenderableContent, inspectFieldChildren, type FieldPart } from "../lib/content";
import { cn } from "../lib/cn";
import { FieldContext, useFieldOptional } from "../lib/field-context";
import { fieldApi } from "./field.api";

export { fieldApi };

type DivProps = ComponentProps<"div">;

export type FieldProps = Omit<DivProps, "children"> & {
  children: ReactNode;
  invalid?: boolean | undefined;
};

function assignPart<T extends object>(component: T, part: FieldPart): T & { fieldPart: FieldPart } {
  return Object.assign(component, { fieldPart: part });
}

export function Field({ children, invalid = false, className, ...props }: FieldProps) {
  const uid = useId();
  const parts = inspectFieldChildren(children);
  const descriptionId = `${uid}-description`;
  const errorId = `${uid}-error`;
  const describedBy = [parts.description ? descriptionId : undefined, parts.error ? errorId : undefined]
    .filter((id): id is string => Boolean(id))
    .join(" ");

  return (
    <FieldContext.Provider
      value={{
        controlId: `${uid}-control`,
        descriptionId,
        errorId,
        describedBy: describedBy.length > 0 ? describedBy : undefined,
        invalid: invalid || parts.error,
      }}
    >
      <div
        data-slot="field"
        className={cn("grid gap-1.5", className)}
        data-invalid={invalid || parts.error ? "" : undefined}
        {...props}
      >
        {children}
      </div>
    </FieldContext.Provider>
  );
}

export type LabelProps = ComponentProps<"label">;

function FieldLabel({ className, htmlFor, ...props }: LabelProps) {
  const field = useFieldOptional();
  return (
    <label
      data-slot="label"
      htmlFor={htmlFor ?? field?.controlId}
      className={cn("text-sm font-medium text-foreground", className)}
      {...props}
    />
  );
}

export type DescriptionProps = ComponentProps<"p">;

function FieldDescription({ className, children, id, ...props }: DescriptionProps) {
  const field = useFieldOptional();
  if (!hasRenderableContent(children)) return null;
  return (
    <p
      data-slot="description"
      id={id ?? field?.descriptionId}
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    >
      {children}
    </p>
  );
}

export type ErrorProps = Omit<ComponentProps<"p">, "children"> & {
  children?: ReactNode;
  /** When false, the error is not rendered and is omitted from aria-describedby. */
  match?: boolean | undefined;
};

function FieldError({ className, children, id, match = true, ...props }: ErrorProps) {
  const field = useFieldOptional();
  if (match === false || !hasRenderableContent(children)) return null;
  return (
    <p data-slot="error" id={id ?? field?.errorId} role="alert" className={cn("text-sm text-destructive", className)} {...props}>
      {children}
    </p>
  );
}

export const Label = assignPart(FieldLabel, "label");
export const Description = assignPart(FieldDescription, "description");
export const Error = assignPart(FieldError, "error");
