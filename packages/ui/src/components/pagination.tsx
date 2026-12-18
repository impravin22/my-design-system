"use client";

import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/cn";
import { ChevronLeftIcon, ChevronRightIcon, MoreIcon } from "../lib/icons";
import { paginationApi } from "./pagination.api";

export { paginationApi };

export type PageToken = number | "gap";

/** The first page, the last page and a window round the current one. A gap that would hide one page shows that page. */
export function pageRange(page: number, count: number, siblings = 1): PageToken[] {
  if (!Number.isFinite(page) || !Number.isFinite(count) || !Number.isFinite(siblings)) return [];
  const total = Math.max(0, Math.floor(count));
  if (total === 0) return [];
  const current = Math.min(Math.max(1, Math.floor(page)), total);
  const reach = Math.max(0, Math.floor(siblings));
  const width = reach * 2 + 1;
  if (total <= width + 2) return Array.from({ length: total }, (_, index) => index + 1);

  const start = Math.min(Math.max(current - reach, 1), total - width + 1);
  const end = start + width - 1;
  const tokens: PageToken[] = [];
  if (start > 1) tokens.push(1);
  if (start === 3) tokens.push(2);
  else if (start > 3) tokens.push("gap");
  for (let shown = start; shown <= end; shown += 1) tokens.push(shown);
  if (end === total - 2) tokens.push(total - 1);
  else if (end < total - 2) tokens.push("gap");
  if (end < total) tokens.push(total);
  return tokens;
}

type Routing = {
  getHref?: ((page: number) => string) | undefined;
  onPageChange?: ((page: number) => void) | undefined;
  render?: useRender.RenderProp | undefined;
};

export type PaginationProps = Omit<ComponentProps<"nav">, "children"> &
  Routing & {
    page: number;
    count: number;
    siblings?: number | undefined;
    previousLabel?: string | undefined;
    nextLabel?: string | undefined;
    pageLabel?: ((page: number) => string) | undefined;
  };

type PageControlProps = Routing & {
  /** Null when there is nowhere to go, at either end. */
  target: number | null;
  label: string;
  current?: boolean;
  children: ReactNode;
};

/** A link when there is an address for the page, otherwise a button. */
function PageControl({ target, label, current = false, children, getHref, onPageChange, render }: PageControlProps) {
  const href = getHref !== undefined && target !== null ? getHref(target) : undefined;
  const onClick = onPageChange !== undefined && target !== null ? () => onPageChange(target) : undefined;
  const shared = {
    "aria-label": label,
    ...(current ? { "aria-current": "page" as const } : {}),
    ...(onClick === undefined ? {} : { onClick }),
    className: cn(
      "inline-flex size-10 items-center justify-center rounded-[var(--ds-button-radius,0.625rem)] text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
      current && "bg-primary text-primary-foreground hover:bg-primary-hover forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",
    ),
  };
  const link = useRender({ defaultTagName: "a", render, enabled: href !== undefined, props: { ...shared, href, children } });

  return (
    link ?? (
      <button type="button" disabled={target === null} {...shared}>
        {children}
      </button>
    )
  );
}

export function Pagination({
  className,
  page,
  count,
  siblings = 1,
  getHref,
  onPageChange,
  render,
  previousLabel = "Previous page",
  nextLabel = "Next page",
  pageLabel = (shown) => `Page ${shown}`,
  ...props
}: PaginationProps) {
  const tokens = pageRange(page, count, siblings);
  const total = tokens.at(-1);
  if (tokens.length < 2 || typeof total !== "number") return null;
  const current = Math.min(Math.max(1, Math.floor(page)), total);
  const routing = { getHref, onPageChange, render };

  return (
    <nav data-slot="pagination" aria-label="Pagination" className={className} {...props}>
      {/* eslint-disable-next-line jsx-a11y/no-redundant-roles -- Safari drops list semantics once the bullets are gone */}
      <ul role="list" className="flex flex-wrap items-center gap-1">
        <li>
          <PageControl {...routing} target={current > 1 ? current - 1 : null} label={previousLabel}>
            <ChevronLeftIcon className="rtl:-scale-x-100" />
          </PageControl>
        </li>
        {tokens.map((token, index) =>
          token === "gap" ? (
            // eslint-disable-next-line react/no-array-index-key -- the two gaps have nothing else to tell them apart
            <li key={`gap-${index}`} aria-hidden="true" className="flex size-10 items-center justify-center text-muted-foreground">
              <MoreIcon />
            </li>
          ) : (
            <li key={token}>
              <PageControl {...routing} target={token} label={pageLabel(token)} current={token === current}>
                {token}
              </PageControl>
            </li>
          ),
        )}
        <li>
          <PageControl {...routing} target={current < total ? current + 1 : null} label={nextLabel}>
            <ChevronRightIcon className="rtl:-scale-x-100" />
          </PageControl>
        </li>
      </ul>
    </nav>
  );
}
