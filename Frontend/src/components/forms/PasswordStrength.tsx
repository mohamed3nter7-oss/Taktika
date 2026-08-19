"use client";

import { useTranslations } from "next-intl";
import {
  assessPassword,
  type PasswordStrength as Strength,
} from "@/lib/validation/credentials";
import { PASSWORD_MIN } from "@/lib/validation/account";
import { cn } from "@/lib/utils/cn";

const BAR_TONE: Record<Strength, string> = {
  empty: "bg-border",
  weak: "bg-danger",
  fair: "bg-warning",
  good: "bg-accent",
  strong: "bg-accent",
};

/**
 * Advisory strength meter.
 *
 * It never blocks a submit: the API enforces length and nothing else, so
 * refusing a password the server would have accepted is a rule the user can
 * neither discover nor appeal. The bar reports; the schema decides.
 *
 * The visual block is aria-hidden and mirrored by one live-region sentence, so
 * a screen-reader user is not read four bar segments on every keystroke.
 */
export function PasswordStrength({ password }: { password: string }) {
  const t = useTranslations("auth.password");
  const assessment = assessPassword(password);

  if (!password) return null;

  return (
    <div className="flex flex-col gap-2">
      <div aria-hidden="true" className="flex items-center gap-2">
        <div className="flex flex-1 gap-1">
          {[0, 1, 2, 3].map((index) => (
            <span
              key={index}
              className={cn(
                "h-1 flex-1 rounded-full transition-colors",
                index < assessment.score
                  ? BAR_TONE[assessment.strength]
                  : "bg-border",
              )}
            />
          ))}
        </div>
        <span className="text-xs text-muted">
          {t(`strength.${assessment.strength}`)}
        </span>
      </div>

      <ul aria-hidden="true" className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
        <Rule
          met={assessment.meetsLength}
          label={t("rules.length", { min: PASSWORD_MIN })}
        />
        <Rule met={assessment.hasLetter} label={t("rules.letter")} advisory />
        <Rule met={assessment.hasNumber} label={t("rules.number")} advisory />
      </ul>

      {/* Polite, not assertive: it must fill a pause, never interrupt typing. */}
      <p className="sr-only" aria-live="polite">
        {t("strengthLabel")}: {t(`strength.${assessment.strength}`)}
      </p>
    </div>
  );
}

function Rule({
  met,
  label,
  advisory = false,
}: {
  met: boolean;
  label: string;
  /** A suggestion rather than a requirement — muted until satisfied. */
  advisory?: boolean;
}) {
  return (
    <li
      className={cn(
        "flex items-center gap-1.5",
        met ? "text-accent-text" : advisory ? "text-faint" : "text-muted",
      )}
    >
      <span aria-hidden="true">{met ? "✓" : "·"}</span>
      {label}
    </li>
  );
}
