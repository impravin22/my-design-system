/** A day is a plain "YYYY-MM-DD" string. It sorts in date order and carries no time and no time zone. */
export interface Day {
  year: number;
  month: number;
  day: number;
}

const ISO_DAY = /^(\d{4})-(\d{2})-(\d{2})$/;
const DAYS_IN_WEEK = 7;
const MONTHS_IN_YEAR = 12;
const LAST_YEAR = 9999;

/** The years a "YYYY-MM-DD" string can hold. NaN fails both tests. */
const writable = (year: number) => year >= 0 && year <= LAST_YEAR;

const pad = (value: number, width: number) => String(value).padStart(width, "0");

/** Built with setUTCFullYear, because Date.UTC reads a year below 100 as 19xx. */
export function toDate({ year, month, day }: Day): Date {
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  return date;
}

const fromDate = (date: Date): Day => ({
  year: date.getUTCFullYear(),
  month: date.getUTCMonth() + 1,
  day: date.getUTCDate(),
});

export function toIso({ year, month, day }: Day): string {
  return `${pad(year, 4)}-${pad(month, 2)}-${pad(day, 2)}`;
}

export function daysInMonth(year: number, month: number): number {
  return toDate({ year, month: month + 1, day: 0 }).getUTCDate();
}

export function parseIso(value: string | undefined): Day | undefined {
  const match = value === undefined ? null : ISO_DAY.exec(value);
  if (!match) return undefined;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > MONTHS_IN_YEAR || day < 1 || day > daysInMonth(year, month)) return undefined;
  return { year, month, day };
}

/** The value itself when it is a real day, so anything else is treated as no day at all. */
export function validIso(value: string | undefined): string | undefined {
  return parseIso(value) ? value : undefined;
}

export function addDays(iso: string, amount: number): string {
  const day = parseIso(iso);
  if (!day || !Number.isInteger(amount)) return iso;
  const date = toDate(day);
  date.setUTCDate(date.getUTCDate() + amount);
  const moved = fromDate(date);
  // Past the years this file can write, the day stays where it was.
  return writable(moved.year) ? toIso(moved) : iso;
}

/** Keeps the day of the month, or takes the last day when the month is shorter. */
export function addMonths(iso: string, amount: number): string {
  const day = parseIso(iso);
  if (!day || !Number.isInteger(amount)) return iso;
  const index = day.year * MONTHS_IN_YEAR + (day.month - 1) + amount;
  const year = Math.floor(index / MONTHS_IN_YEAR);
  if (!writable(year)) return iso;
  const month = (((index % MONTHS_IN_YEAR) + MONTHS_IN_YEAR) % MONTHS_IN_YEAR) + 1;
  return toIso({ year, month, day: Math.min(day.day, daysInMonth(year, month)) });
}

export function startOfMonth(iso: string): string {
  return `${iso.slice(0, 8)}01`;
}

/** 0 is Sunday. */
export function weekdayOf(iso: string): number {
  const day = parseIso(iso);
  return day ? toDate(day).getUTCDay() : 0;
}

/** The limits as real days. A last day before the first one is ignored, so there is always a day to choose. */
export function dayLimits(min: string | undefined, max: string | undefined): { first: string | undefined; last: string | undefined } {
  const first = validIso(min);
  const last = validIso(max);
  return { first, last: first !== undefined && last !== undefined && last < first ? undefined : last };
}

export function clampIso(iso: string, min: string | undefined, max: string | undefined): string {
  const { first, last } = dayLimits(min, max);
  if (first !== undefined && iso < first) return first;
  if (last !== undefined && iso > last) return last;
  return iso;
}

/** Weeks of seven cells. A cell outside the month is null. */
export function monthGrid(year: number, month: number, weekStartsOn: number): (string | null)[][] {
  const lead = (toDate({ year, month, day: 1 }).getUTCDay() - weekStartsOn + DAYS_IN_WEEK) % DAYS_IN_WEEK;
  const cells: (string | null)[] = Array.from({ length: lead }, () => null);
  for (let day = 1; day <= daysInMonth(year, month); day += 1) cells.push(toIso({ year, month, day }));
  while (cells.length % DAYS_IN_WEEK !== 0) cells.push(null);
  const weeks: (string | null)[][] = [];
  for (let start = 0; start < cells.length; start += DAYS_IN_WEEK) weeks.push(cells.slice(start, start + DAYS_IN_WEEK));
  return weeks;
}

/** Today where the visitor is, which is why it must only be read in the browser. */
export function todayIso(): string {
  const now = new Date();
  return toIso({ year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() });
}
