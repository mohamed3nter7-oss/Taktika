import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type Tone = "error" | "success" | "info" | "warning";

const TONES: Record<Tone, string> = {
  error: "border-danger/40 bg-danger-soft text-danger",
  success: "border-success/40 bg-success-soft text-success",
  info: "border-border bg-surface text-muted",
  warning: "border-warning/40 bg-warning-soft text-warning",
};

/**
 * Form-level messages only. Field-level problems render inline against their
 * field, never here and never as a toast — a toast for a form error makes the
 * user hunt for the field it belongs to (PRD §24.4).
 */
export function Alert({
  tone = "error",
  title,
  children,
  className,
}: {
  tone?: Tone;
  title?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      // Errors interrupt; confirmations wait for a pause in speech.
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "rounded-md border px-4 py-3 text-sm",
        TONES[tone],
        className,
      )}
    >
      {title && <p className="font-medium">{title}</p>}
      {children && <div className={cn(title && "mt-1")}>{children}</div>}
    </div>
  );
}
