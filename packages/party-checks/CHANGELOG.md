# @eolent/party-checks

## Unreleased

## 0.2.0-alpha.17

**Upgrade from `0.2.0-alpha.15`:** raise `@eolent/party-checks` to `0.2.0-alpha.17` together with the kit (`0.2.0-alpha.17`) and the backend `Eolent.PartyChecks` `0.2.0-alpha.17`. Nothing in the package changed: the version was raised with the others (one version for all of Eolent, hub ADR 0024). The peer range of the kit is unchanged, `>=0.2.0-alpha.7 <0.3.0`; the package is built and tested against `0.2.0-alpha.17`. The OpenAPI description did not change. No `0.2.0-alpha.16` of this package was published.

## 0.2.0-alpha.15

**First release.** Install `@eolent/party-checks` `0.2.0-alpha.15` with the backend `Eolent.PartyChecks` `0.2.0-alpha.15`, on the kit `>=0.2.0-alpha.7 <0.3.0` (built and tested against `0.2.0-alpha.15`). There is nothing to upgrade from.

### Added

- The screens: `partyChecksModule` (the list of checks with a filter on the result), `partyChecksCompanySection` (the checks of a company on the company screen, with _Check now_) and their texts in English and Czech.
- The package, with the typed client of the backend module (`createPartyChecksClient`), generated from the golden OpenAPI description of eolent-party-checks-dotnet.
