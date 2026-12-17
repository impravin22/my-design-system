"use client";

import { themes, type ThemeId } from "@impravin22/tokens";
import { useEffect, useState } from "react";

export const THEME_STORAGE_KEY = "mds-theme";
const THEME_EVENT = "mds-theme";

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return themes.some((theme) => theme.id === value);
}

export function applyTheme(id: ThemeId) {
  document.documentElement.dataset.theme = id;
  localStorage.setItem(THEME_STORAGE_KEY, id);
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function useActiveTheme(): ThemeId {
  const [current, setCurrent] = useState<ThemeId>("light");

  useEffect(() => {
    const read = () => {
      const value = document.documentElement.dataset.theme;
      if (isThemeId(value)) setCurrent(value);
    };
    read();
    window.addEventListener(THEME_EVENT, read);
    return () => window.removeEventListener(THEME_EVENT, read);
  }, []);

  return current;
}
