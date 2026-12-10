import type { ComponentType } from "react";
import type { ModuleRegistration } from "@eolent/core";
import { PartyChecksPage } from "./list.tsx";

/**
 * The frontend module of the party checks: the list of checks at `/party-checks` and its menu entry, with the permissions of the backend manifest (`PartyChecks.*`). Register it with
 * `registry.register(partyChecksModule())`, give the shell a `PartyChecksClientProvider`, and register `partyChecksMessages` in the message catalog. The section of the company screen is
 * `partyChecksCompanySection`.
 */
export function partyChecksModule(): ModuleRegistration<ComponentType> {
  return {
    name: "PartyChecks",
    routes: [
      {
        id: "partyChecks.list",
        path: "/party-checks",
        component: PartyChecksPage,
        permission: "PartyChecks.Checks.Read",
      },
    ],
    menu: [
      {
        id: "partyChecks.menu.checks",
        label: "party-checks.menu.checks",
        route: "partyChecks.list",
        order: 33,
        group: "directory",
        permission: "PartyChecks.Checks.Read",
      },
    ],
  };
}
