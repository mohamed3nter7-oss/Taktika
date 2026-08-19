"use client";

import type { SelectHTMLAttributes } from "react";
import { inputClass } from "./Field";
import { cn } from "@/lib/utils/cn";

export interface SelectOption {
  value: string;
  label: string;
}

/**
 * A native <select>. On the phones most of this audience uses (PRD §5.4) the
 * OS picker beats any custom listbox — it is bigger, familiar, and already
 * mirrors correctly in Arabic. Custom widgets are reserved for the case a
 * native control genuinely cannot do: type-ahead over a long list.
 */
export function NativeSelect({
  options,
  placeholder,
  className,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement> & {
  options: SelectOption[];
  placeholder?: string;
}) {
  return (
    <select className={cn(inputClass, "appearance-none pe-9", className)} {...rest}>
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
