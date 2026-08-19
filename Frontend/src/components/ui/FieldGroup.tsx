"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface FieldGroupRenderArgs {
  name: string;
  describedBy: string | undefined;
}

/**
 * The grouped-control counterpart to <Field>.
 *
 * A set of radio chips has no single element for a <label for> to point at, so
 * this uses fieldset/legend — the only construct that names a group of controls
 * correctly for a screen reader. `aria-describedby` goes on the fieldset so the
 * hint and error are announced once for the group, not once per chip.
 */
export function FieldGroup({
  label,
  error,
  hint,
  optionalLabel,
  className,
  children,
}: {
  label: string;
  error?: string;
  hint?: ReactNode;
  optionalLabel?: string;
  className?: string;
  children: (args: FieldGroupRenderArgs) => ReactNode;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  const describedBy =
    [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ") ||
    undefined;

  return (
    <fieldset
      className={cn("flex flex-col gap-2 border-0 p-0", className)}
      aria-describedby={describedBy}
      aria-invalid={error ? true : undefined}
    >
      <legend className="mb-1 text-sm font-medium text-text">
        {label}
        {optionalLabel && (
          <span className="ms-1.5 text-xs font-normal text-faint">
            {optionalLabel}
          </span>
        )}
      </legend>

      {children({ name: id, describedBy })}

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
    </fieldset>
  );
}
