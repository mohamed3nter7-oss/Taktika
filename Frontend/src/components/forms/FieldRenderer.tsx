"use client";

import { Controller, type Control, type FieldValues } from "react-hook-form";
import { useTranslations } from "next-intl";
import { Field } from "@/components/ui/Field";
import { FieldGroup } from "@/components/ui/FieldGroup";
import { ChipGroup } from "@/components/ui/ChipGroup";
import { NativeSelect } from "@/components/ui/NativeSelect";
import { TextInput } from "@/components/ui/TextInput";
import type { FieldSpec } from "@/lib/roles/types";
import type { PositionsResponse } from "@/types/api";
import { useValidationMessage } from "./useMessages";

/**
 * The one control renderer for every role field.
 *
 * It reads a FieldSpec and nothing else — no role name appears here, and none
 * ever should. Adding COACH means adding specs to a role config; this file does
 * not change. If a `player` string ever needs to be written below, the
 * abstraction has failed and the fix belongs in lib/roles.
 */
export function FieldRenderer<T extends FieldValues>({
  spec,
  namespace,
  positions,
  control,
  required,
}: {
  spec: FieldSpec;
  /** The role's i18n namespace, e.g. "roles.player". */
  namespace: string;
  positions: PositionsResponse;
  control: Control<T>;
  required: boolean;
}) {
  const t = useTranslations();
  const message = useValidationMessage();

  const labels = `${namespace}.fields.${spec.i18nKey}`;
  const label = t(`${labels}.label`);
  // Not every field has a hint; next-intl throws on a missing key, so ask first.
  const hint = t.has(`${labels}.hint`)
    ? t(`${labels}.hint`, { min: spec.min ?? 0, max: spec.max ?? 0 })
    : undefined;
  const optionalLabel = required ? undefined : t("common.optional");

  // Bounds travel with the message so one `validation.range` entry serves every
  // numeric field in every role.
  const params = {
    min: spec.min ?? 0,
    max: spec.max ?? 0,
    maxLength: spec.maxLength ?? 0,
  };

  const options =
    spec.optionsKey
      ? (positions[spec.optionsKey] as string[]).map((value) => ({
          value,
          // Enum display strings are ours, not the API's (PRD §9.12, tier 2).
          label: t(`enums.${spec.optionsKey}.${value}`),
        }))
      : [];

  return (
    <Controller
      control={control}
      name={spec.name as never}
      render={({ field, fieldState }) => {
        const error = message(fieldState.error?.message, params);

        if (spec.kind === "enum-chips") {
          return (
            <FieldGroup
              label={label}
              hint={hint}
              error={error}
              optionalLabel={optionalLabel}
            >
              {({ name }) => (
                <ChipGroup
                  name={name}
                  options={options}
                  value={(field.value as string | null) ?? null}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                />
              )}
            </FieldGroup>
          );
        }

        return (
          <Field
            label={label}
            hint={hint}
            error={error}
            optionalLabel={optionalLabel}
          >
            {({ id, describedBy, invalid }) => {
              if (spec.kind === "enum-select") {
                return (
                  <NativeSelect
                    id={id}
                    aria-describedby={describedBy}
                    aria-invalid={invalid || undefined}
                    options={options}
                    placeholder={required ? undefined : t("common.selectPlaceholder")}
                    value={(field.value as string | null) ?? ""}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                );
              }

              return (
                <TextInput
                  id={id}
                  aria-describedby={describedBy}
                  aria-invalid={invalid || undefined}
                  type={spec.kind === "number" ? "number" : "url"}
                  // Brings up the numeric keypad on mobile, where most of this
                  // audience is (PRD §5.4).
                  inputMode={spec.kind === "number" ? "numeric" : "url"}
                  min={spec.min}
                  max={spec.max}
                  maxLength={spec.maxLength}
                  placeholder={spec.kind === "url" ? "https://" : undefined}
                  value={(field.value as string | number | null) ?? ""}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                />
              );
            }}
          </Field>
        );
      }}
    />
  );
}
