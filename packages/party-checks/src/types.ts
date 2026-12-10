import type { operations } from "./generated/schema.ts";

type CompanyChecks = operations["partyChecksCompaniesGet"]["responses"]["200"]["content"]["application/json"];

/** A check as the API shows it (`GET /api/v1/party-checks`). */
export type PartyCheckResponse = NonNullable<CompanyChecks["items"]>[number];

/** The newest check of a company per register, and the registers a check started now would ask. */
export type CompanyChecksResponse = CompanyChecks;
