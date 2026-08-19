import { cn } from "@/lib/utils/cn";

/**
 * Draws a role's icon from the path data on its config.
 *
 * Decorative: the role's name sits next to it as real text, so announcing the
 * icon too would just repeat it. Hence aria-hidden and no title.
 */
export function RoleIcon({
  paths,
  className,
}: {
  paths: string[];
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("size-6", className)}
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
