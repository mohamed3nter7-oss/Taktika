"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Spinner } from "./Spinner";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  /** Shows a spinner and blocks interaction. Use for in-flight requests. */
  loading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

const VARIANTS: Record<Variant, string> = {
  // Dark text on the accent fill: #22c55e is a ~3.1:1 background, which passes
  // for a control but would fail as a text colour.
  primary:
    "bg-accent text-accent-fg hover:bg-accent-hover disabled:hover:bg-accent",
  secondary:
    "bg-surface text-text border border-border hover:bg-surface-hover hover:border-border-strong disabled:hover:bg-surface",
  ghost: "text-muted hover:text-text hover:bg-surface disabled:hover:bg-transparent",
  danger: "bg-danger-soft text-danger border border-danger/40 hover:bg-danger/20",
};

export function Button({
  variant = "primary",
  loading = false,
  fullWidth = false,
  disabled,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  // Disabling while in flight is what prevents a double POST — register is
  // capped at 5/hour/IP, so a double-submit costs the user a real attempt.
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md px-5 text-sm font-medium",
        "min-h-(--tk-control-h) transition-colors",
        "disabled:cursor-not-allowed disabled:opacity-55",
        fullWidth && "w-full",
        VARIANTS[variant],
        className,
      )}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}
