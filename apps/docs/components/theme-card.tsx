"use client";

import { applyTheme, isThemeId } from "./theme";

export function ThemeApply({ id, label }: { id: string; label: string }) {
  return (
    <button
      type="button"
      className="mt-5 inline-flex h-10 items-center rounded-[var(--ds-button-radius,0.625rem)] bg-primary px-4 text-sm font-medium text-primary-foreground"
      onClick={() => {
        if (isThemeId(id)) applyTheme(id);
      }}
    >
      Use {label}
    </button>
  );
}
