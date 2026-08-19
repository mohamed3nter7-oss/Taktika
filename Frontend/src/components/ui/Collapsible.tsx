"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/**
 * Progressive disclosure for optional fields.
 *
 * Deliberately not details/summary: the content stays mounted and is merely
 * hidden, so react-hook-form keeps every value registered. Collapsing a section
 * must never silently discard what someone already typed into it.
 */
export function Collapsible({
  label,
  defaultOpen = false,
  children,
}: {
  label: (open: boolean) => string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className="rounded-md border border-border bg-surface/40">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls={id}
        className={cn(
          "flex min-h-(--tk-control-h) w-full items-center justify-between gap-2",
          "px-4 text-sm font-medium text-text transition-colors hover:bg-surface-hover",
          open ? "rounded-t-md" : "rounded-md",
        )}
      >
        <span>{label(open)}</span>
        <span
          aria-hidden="true"
          className={cn("text-muted transition-transform", open && "rotate-180")}
        >
          &#9662;
        </span>
      </button>

      <div id={id} hidden={!open} className="border-t border-border p-4">
        {children}
      </div>
    </div>
  );
}
