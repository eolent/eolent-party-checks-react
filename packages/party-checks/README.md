# @eolent/party-checks

The screens of the Party checks module of [Eolent](https://github.com/eolent/eolent): the checks of the VAT and registration numbers of companies with the EU's VIES and the Czech ARES. An add-on module, released together with the .NET module [eolent-party-checks-dotnet](https://github.com/eolent/eolent-party-checks-dotnet) and with the same version.

Under construction: this version has the typed client of the backend; the screens follow.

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

Source and documentation: https://github.com/eolent/eolent-party-checks-react. Licence: Apache-2.0.
