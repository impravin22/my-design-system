"use client";

import { useId } from "react";
import { cn } from "../lib/cn";
import { languageSwitcherApi } from "./language-switcher.api";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";

export { languageSwitcherApi };

export interface Language {
  /** A language tag such as "en" or "bn". It is also set as the lang of the name. */
  code: string;
  /** The language in its own words. */
  name: string;
}

export type LanguageSwitcherProps = {
  languages: readonly Language[];
  value?: string | undefined;
  defaultValue?: string | undefined;
  onValueChange?: ((code: string) => void) | undefined;
  label?: string | undefined;
  name?: string | undefined;
  disabled?: boolean | undefined;
  className?: string | undefined;
};

/** Each language is written in itself, so a reader who is lost can still find their own. */
export function LanguageSwitcher({
  languages,
  value,
  defaultValue,
  onValueChange,
  label = "Language",
  name,
  disabled,
  className,
}: LanguageSwitcherProps) {
  const triggerId = useId();

  return (
    <div data-slot="language-switcher" className={cn("grid gap-2", className)}>
      <label htmlFor={triggerId} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <Select
        value={value}
        defaultValue={defaultValue}
        name={name}
        disabled={disabled}
        onValueChange={(next) => {
          if (typeof next === "string") onValueChange?.(next);
        }}
      >
        <SelectTrigger id={triggerId}>
          <SelectValue>
            {(code: unknown) => {
              const chosen = languages.find((language) => language.code === code);
              // The name is read in its own language here as well as in the list.
              return chosen ? <span lang={chosen.code}>{chosen.name}</span> : null;
            }}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {languages.map((language) => (
            <SelectItem key={language.code} value={language.code} lang={language.code}>
              {language.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
