import api from "./client";
import type { City, Country, Page, PositionsResponse } from "@/types/api";

/* ===========================================================================
 * Reference data. The whole controller is @Public(), so the registration form
 * can populate itself before anyone has an account.
 * =========================================================================== */

export async function getCountries(): Promise<Country[]> {
  const { data } = await api.get<Page<Country>>("/reference/countries");
  return data.items;
}

/**
 * `countryId` is REQUIRED — the DTO has no @IsOptional(), so omitting it is a
 * 400, not an unfiltered list. This is why the city field stays disabled until
 * a country is chosen.
 */
export async function getCities(countryId: number): Promise<City[]> {
  const { data } = await api.get<Page<City>>("/reference/cities", {
    params: { countryId },
  });
  return data.items;
}

/**
 * Not a list envelope and not role-scoped: all six enum sets come back every
 * time and the caller picks what its role config asks for. Values are raw
 * enums with no display strings by design — the EN/AR labels are ours
 * (PRD §9.12 three-tier model, tier 2), and live in messages/{en,ar}.json.
 */
export async function getPositions(): Promise<PositionsResponse> {
  const { data } = await api.get<PositionsResponse>("/reference/positions");
  return data;
}
