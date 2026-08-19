"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { inputClass } from "./Field";
import type { SelectOption } from "./NativeSelect";
import { cn } from "@/lib/utils/cn";

interface SearchableSelectProps {
  id: string;
  options: SelectOption[];
  value: string | null;
  onChange: (value: string | null) => void;
  onBlur?: () => void;
  placeholder: string;
  emptyLabel: string;
  disabled?: boolean;
  loading?: boolean;
  describedBy?: string;
  invalid?: boolean;
}

/**
 * Type-ahead combobox (WAI-ARIA 1.2 pattern).
 *
 * Used only where a native <select> genuinely falls short: country and city
 * lists that grow past the point of scrolling. Anything shorter stays native —
 * see NativeSelect for why.
 *
 * Matching is accent- and case-insensitive, so an Arabic user typing with
 * harakat and one typing without reach the same row — the client-side
 * equivalent of the `unaccent` extension the backend searches through.
 */
export function SearchableSelect({
  id,
  options,
  value,
  onChange,
  onBlur,
  placeholder,
  emptyLabel,
  disabled,
  loading,
  describedBy,
  invalid,
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const selected = useMemo(
    () => options.find((option) => option.value === value) ?? null,
    [options, value],
  );

  const filtered = useMemo(() => {
    const needle = normalize(query);
    if (!needle) return options;
    return options.filter((option) => normalize(option.label).includes(needle));
  }, [options, query]);

  // State transitions are driven from the events that cause them rather than
  // from effects watching `open`. Clearing the query in an effect would run a
  // second render pass on every close, and the highlight reset would run one on
  // every keystroke.
  function close() {
    setOpen(false);
    // Restore the selected label: an abandoned search string left in the box
    // would read as a chosen value that was never actually chosen.
    setQuery("");
    setActiveIndex(0);
  }

  function search(next: string) {
    setQuery(next);
    // The old highlight points into the previous result set.
    setActiveIndex(0);
    if (!open) setOpen(true);
  }

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const listboxId = `${id}-listbox`;
  const activeId =
    open && filtered[activeIndex] ? `${id}-option-${activeIndex}` : undefined;

  function commit(option: SelectOption) {
    onChange(option.value);
    close();
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!open) {
          setOpen(true);
          return;
        }
        setActiveIndex((index) => Math.min(index + 1, filtered.length - 1));
        return;
      case "ArrowUp":
        event.preventDefault();
        if (!open) return;
        setActiveIndex((index) => Math.max(index - 1, 0));
        return;
      case "Home":
        if (!open) return;
        event.preventDefault();
        setActiveIndex(0);
        return;
      case "End":
        if (!open) return;
        event.preventDefault();
        setActiveIndex(filtered.length - 1);
        return;
      case "Enter": {
        if (!open) return;
        const option = filtered[activeIndex];
        if (!option) return;
        // Enter is only swallowed when it actually selects something, so it can
        // still submit the form when the list is open but matched nothing.
        event.preventDefault();
        commit(option);
        return;
      }
      case "Escape":
        if (!open) return;
        event.preventDefault();
        close();
        return;
      case "Tab":
        close();
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <input
        id={id}
        type="text"
        role="combobox"
        autoComplete="off"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-activedescendant={activeId}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        disabled={disabled || loading}
        placeholder={placeholder}
        value={open ? query : (selected?.label ?? "")}
        onChange={(event) => search(event.target.value)}
        onFocus={() => setOpen(true)}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        className={cn(inputClass, "pe-9")}
      />

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          className={cn(
            "absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-md",
            "border border-border bg-bg-elevated py-1 shadow-lg",
          )}
        >
          {filtered.length === 0 && (
            <li className="px-3 py-2 text-sm text-faint">{emptyLabel}</li>
          )}
          {filtered.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-option-${index}`}
              role="option"
              aria-selected={option.value === value}
              // mousedown rather than click: blur would close the list before a
              // click could land. preventDefault keeps focus on the input.
              onMouseDown={(event) => {
                event.preventDefault();
                commit(option);
              }}
              onMouseEnter={() => setActiveIndex(index)}
              className={cn(
                "cursor-pointer px-3 py-2.5 text-sm",
                index === activeIndex
                  ? "bg-surface-hover text-text"
                  : "text-muted",
                option.value === value && "text-accent-text",
              )}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Combining marks: Latin diacritics plus Arabic harakat and tatweel. */
const DIACRITICS = /[̀-ͯـً-ْٰ]/g;

function normalize(value: string): string {
  return value.normalize("NFD").replace(DIACRITICS, "").toLowerCase().trim();
}
