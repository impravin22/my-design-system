export type PageToken = number | "gap";

/**
 * The pages a pagination bar shows: the first, the last and a window round the current one.
 * A gap that would hide one page shows that page. It has no "use client", so a server component can call it.
 */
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
