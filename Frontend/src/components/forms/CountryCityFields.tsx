"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Field } from "@/components/ui/Field";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { getCities, getCountries } from "@/lib/api/reference";
import type { City, Country } from "@/types/api";

/** Egypt is the launch market, so it is preselected (PRD 5.3). */
const DEFAULT_COUNTRY_CODE = "EG";

interface Props {
  countryId: number | null;
  cityId: number | null;
  onCountryChange: (id: number | null) => void;
  onCityChange: (id: number | null) => void;
  countryError?: string;
  cityError?: string;
  disabled?: boolean;
}

/**
 * Country, then city, both from the reference tables.
 *
 * Neither is free text: the same city arriving as four different strings is
 * what destroys the filtering the whole platform is built to do (PRD 13.2).
 */
export function CountryCityFields({
  countryId,
  cityId,
  onCountryChange,
  onCityChange,
  countryError,
  cityError,
  disabled,
}: Props) {
  // Country and city are asked on the identity step, which is where these
  // labels live. Shared component, but only one step renders it.
  const t = useTranslations("auth.register.identity");
  const common = useTranslations("common");
  const locale = useLocale();

  const [countries, setCountries] = useState<Country[]>([]);
  /**
   * Cities are stored WITH the country they were fetched for, so switching
   * country derives an empty list during render instead of needing an effect to
   * clear it — and a late response for the previous country can never paint.
   */
  const [cityCache, setCityCache] = useState<{
    countryId: number;
    items: City[];
  } | null>(null);
  // Memoised so the empty-array branch is not a fresh reference on every
  // render, which would defeat the option memo below it.
  const cities = useMemo(
    () =>
      cityCache && cityCache.countryId === countryId ? cityCache.items : [],
    [cityCache, countryId],
  );

  // Derived, not stored: "a country is chosen but its cities have not arrived"
  // is exactly the loading condition, and a second piece of state could only
  // ever disagree with it.
  const loadingCities = countryId !== null && cityCache?.countryId !== countryId;

  useEffect(() => {
    let cancelled = false;
    getCountries()
      .then((items) => {
        if (!cancelled) setCountries(items);
      })
      .catch(() => {
        // A reference failure is not a form error the user can act on. The
        // empty list communicates as much as the situation allows.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Preselect by ISO code, never by a literal id: ids come from the seed and
  // differ between a fresh database and a reseeded one.
  useEffect(() => {
    if (countryId !== null || countries.length === 0) return;
    const fallback = countries.find((c) => c.code === DEFAULT_COUNTRY_CODE);
    if (fallback) onCountryChange(fallback.id);
  }, [countries, countryId, onCountryChange]);

  useEffect(() => {
    if (countryId === null) return;

    let cancelled = false;
    getCities(countryId)
      .then((items) => {
        if (!cancelled) setCityCache({ countryId, items });
      })
      .catch(() => {
        // Cache the empty result too, so the field stops reading as "loading"
        // and the user sees an empty list rather than a permanent spinner.
        if (!cancelled) setCityCache({ countryId, items: [] });
      });

    return () => {
      cancelled = true;
    };
  }, [countryId]);

  // nameAr is nullable in the schema, so fall back to English rather than
  // render a blank row for a city whose Arabic name is not entered yet.
  const localized = useCallback(
    (row: { nameEn: string; nameAr: string | null }) =>
      locale === "ar" ? (row.nameAr ?? row.nameEn) : row.nameEn,
    [locale],
  );

  const countryOptions = useMemo(
    () => countries.map((c) => ({ value: String(c.id), label: localized(c) })),
    [countries, localized],
  );

  const cityOptions = useMemo(
    () => cities.map((c) => ({ value: String(c.id), label: localized(c) })),
    [cities, localized],
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label={t("country")} error={countryError}>
        {({ id, describedBy, invalid }) => (
          <SearchableSelect
            id={id}
            describedBy={describedBy}
            invalid={invalid}
            options={countryOptions}
            value={countryId === null ? null : String(countryId)}
            onChange={(value) => {
              onCountryChange(value ? Number(value) : null);
              // A city from the previous country would be rejected server-side
              // by assertCityInCountry, so clear it the moment country changes.
              onCityChange(null);
            }}
            placeholder={common("selectPlaceholder")}
            emptyLabel={common("noResults")}
            disabled={disabled}
          />
        )}
      </Field>

      <Field label={t("city")} error={cityError}>
        {({ id, describedBy, invalid }) => (
          <SearchableSelect
            id={id}
            describedBy={describedBy}
            invalid={invalid}
            options={cityOptions}
            value={cityId === null ? null : String(cityId)}
            onChange={(value) => onCityChange(value ? Number(value) : null)}
            placeholder={
              countryId === null
                ? t("cityDisabled")
                : common("selectPlaceholder")
            }
            emptyLabel={common("noResults")}
            // GET /reference/cities requires countryId, so there is no
            // unfiltered list to show until a country is chosen.
            disabled={disabled || countryId === null}
            loading={loadingCities}
          />
        )}
      </Field>
    </div>
  );
}
