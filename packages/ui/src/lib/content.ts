import { Children, Fragment, isValidElement, type ReactElement, type ReactNode } from "react";

/** A key for a child placed in a list: its own when it has one, otherwise its place. */
export function childKey(child: ReactNode, index: number): string | number {
  return isValidElement(child) && child.key !== null ? child.key : index;
}

export type FieldPart = "label" | "description" | "error";

export function hasRenderableContent(node: ReactNode): boolean {
  if (node === null || node === undefined || node === false || node === true) return false;
  if (typeof node === "string") return node.trim().length > 0;
  if (typeof node === "number") return true;
  if (Array.isArray(node)) return node.some((child) => hasRenderableContent(child));
  // Elements, and what a server component hands over in their place, are shown.
  return true;
}

function partOf(element: ReactElement): FieldPart | undefined {
  const type = element.type as { fieldPart?: FieldPart } | string;
  return typeof type === "function" || typeof type === "object" ? type.fieldPart : undefined;
}

export function inspectFieldChildren(children: ReactNode): { description: boolean; error: boolean } {
  const found = { description: false, error: false };

  const visit = (nodes: ReactNode) => {
    Children.forEach(nodes, (child) => {
      if (!isValidElement(child)) return;
      if (child.type === Fragment) {
        const fragmentProps = child.props as { children?: ReactNode };
        visit(fragmentProps.children);
        return;
      }
      const props = child.props as { children?: ReactNode; match?: boolean };
      const part = partOf(child);
      if (part === "description" && hasRenderableContent(props.children)) found.description = true;
      if (part === "error" && props.match !== false && hasRenderableContent(props.children)) {
        found.error = true;
      }
    });
  };

  visit(children);
  return found;
}

export function joinDescribedBy(...values: Array<string | undefined>): string | undefined {
  const ids = values
    .flatMap((value) => (value ? value.split(/\s+/) : []))
    .filter((id) => id.length > 0);
  return ids.length > 0 ? ids.join(" ") : undefined;
}
