# @eolent/party-checks

The screens of the Party checks module of [Eolent](https://github.com/eolent/eolent): the checks of the VAT and registration numbers of companies with the EU's VIES and the Czech ARES. An add-on module, released together with the .NET module [eolent-party-checks-dotnet](https://github.com/eolent/eolent-party-checks-dotnet) and with the same version.

First released as `0.2.0-alpha.15`, with the kit's version (one version for all of Eolent, hub ADR 0024); see the [CHANGELOG](CHANGELOG.md). Install it with the backend `Eolent.PartyChecks` of the same version. The backend needs the Party checks module (`Eolent.PartyChecks`) next to Parties. No register is called until a tenant names one in the setting `PartyChecks.Providers`.

## How it appears in an application

```tsx
import { CompanySectionsProvider } from "@eolent/parties";
import {
  createPartyChecksClient,
  PartyChecksClientProvider,
  partyChecksCompanySection,
  partyChecksMessages,
  partyChecksModule,
} from "@eolent/party-checks";

const partyChecksClient = createPartyChecksClient(options); // the options of createClient of @eolent/api-client
registry.register(partyChecksModule());
catalog.register("party-checks", { ...partyChecksLanguages, partyChecksMessages, ...partyChecksLanguages });
// around the <Shell>:
// <PartyChecksClientProvider client={partyChecksClient}>
//   <CompanySectionsProvider sections={[partyChecksCompanySection]}>
```

- The menu gets _Party checks_ in the directory group: the checks of the tenant, newest first, with a filter on the result.
- The company screen of `@eolent/parties` gets a _Checks_ tab: the newest result of each register and _Check now_. It needs a release of `@eolent/parties` that has `CompanySectionsProvider`.

## API

### `@eolent/party-checks`

- `createPartyChecksClient` (function): Creates the client of a backend with the Party checks module; the options are those of `createClient` of `@eolent/api-client`.
- `PartyChecksClient` (type): The client of a backend with the Party checks module.
- `PartyChecksComponents` (type): The schemas of the module's OpenAPI description.
- `PartyChecksFilterableProperties` (type): The properties each list operation can be filtered by.
- `PartyChecksSortableProperties` (type): The properties each list operation can be sorted by.
- `PartyChecksOperations` (type): The operations of the description.
- `PartyChecksPaths` (type): The paths of the description.
- `MissingClientError` (class): Thrown when a screen of the module is used without its client.
- `PartyChecksClientProvider` (function): Gives the screens of the module the client of the backend.
- `useClient` (function): The client of the nearest provider.
- `PartyChecksPage` (function): The checks of the tenant, newest first, with a filter on the result.
- `partyChecksLanguages` (value): The other languages of the Party checks screens, one lazy file each (German, Spanish, French, Italian, Brazilian Portuguese, Polish, Dutch, Slovak, Japanese, Simplified Chinese; machine drafts, unreviewed): register with `catalog.register("party-checks", { ...partyChecksMessages, ...partyChecksLanguages })` and the catalog loads a language when the person chooses it. Needs `@eolent/shell` 0.2.0-alpha.16 or later.
- `partyChecksMessages` (value): The texts of the screens, by culture; every key starts with `party-checks.`.
- `partyChecksModule` (function): The frontend module: the route `/party-checks` and its menu entry.
- `CompanyPartyChecks` (function): The checks of one company, with _Check now_.
- `partyChecksCompanySection` (value): The same as a section for `CompanySectionsProvider` of `@eolent/parties`.
- `PartyCheckResponse` (type): A check as the API shows it.
- `CompanyChecksResponse` (type): The newest check of a company per register, and the registers a check started now would ask.

Source and documentation: https://github.com/eolent/eolent-party-checks-react. Licence: Apache-2.0.
