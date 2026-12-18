"use client";

import { useId, type ComponentProps } from "react";
import { cn } from "../lib/cn";
import { Button } from "./button";
import { Input, type InputProps } from "./input";
import { searchBarApi } from "./search-bar.api";

export { searchBarApi };

export type SearchBarProps = Omit<ComponentProps<"form">, "onSubmit" | "children" | "defaultValue"> & {
  label: string;
  placeholder?: string | undefined;
  buttonLabel?: string | undefined;
  name?: string | undefined;
  value?: string | undefined;
  defaultValue?: string | undefined;
  onValueChange?: ((value: string) => void) | undefined;
  onSearch?: ((query: string) => void) | undefined;
  inputProps?: Omit<InputProps, "id" | "type" | "name" | "value" | "defaultValue" | "onChange" | "placeholder"> | undefined;
};

/** A search form. Without onSearch it is a plain form that goes to its action, so it works before any script loads. */
export function SearchBar({
  className,
  label,
  placeholder,
  buttonLabel = "Search",
  name = "q",
  value,
  defaultValue,
  onValueChange,
  onSearch,
  inputProps,
  ...props
}: SearchBarProps) {
  const inputId = useId();

  return (
    <form
      data-slot="search-bar"
      role="search"
      aria-label={label}
      className={cn("flex gap-2", className)}
      {...props}
      onSubmit={(event) => {
        if (!onSearch) return;
        event.preventDefault();
        const typed = new FormData(event.currentTarget).get(name);
        onSearch(typeof typed === "string" ? typed.trim() : "");
      }}
    >
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <Input
        {...inputProps}
        id={inputId}
        type="search"
        name={name}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        onChange={(event) => onValueChange?.(event.target.value)}
      />
      <Button type="submit">{buttonLabel}</Button>
    </form>
  );
}
