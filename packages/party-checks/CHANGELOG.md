# @eolent/party-checks

## Unreleased

## 0.2.0-alpha.20

**Upgrade from `0.2.0-alpha.19`:** raise `@eolent/party-checks` to `0.2.0-alpha.20`, and use it with the backend `Eolent.PartyChecks` `0.2.0-alpha.20`. The package is built and tested against the kit `0.2.0-alpha.20` (`@eolent/api-client`, `@eolent/core`, `@eolent/shell`, `@eolent/ui`), one version for all of Eolent (hub ADR 0024); the peer ranges are unchanged.

- Released with every kit release at the kit's version; no change to the screens or the exports in this release.
- Nothing has been merged to the main branch since `0.2.0-alpha.19` apart from this release.
- The lock file follows the kit's `0.2.0-alpha.20`; no other package in it changed.

## 0.2.0-alpha.19

**Upgrade from `0.2.0-alpha.18`:** raise `@eolent/party-checks` to `0.2.0-alpha.19`, and use it with the backend `Eolent.PartyChecks` `0.2.0-alpha.19`. The package is built and tested against the kit `0.2.0-alpha.19` (`@eolent/api-client`, `@eolent/core`, `@eolent/shell`, `@eolent/ui`), one version for all of Eolent (hub ADR 0024); the peer ranges are unchanged.

- Released with every kit release at the kit's version; no change to the screens or the exports in this release.
- The lock file follows the kit's `0.2.0-alpha.19`; no other package in it changed.

## 0.2.0-alpha.18

**Upgrade from `0.2.0-alpha.17`:** raise `@eolent/party-checks` to `0.2.0-alpha.18`, and use it with the backend `Eolent.PartyChecks` `0.2.0-alpha.18`. The package is built and tested against the kit `0.2.0-alpha.18` (`@eolent/api-client`, `@eolent/core`, `@eolent/shell`, `@eolent/ui`), one version for all of Eolent (hub ADR 0024); the peer ranges are as listed under Changed below.

### Added

- The screens in German, Spanish, French, Italian, Brazilian Portuguese, Polish, Dutch, Slovak, Japanese and Simplified Chinese: lazy files exported as `partyChecksLanguages`, machine drafts that are unreviewed. Register `{ ...partyChecksMessages, ...partyChecksLanguages }` and the catalog loads a language when the person chooses it.

### Changed

- **Breaking:** the peer range of `@eolent/shell` is now `>=0.2.0-alpha.16 <0.3.0`: the first release with the language picker and lazy languages. **Breaking for applications on the kit `0.2.0-alpha.7` to `0.2.0-alpha.15`:** raise the kit to `0.2.0-alpha.16` or later first (this version needs it to install).

### Other changes

- The lock file follows the kit's `0.2.0-alpha.18`, whose `@eolent/shell` depends on `intl-messageformat` `12.2.2` (it was `12.2.1`); the package itself has no runtime dependency on it.
- Release workflow: an alpha goes to the npm dist-tag `latest` while no stable version of the package exists, as the kit's workflow does (a placeholder such as `0.0.0-reserve.0` is not stable).

## 0.2.0-alpha.17

**Upgrade from `0.2.0-alpha.15`:** raise `@eolent/party-checks` to `0.2.0-alpha.17` together with the kit (`0.2.0-alpha.17`) and the backend `Eolent.PartyChecks` `0.2.0-alpha.17`. Nothing in the package changed: the version was raised with the others (one version for all of Eolent, hub ADR 0024). The peer range of the kit is unchanged, `>=0.2.0-alpha.7 <0.3.0`; the package is built and tested against `0.2.0-alpha.17`. The OpenAPI description did not change. No `0.2.0-alpha.16` of this package was published.

## 0.2.0-alpha.15

**First release.** Install `@eolent/party-checks` `0.2.0-alpha.15` with the backend `Eolent.PartyChecks` `0.2.0-alpha.15`, on the kit `>=0.2.0-alpha.7 <0.3.0` (built and tested against `0.2.0-alpha.15`). There is nothing to upgrade from.

### Added

- The screens: `partyChecksModule` (the list of checks with a filter on the result), `partyChecksCompanySection` (the checks of a company on the company screen, with _Check now_) and their texts in English and Czech.
- The package, with the typed client of the backend module (`createPartyChecksClient`), generated from the golden OpenAPI description of eolent-party-checks-dotnet.
