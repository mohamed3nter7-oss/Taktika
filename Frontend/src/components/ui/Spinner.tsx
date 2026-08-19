import { cn } from "@/lib/utils/cn";

/**
 * `aria-hidden` on purpose: a spinner is a picture of waiting, not the
 * announcement of it. The surrounding control owns `aria-busy` and the visible
 * label, so a screen reader hears "Creating account…" rather than "image".
 */
export function Spinner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block size-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent",
        className,
      )}
    />
  );
}
