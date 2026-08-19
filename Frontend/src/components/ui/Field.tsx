"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface FieldRenderArgs {
  id: string;
  /** Wire straight onto the control — never build this string by hand. */
  describedBy: string | undefined;
  invalid: boolean;
}

interface FieldProps {
  label: string;
  /** Resolved message. Presence of this is what makes the field invalid. */
  error?: string;
  /** Rule text shown before the user gets it wrong, not after. */
  hint?: ReactNode;
  /** Right-aligned counter or unit, rendered next to the label. */
  adornment?: ReactNode;
  optionalLabel?: string;
  className?: string;
  children: (args: FieldRenderArgs) => ReactNode;
}

/**
 * The single place label/hint/error wiring happens (PRD §22.4).
 *
 * A render prop rather than cloning children: it hands the control its id and
 * `aria-describedby` explicitly, so it is visible at the call site that they
 * were applied — and impossible to forget silently the way a cloneElement
 * version fails when someone wraps the input in a div.
 */
export function Field({
  label,
  error,
  hint,
  adornment,
  optionalLabel,
  className,
  children,
}: FieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  // Error first: a screen reader should hear what is wrong before the rule.
  const describedBy =
    [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium text-text">
          {label}
          {optionalLabel && (
            <span className="ms-1.5 text-xs font-normal text-faint">
              {optionalLabel}
            </span>
          )}
        </label>
        {adornment}
      </div>

      {children({ id, describedBy, invalid: Boolean(error) })}

      {hint && (
        <p id={hintId} className="text-xs text-muted">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} className="text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

/** Shared control chrome, so every input/select/textarea looks like one family. */
export const controlClass =
  "w-full rounded-md border bg-bg-elevated px-3 text-sm text-text " +
  "placeholder:text-faint transition-colors " +
  "disabled:cursor-not-allowed disabled:opacity-55 " +
  "border-border hover:border-border-strong " +
  "aria-[invalid=true]:border-danger";

export const inputClass = cn(controlClass, "min-h-(--tk-control-h)");
