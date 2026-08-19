import { z } from "zod";
import type { PositionsResponse } from "@/types/api";
import type { FieldSpec, RoleConfig } from "./types";

/* ===========================================================================
 * Role schema, derived from the role config.
 *
 * The profile step's validation is BUILT from the same FieldSpec[] the renderer
 * draws, so a bound can never be enforced in one and not the other. Adding a
 * field to a role config adds both its control and its rule.
 *
 * Enum membership is checked against the option sets the SERVER just returned
 * rather than a hardcoded list, so a value the API stops offering stops
 * validating without a frontend release.
 *
 * Every message is an i18n KEY, never English. The renderer resolves it with
 * the field's own bounds as params, so one `validation.range` entry serves
 * height, weight and jersey number.
 * =========================================================================== */

/** Blank select / empty input means "not provided", not "invalid". */
function emptyToUndefined(value: unknown): unknown {
  return value === "" || value === null ? undefined : value;
}

/** Mirrors @IsUrl({ protocols: ['http','https'], require_protocol: true }). */
function isHttpUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

function enumValues(
  spec: FieldSpec,
  positions: PositionsResponse,
): [string, ...string[]] {
  if (!spec.optionsKey) {
    throw new Error(`Field "${spec.name}" is an enum kind but has no optionsKey.`);
  }

  const values = positions[spec.optionsKey] as string[];
  if (!values?.length) {
    throw new Error(`Reference data returned no options for "${spec.optionsKey}".`);
  }

  return values as [string, ...string[]];
}

function fieldSchema(
  spec: FieldSpec,
  positions: PositionsResponse,
  required: boolean,
): z.ZodType {
  switch (spec.kind) {
    case "enum-chips":
    case "enum-select": {
      // One message for every failure mode: against a fixed set of choices,
      // "missing" and "not one of these" are the same user-facing problem.
      const base = z.enum(enumValues(spec, positions), {
        error: "validation.required",
      });
      return required
        ? base
        : z.preprocess(emptyToUndefined, base.optional().nullable());
    }

    case "number": {
      let base = z.number({ error: "validation.number" }).int({
        error: "validation.number",
      });
      if (spec.min !== undefined) base = base.min(spec.min, { error: "validation.range" });
      if (spec.max !== undefined) base = base.max(spec.max, { error: "validation.range" });

      // Inputs hand back strings; an empty one is "not provided".
      return z.preprocess(
        (value) => (value === "" || value === null || value === undefined
          ? undefined
          : Number(value)),
        required ? base : base.optional().nullable(),
      );
    }

    case "text": {
      // No trim(): the DTO does not trim these either, and a maxLength measured
      // after a trim we do not perform would disagree with the server's.
      const base =
        spec.maxLength === undefined
          ? z.string()
          : z.string().max(spec.maxLength, { error: "validation.maxLength" });
      return required
        ? base.min(1, { error: "validation.required" })
        : z.preprocess(emptyToUndefined, base.optional().nullable());
    }

    case "url": {
      let base = z.string().refine(isHttpUrl, { error: "validation.url" });
      if (spec.maxLength !== undefined) {
        base = z
          .string()
          .max(spec.maxLength, { error: "validation.maxLength" })
          .refine(isHttpUrl, { error: "validation.url" });
      }
      return required
        ? base
        : z.preprocess(emptyToUndefined, base.optional().nullable());
    }
  }
}

/**
 * The profile-step schema for a role. Pass the reference payload so enum
 * options come from the API rather than a duplicate list.
 */
export function buildRoleSchema(
  config: RoleConfig,
  positions: PositionsResponse,
): z.ZodType<Record<string, unknown>, Record<string, unknown>> {
  const shape: Record<string, z.ZodType> = {};

  for (const spec of config.requiredFields) {
    shape[spec.name] = fieldSchema(spec, positions, true);
  }
  for (const spec of config.optionalFields) {
    shape[spec.name] = fieldSchema(spec, positions, false);
  }

  const object = z.object(shape);

  if (!config.refinements?.length) return object;

  // superRefine rather than chained .refine() so every cross-field rule reports
  // independently — one failing rule must not hide the next.
  return object.superRefine((values, ctx) => {
    for (const rule of config.refinements ?? []) {
      if (rule.test(values)) continue;
      ctx.addIssue({
        code: "custom",
        path: [rule.path],
        message: rule.messageKey,
      });
    }
  });
}

/** Field names a role submits, for the VALIDATION_ERROR fallback in api/errors.ts. */
export function roleFieldNames(config: RoleConfig): string[] {
  return [...config.requiredFields, ...config.optionalFields].map((f) => f.name);
}

/**
 * Strips keys the user left blank before they reach the wire. The DTO marks
 * them @IsOptional() and nullable, but sending `undefined` inside a JSON body
 * drops the key anyway — this makes that explicit rather than incidental.
 */
export function pruneEmpty<T extends Record<string, unknown>>(values: T): Partial<T> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined || value === null || value === "") continue;
    result[key] = value;
  }
  return result as Partial<T>;
}
