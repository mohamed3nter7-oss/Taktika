"use client";

import { cn } from "@/lib/utils/cn";

/**
 * `aria-hidden` because the count changes on every keystroke — announcing it
 * live would talk over the person typing. The field's hint states the limit
 * once, which is what a screen-reader user actually needs.
 */
export function CharCounter({ value, max }: { value: string; max: number }) {
  const length = value.length;
  const over = length > max;

  return (
    <span
      aria-hidden="true"
      className={cn("text-xs tabular-nums", over ? "text-danger" : "text-faint")}
    >
      {length}/{max}
    </span>
  );
}
