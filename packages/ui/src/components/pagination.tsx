"use client";

import { useRender } from "@base-ui/react/use-render";
import { useEffect, useRef, type ComponentProps, type MouseEvent, type ReactNode } from "react";
import { cn } from "../lib/cn";
import { ChevronLeftIcon, ChevronRightIcon, MoreIcon } from "../lib/icons";
import { pageRange, type PageToken } from "../lib/page-range";
import { paginationApi } from "./pagination.api";

export { pageRange, paginationApi };
export type { PageToken };

const PAGE_SLOT = "{page}";

export type PaginationProps = Omit<ComponentProps<"nav">, "children"> & {
  page: number;
  count: number;
  getHref?: ((page: number) => string) | undefined;
  hrefTemplate?: string | undefined;
  onPageChange?: ((page: number) => void) | undefined;
  linkRender?: useRender.RenderProp | undefined;
  siblings?: number | undefined;
  previousLabel?: string | undefined;
  nextLabel?: string | undefined;
  pageLabel?: ((page: number) => string) | undefined;
};

type PageControlProps = {
  /** Null when there is nowhere to go, at either end. */
  target: number | null;
  label: string;
  current?: boolean;
  children: ReactNode;
  hrefFor: ((page: number) => string) | undefined;
  onPageChange: ((page: number) => void) | undefined;
  render: useRender.RenderProp | undefined;
};

/** A link when there is an address for the page, otherwise a button. */
function PageControl({ target, label, current = false, children, hrefFor, onPageChange, render }: PageControlProps) {
  const href = hrefFor !== undefined && target !== null ? hrefFor(target) : undefined;
  const shared = {
    "aria-label": label,
    ...(current ? { "aria-current": "page" as const } : {}),
    className: cn(
      "inline-flex size-10 items-center justify-center rounded-[var(--ds-button-radius,0.625rem)] text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-disabled:cursor-default aria-disabled:opacity-50 aria-disabled:hover:bg-transparent",
      current &&
        "bg-primary text-primary-foreground hover:bg-primary-hover forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",
    ),
  };
  const link = useRender({
    defaultTagName: "a",
    render,
    enabled: href !== undefined,
    props: {
      ...shared,
      href,
      children,
      // A click that opens the page somewhere else, such as in a new tab, does not change this one.
      ...(onPageChange !== undefined && target !== null
        ? {
            onClick: (event: MouseEvent<HTMLElement>) => {
              if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) onPageChange(target);
            },
          }
        : {}),
    },
  });
  if (link) return link;

  // With nowhere to go it stays focusable and says so, because a disabled button would drop keyboard focus.
  return (
    <button
      type="button"
      {...shared}
      aria-disabled={target === null ? true : undefined}
      onClick={() => {
        if (target !== null) onPageChange?.(target);
      }}
    >
      {children}
    </button>
  );
}

export function Pagination({
  className,
  page,
  count,
  siblings = 1,
  getHref,
  hrefTemplate,
  onPageChange,
  linkRender,
  previousLabel = "Previous page",
  nextLabel = "Next page",
  pageLabel = (shown) => `Page ${shown}`,
  onClickCapture,
  ref,
  ...props
}: PaginationProps) {
  const nav = useRef<HTMLElement | null>(null);
  const usedHere = useRef(false);
  const tokens = pageRange(page, count, siblings);
  const last = tokens.at(-1);
  const total = typeof last === "number" ? last : 0;
  const current = Math.min(Math.max(1, Math.floor(page)), total);

  // A control that was just used can be swapped for another element when the page changes.
  // Focus then goes to the current page instead of being lost.
  useEffect(() => {
    if (!usedHere.current) return;
    usedHere.current = false;
    const bar = nav.current;
    if (bar && !bar.contains(document.activeElement)) bar.querySelector<HTMLElement>('[aria-current="page"]')?.focus();
  }, [current]);

  if (tokens.length < 2) return null;

  const hrefFor =
    getHref ?? (hrefTemplate === undefined ? undefined : (shown: number) => hrefTemplate.replaceAll(PAGE_SLOT, String(shown)));
  const routing = { hrefFor, onPageChange, render: linkRender };

  return (
    <nav
      data-slot="pagination"
      aria-label="Pagination"
      className={className}
      {...props}
      ref={(node) => {
        nav.current = node;
        if (typeof ref === "function") return ref(node);
        if (ref) ref.current = node;
        return undefined;
      }}
      onClickCapture={(event) => {
        usedHere.current = true;
        onClickCapture?.(event);
      }}
    >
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
