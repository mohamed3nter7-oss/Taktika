/**
 * Joins class names, dropping falsy entries so conditional classes read as
 * `cond && "…"` at the call site.
 *
 * Deliberately not clsx + tailwind-merge: merge only earns its weight when
 * components accept arbitrary overriding classes from callers. Ours take a
 * `variant` instead, so there is nothing to de-conflict — and two dependencies
 * on the critical path is a poor trade against the 250 KB budget (PRD §21.1).
 * If overriding ever becomes a real need, that is the trigger to add them.
 */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
