import { createClientFor } from "@eolent/api-client";
import type { ClientOf, ClientOptions } from "@eolent/api-client";
import type { FilterableProperties } from "./generated/filterable.ts";
import type { SortableProperties } from "./generated/sortable.ts";
import type { components, operations, paths } from "./generated/schema.ts";

/** The client of a backend with the Party checks module: typed from `openapi/party-checks.v1.json`, the golden description of eolent-party-checks-dotnet at the same version. */
export type PartyChecksClient = ClientOf<paths, FilterableProperties, SortableProperties>;

/** Creates the client of a backend with the Party checks module; the options are those of `createClient` of `@eolent/api-client`. */
export function createPartyChecksClient(options: ClientOptions): PartyChecksClient {
  return createClientFor<paths, FilterableProperties, SortableProperties>(options);
}

export type {
  components as PartyChecksComponents,
  FilterableProperties as PartyChecksFilterableProperties,
  SortableProperties as PartyChecksSortableProperties,
  operations as PartyChecksOperations,
  paths as PartyChecksPaths,
};
