"use client";

import { createContext, useContext, type AriaAttributes } from "react";
import { joinDescribedBy } from "./content";

export interface FieldContextValue {
  controlId: string;
  descriptionId: string;
  errorId: string;
  describedBy: string | undefined;
  invalid: boolean;
}

export const FieldContext = createContext<FieldContextValue | null>(null);

export function useFieldOptional(): FieldContextValue | null {
  return useContext(FieldContext);
}

interface ControlAria {
  id?: string | undefined;
  "aria-describedby"?: string | undefined;
  "aria-invalid"?: AriaAttributes["aria-invalid"] | undefined;
}

export function useFieldControl(props: ControlAria): {
  id: string | undefined;
  "aria-describedby": string | undefined;
  "aria-invalid": AriaAttributes["aria-invalid"] | undefined;
} {
  const field = useFieldOptional();
  return {
    id: props.id ?? field?.controlId,
    "aria-describedby": joinDescribedBy(field?.describedBy, props["aria-describedby"]),
    "aria-invalid": props["aria-invalid"] ?? (field?.invalid ? true : undefined),
  };
}
