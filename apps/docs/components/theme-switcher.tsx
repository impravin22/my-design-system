"use client";

import { themes, type ThemeId } from "@impravin22/tokens";
import { applyTheme, useActiveTheme } from "./theme";

export function ThemeSwitcher() {
  const current = useActiveTheme();

  return (
    <div className="flex max-w-full items-center gap-1 overflow-x-auto" aria-label="Color theme">
      {themes.map((theme) => {
        const selected = current === theme.id;
        return (
          <button
            key={theme.id}
            type="button"
            aria-pressed={selected}
            onClick={() => applyTheme(theme.id as ThemeId)}
            className="shrink-0 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground hover:bg-muted aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {theme.label}
          </button>
        );
      })}
    </div>
  );
}
