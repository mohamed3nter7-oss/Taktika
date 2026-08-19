"use client";

import { cn } from "@/lib/utils/cn";

export interface ChipOption {
  value: string;
  label: string;
}

/**
 * Single-choice chips built on real radio inputs.
 *
 * The inputs are visually hidden, not replaced: roving-tabindex ARIA widgets
 * are easy to get subtly wrong, whereas a native radio group already gives
 * arrow-key navigation, correct screen-reader announcement ("2 of 10") and
 * form semantics for free. The chip is just a styled <label>.
 */
export function ChipGroup({
  name,
  options,
  value,
  onChange,
  onBlur,
  disabled,
}: {
  name: string;
  options: ChipOption[];
  value: string | null | undefined;
  onChange: (value: string) => void;
  onBlur?: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const selected = value === option.value;
        return (
          <label
            key={option.value}
            className={cn(
              "cursor-pointer rounded-full border px-4 py-2.5 text-sm transition-colors",
              // 44px minimum target even though the chip's text is small.
              "inline-flex min-h-(--tk-control-h) items-center",
              "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2",
              "has-[:focus-visible]:outline-accent",
              selected
                ? "border-accent bg-accent-soft text-accent-text"
                : "border-border bg-surface text-muted hover:border-border-strong hover:text-text",
              disabled && "cursor-not-allowed opacity-55",
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selected}
              disabled={disabled}
              onChange={() => onChange(option.value)}
              onBlur={onBlur}
              className="sr-only"
            />
            {option.label}
          </label>
        );
      })}
    </div>
  );
}
