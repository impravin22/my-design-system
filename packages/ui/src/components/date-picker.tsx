"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ComponentProps, type KeyboardEvent } from "react";
import { cn } from "../lib/cn";
import { joinDescribedBy } from "../lib/content";
import {
  addDays,
  addMonths,
  clampIso,
  dayLimits,
  monthGrid,
  parseIso,
  startOfMonth,
  toDate,
  todayIso,
  validIso,
  weekdayOf,
} from "../lib/dates";
import { useFieldControl, useFieldOptional } from "../lib/field-context";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "../lib/icons";
import { DEFAULT_LOCALE } from "../lib/locale";
import { popupClass } from "../lib/overlay";
import { datePickerApi } from "./date-picker.api";

export { datePickerApi };

const DAYS_IN_WEEK = 7;
const MONTHS_IN_YEAR = 12;
/** 7 January 2024 was a Sunday, which makes it day 0 for naming the days of the week. */
const A_SUNDAY = "2024-01-07";

const MONTH_AND_YEAR: Intl.DateTimeFormatOptions = { month: "long", year: "numeric" };
const DAY_IN_FULL: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
const DAY_IN_WORDS: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" };
const WEEKDAY_SHORT: Intl.DateTimeFormatOptions = { weekday: "short" };
const WEEKDAY_LONG: Intl.DateTimeFormatOptions = { weekday: "long" };

type WeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** undefined lets the component keep its own day. null or "" is the parent saying there is none. */
type DayValue = string | null | undefined;

const subscribeToNothing = () => () => undefined;
const noDayOnTheServer = () => null;

/** Null on the server, so a page built yesterday does not disagree with the browser about today. */
function useToday(): string | null {
  return useSyncExternalStore(subscribeToNothing, todayIso, noDayOnTheServer);
}

const formatters = new Map<string, Intl.DateTimeFormat>();

/** One formatter for each language and shape. A language the runtime does not know falls back instead of throwing. */
function formatterFor(locale: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `${locale}|${JSON.stringify(options)}`;
  const known = formatters.get(key);
  if (known) return known;
  let made: Intl.DateTimeFormat;
  try {
    made = new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" });
  } catch {
    made = new Intl.DateTimeFormat(DEFAULT_LOCALE, { ...options, timeZone: "UTC" });
  }
  formatters.set(key, made);
  return made;
}

function format(iso: string, locale: string, options: Intl.DateTimeFormatOptions): string {
  const day = parseIso(iso);
  return day ? formatterFor(locale, options).format(toDate(day)) : "";
}

/** The chosen day, kept here until a parent passes one. A value that goes back to undefined clears it. */
function useDay(value: DayValue, defaultValue: string | undefined) {
  const [inner, setInner] = useState(() => validIso(defaultValue));
  const [previous, setPrevious] = useState(value);
  if (previous !== value) {
    setPrevious(value);
    if (value === undefined) setInner(undefined);
  }
  const controlled = value !== undefined;

  return {
    selected: controlled ? validIso(value ?? undefined) : inner,
    remember: (iso: string) => {
      if (!controlled) setInner(iso);
    },
  };
}

const controlClass =
  "inline-flex size-10 items-center justify-center rounded-md text-sm text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-disabled:cursor-default aria-disabled:opacity-50 aria-disabled:hover:bg-transparent";

export type CalendarProps = Omit<ComponentProps<"div">, "defaultValue" | "onChange" | "children"> & {
  value?: DayValue;
  defaultValue?: string | undefined;
  onValueChange?: ((value: string) => void) | undefined;
  min?: string | undefined;
  max?: string | undefined;
  locale?: string | undefined;
  weekStartsOn?: WeekStart | undefined;
  previousLabel?: string | undefined;
  nextLabel?: string | undefined;
};

export function Calendar({
  className,
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  locale = DEFAULT_LOCALE,
  weekStartsOn = 1,
  previousLabel = "Previous month",
  nextLabel = "Next month",
  ...props
}: CalendarProps) {
  const today = useToday();
  const labelId = useId();
  const grid = useRef<HTMLTableElement>(null);
  const focusAfterMove = useRef(false);
  const { selected, remember } = useDay(value, defaultValue);
  const [moved, setMoved] = useState<string | undefined>(undefined);
  const [seen, setSeen] = useState(selected);

  // A day chosen from outside brings the calendar back to it.
  if (seen !== selected) {
    setSeen(selected);
    setMoved(undefined);
  }

  const start = moved ?? selected ?? today ?? undefined;
  const cursor = start === undefined ? undefined : clampIso(start, min, max);

  useEffect(() => {
    if (!focusAfterMove.current || cursor === undefined) return;
    focusAfterMove.current = false;
    grid.current?.querySelector<HTMLButtonElement>(`[data-day="${cursor}"]`)?.focus();
  }, [cursor]);

  const shown = cursor === undefined ? undefined : parseIso(cursor);
  // Only on the server, with no day to show and no way to know what today is.
  if (cursor === undefined || shown === undefined) {
    return <div {...props} data-slot="calendar" aria-hidden="true" className={cn("h-71 w-70", className)} />;
  }

  const { first, last } = dayLimits(min, max);
  const outside = (iso: string) => (first !== undefined && iso < first) || (last !== undefined && iso > last);
  const canGoBack = first === undefined || addDays(startOfMonth(cursor), -1) >= first;
  const canGoOn = last === undefined || startOfMonth(addMonths(cursor, 1)) <= last;

  const choose = (iso: string) => {
    if (outside(iso)) return;
    remember(iso);
    setMoved(iso);
    onValueChange?.(iso);
  };

  const turnPage = (months: number) => setMoved(clampIso(addMonths(cursor, months), min, max));

  const onKeyDown = (event: KeyboardEvent<HTMLTableElement>) => {
    // Alt, Control and Command with these keys belong to the browser.
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const fromWeekStart = (weekdayOf(cursor) - weekStartsOn + DAYS_IN_WEEK) % DAYS_IN_WEEK;
    const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
    const months = event.shiftKey ? MONTHS_IN_YEAR : 1;
    const moves: Record<string, () => string> = {
      ArrowLeft: () => addDays(cursor, -forward),
      ArrowRight: () => addDays(cursor, forward),
      ArrowUp: () => addDays(cursor, -DAYS_IN_WEEK),
      ArrowDown: () => addDays(cursor, DAYS_IN_WEEK),
      Home: () => addDays(cursor, -fromWeekStart),
      End: () => addDays(cursor, DAYS_IN_WEEK - 1 - fromWeekStart),
      PageUp: () => addMonths(cursor, -months),
      PageDown: () => addMonths(cursor, months),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    const next = clampIso(move(), min, max);
    // A key that goes nowhere must not leave a promise to move focus later.
    if (next === cursor) return;
    focusAfterMove.current = true;
    setMoved(next);
  };

  const weekdays = Array.from({ length: DAYS_IN_WEEK }, (_, index) => {
    const iso = addDays(A_SUNDAY, weekStartsOn + index);
    return { short: format(iso, locale, WEEKDAY_SHORT), long: format(iso, locale, WEEKDAY_LONG) };
  });

  return (
    <div data-slot="calendar" className={cn("inline-grid gap-1", className)} {...props}>
      <div className="flex items-center justify-between">
        {/* At a limit these stay focusable and say so, because a disabled button would drop keyboard focus. */}
        <button
          type="button"
          aria-label={previousLabel}
          aria-disabled={canGoBack ? undefined : true}
          onClick={() => {
            if (canGoBack) turnPage(-1);
          }}
          className={controlClass}
        >
          <ChevronLeftIcon className="rtl:-scale-x-100" />
        </button>
        <div id={labelId} aria-live="polite" className="text-sm font-medium text-foreground">
          {format(cursor, locale, MONTH_AND_YEAR)}
        </div>
        <button
          type="button"
          aria-label={nextLabel}
          aria-disabled={canGoOn ? undefined : true}
          onClick={() => {
            if (canGoOn) turnPage(1);
          }}
          className={controlClass}
        >
          <ChevronRightIcon className="rtl:-scale-x-100" />
        </button>
      </div>
      <table ref={grid} role="grid" aria-labelledby={labelId} onKeyDown={onKeyDown} className="border-collapse">
        <thead>
          <tr>
            {weekdays.map((weekday) => (
              <th key={weekday.long} scope="col" className="size-10 p-0 text-xs font-normal text-muted-foreground">
                <span aria-hidden="true">{weekday.short}</span>
                <span className="sr-only">{weekday.long}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {monthGrid(shown.year, shown.month, weekStartsOn).map((week) => (
            <tr key={week.find((iso) => iso !== null)}>
              {week.map((iso, column) =>
                iso === null ? (
                  // eslint-disable-next-line react/no-array-index-key -- a blank cell has nothing else to tell it apart
                  <td key={`blank-${column}`} role="gridcell" className="p-0" />
                ) : (
                  <td key={iso} role="gridcell" aria-selected={iso === selected} className="p-0">
                    <button
                      type="button"
                      data-day={iso}
                      tabIndex={iso === cursor ? 0 : -1}
                      aria-label={format(iso, locale, DAY_IN_FULL)}
                      aria-current={iso === today ? "date" : undefined}
                      aria-pressed={iso === selected ? true : undefined}
                      disabled={outside(iso)}
                      onClick={() => choose(iso)}
                      className={cn(
                        controlClass,
                        "border border-solid border-transparent aria-[current=date]:border-input",
                        iso === selected &&
                          "bg-primary text-primary-foreground hover:bg-primary-hover forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]",
                      )}
                    >
                      {Number(iso.slice(-2))}
                    </button>
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type TriggerProps = ComponentProps<typeof PopoverPrimitive.Trigger>;

export type DatePickerProps = Omit<TriggerProps, "className" | "children" | "value" | "defaultValue"> & {
  className?: string | undefined;
  value?: DayValue;
  defaultValue?: string | undefined;
  onValueChange?: ((value: string) => void) | undefined;
  min?: string | undefined;
  max?: string | undefined;
  locale?: string | undefined;
  weekStartsOn?: WeekStart | undefined;
  placeholder?: string | undefined;
  name?: string | undefined;
  previousLabel?: string | undefined;
  nextLabel?: string | undefined;
};

export function DatePicker({
  className,
  style,
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  locale = DEFAULT_LOCALE,
  weekStartsOn,
  placeholder = "Pick a date",
  name,
  previousLabel,
  nextLabel,
  id,
  ...props
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const { selected, remember } = useDay(value, defaultValue);
  const popup = useRef<HTMLDivElement>(null);
  const valueId = useId();
  const inField = useFieldOptional() !== null;
  // A label from outside replaces the button's own words as its name, so the day is read as its description instead.
  const namedFromOutside =
    inField || id !== undefined || props["aria-label"] !== undefined || props["aria-labelledby"] !== undefined;
  const field = useFieldControl({
    id,
    "aria-describedby": props["aria-describedby"],
    "aria-invalid": props["aria-invalid"],
  });

  const choose = (iso: string) => {
    remember(iso);
    onValueChange?.(iso);
    setOpen(false);
  };

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger
        data-slot="date-picker"
        className={cn(
          "flex h-10 w-full items-center justify-between gap-2 rounded-md border-solid border-input-border bg-input-background px-3 text-sm text-input-foreground shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-destructive",
          className,
        )}
        style={typeof style === "function" ? style : { borderWidth: "var(--ds-input-border-width, 1px)", ...style }}
        {...props}
        id={field.id}
        aria-describedby={joinDescribedBy(namedFromOutside ? valueId : undefined, field["aria-describedby"])}
        aria-invalid={field["aria-invalid"]}
      >
        <span id={valueId} className={selected === undefined ? "text-input-placeholder" : undefined}>
          {selected === undefined ? placeholder : format(selected, locale, DAY_IN_WORDS)}
        </span>
        <CalendarIcon className="shrink-0 text-muted-foreground" />
      </PopoverPrimitive.Trigger>
      {name === undefined ? null : <input type="hidden" name={name} value={selected ?? ""} disabled={props.disabled === true} />}
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner className="z-50 outline-none" sideOffset={6} align="start">
          <PopoverPrimitive.Popup
            ref={popup}
            data-slot="date-picker-popup"
            aria-label={placeholder}
            initialFocus={() => popup.current?.querySelector<HTMLElement>('[data-day][tabindex="0"]') ?? true}
            className={cn(popupClass, "p-3")}
            style={{ zIndex: "var(--ds-z-dropdown, 50)" }}
          >
            <Calendar
              value={selected ?? null}
              onValueChange={choose}
              min={min}
              max={max}
              locale={locale}
              weekStartsOn={weekStartsOn}
              previousLabel={previousLabel}
              nextLabel={nextLabel}
            />
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
