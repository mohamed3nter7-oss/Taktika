"use client";

import { useTranslations } from "next-intl";
import { RoleIcon } from "@/components/ui/RoleIcon";
import type { RoleConfig } from "@/lib/roles/types";

/**
 * One role card on the role step.
 *
 * Reads a RoleConfig and nothing else — no role name appears in this file, and
 * none ever should. Adding a role means adding a config; this component does
 * not change.
 *
 * A <button>, not a link: choosing a role writes to the draft before navigating,
 * so the navigation is a consequence of the write, not a parallel path someone
 * could follow without it.
 */
export function RoleCard({
  config,
  onSelect,
}: {
  config: RoleConfig;
  onSelect: (config: RoleConfig) => void;
}) {
  const t = useTranslations();

  return (
    <button
      type="button"
      onClick={() => onSelect(config)}
      className="group flex w-full items-start gap-4 rounded-lg border border-border bg-surface p-4 text-start transition-colors hover:border-accent hover:bg-bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span className="mt-0.5 shrink-0 rounded-md bg-bg-elevated p-2 text-accent-text transition-colors group-hover:bg-surface">
        <RoleIcon paths={config.iconPaths} />
      </span>

      <span className="flex flex-col gap-1">
        <span className="text-base font-medium text-text">
          {t(`${config.i18nNamespace}.name`)}
        </span>
        {/* What this role gets from the platform, not what it is. */}
        <span className="text-sm leading-relaxed text-muted">
          {t(`${config.i18nNamespace}.tagline`)}
        </span>
      </span>
    </button>
  );
}
