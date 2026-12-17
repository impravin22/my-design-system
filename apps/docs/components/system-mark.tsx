/**
 * A wide tile, a square and a circle on a 64 grid, so every edge lands on a whole pixel in a 16 or 32 pixel favicon.
 *
 * apps/docs/public/icon.svg repeats this path, and the guard script checks that the two match.
 */
export const SYSTEM_MARK_PATH =
  "M8 4H48A12 12 0 0 1 60 16V24A4 4 0 0 1 56 28H8A4 4 0 0 1 4 24V8A4 4 0 0 1 8 4ZM8 36H24A4 4 0 0 1 28 40V56A4 4 0 0 1 24 60H8A4 4 0 0 1 4 56V40A4 4 0 0 1 8 36ZM60 48A12 12 0 1 1 36 48A12 12 0 1 1 60 48Z";

/** The mark of My Design System. Decorative: the name always stands beside it. */
export function SystemMark({ className }: { className?: string | undefined }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" className={className}>
      <path d={SYSTEM_MARK_PATH} />
    </svg>
  );
}
