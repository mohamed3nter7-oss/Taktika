"use client";

import { TextInput } from "@/components/ui/TextInput";
import { maxDateOfBirth } from "@/lib/validation/age";

/**
 * Date of birth.
 *
 * A native date input rather than three segmented selects: on mobile it opens
 * the OS picker, which is faster, already localised, and already mirrors in
 * Arabic. Desktop browsers render their own segmented DD/MM/YYYY control, so
 * the segmented experience is there without hand-building it.
 *
 * `max` is derived from the role's minimum age, so the picker cannot even offer
 * an underage date. That is a nudge, not the rule — a typed value still goes
 * through the schema, and the server checks it again regardless.
 */
export function DateOfBirthInput({
  id,
  describedBy,
  invalid,
  minimumAge,
  value,
  onChange,
  onBlur,
  disabled,
}: {
  id: string;
  describedBy?: string;
  invalid?: boolean;
  minimumAge: number;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  disabled?: boolean;
}) {
  return (
    <TextInput
      id={id}
      type="date"
      aria-describedby={describedBy}
      aria-invalid={invalid || undefined}
      max={maxDateOfBirth(minimumAge)}
      min="1900-01-01"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onBlur={onBlur}
      disabled={disabled}
      autoComplete="bday"
    />
  );
}
