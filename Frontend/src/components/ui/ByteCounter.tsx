"use client";

import { cn } from "@/lib/utils/cn";
import { passwordByteLength } from "@/lib/validation/account";

/**
 * Bytes used against the bcrypt ceiling.
 *
 * A byte limit is invisible to the person typing — an Arabic password hits it
 * at half the characters an English one does — so stating the rule in a hint is
 * not enough on its own. This makes it something they can watch.
 *
 * aria-hidden for the same reason as CharCounter: it changes on every keystroke
 * and would talk over the person typing. The field's hint states the limit once,
 * which is what a screen-reader user needs.
 */
export function ByteCounter({ value, max }: { value: string; max: number }) {
  const used = passwordByteLength(value);

  return (
    <span
      aria-hidden="true"
      className={cn(
        "text-xs tabular-nums",
        used > max ? "text-danger" : used > max * 0.85 ? "text-warning" : "text-faint",
      )}
    >
      {used}/{max}
    </span>
  );
}
