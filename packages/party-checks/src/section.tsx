import type { ComponentType, ReactNode } from "react";
import { Allowed } from "@eolent/core/react";
import { ProblemAlert, useT } from "@eolent/shell";
import { useChange, useResource } from "@eolent/shell/data";
import {
  Button,
  EmptyState,
  Spinner,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
} from "@eolent/ui";
import { useClient } from "./client.tsx";
import { ResultBadge, useDateTime } from "./display.tsx";

/** The checks of one company: the newest result of each register and, for who may, _Check now_. */
export function CompanyPartyChecks(props: {
  readonly companyId: string;
  /** The version of the company as loaded: when it changes, the checks are read again. */
  readonly version?: string;
}): ReactNode {
  const t = useT();
  const client = useClient();
  const dateTime = useDateTime();
  const change = useChange();
  const { result, reload } = useResource(
    (signal) =>
      client.get("/api/v1/companies/{companyId}/party-checks", {
        path: { companyId: props.companyId },
        signal,
      }),
    [client, props.companyId, props.version],
  );
  if (result.state === "loading") {
    return <Spinner label={t("shell.loading")} />;
  }
  if (result.state === "failed") {
    return <ProblemAlert problem={result.problem} onRetry={reload} />;
  }
  const items = result.value.items;
  const nothing = result.value.providers.length === 0;
  return (
    <Stack>
      {items.length === 0 ? (
        <EmptyState>{t("party-checks.none")}</EmptyState>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("party-checks.field.provider")}</TableHead>
              <TableHead>{t("party-checks.field.result")}</TableHead>
              <TableHead>{t("party-checks.field.number")}</TableHead>
              <TableHead>{t("party-checks.field.registerName")}</TableHead>
              <TableHead>{t("party-checks.field.registerAddress")}</TableHead>
              <TableHead>{t("party-checks.field.checkedAt")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((check) => (
              <TableRow key={check.id}>
                <TableCell>{t(`party-checks.provider.${check.provider}`)}</TableCell>
                <TableCell>
                  <ResultBadge result={check.result} />
                </TableCell>
                <TableCell>{check.number ?? ""}</TableCell>
                <TableCell>{check.registerName ?? ""}</TableCell>
                <TableCell>{check.registerAddress ?? ""}</TableCell>
                <TableCell>{dateTime(check.checkedAt)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      {items.some((check) => check.result === "unavailable") ? (
        <Text>{t("party-checks.unavailable.note")}</Text>
      ) : null}
      {change.problem === undefined ? null : <ProblemAlert problem={change.problem} />}
      <Allowed permission="PartyChecks.Checks.Run">
        {nothing ? <Text>{t("party-checks.nothingToCheck")}</Text> : null}
        <Stack direction="horizontal" justify="end">
          <Button
            disabled={change.pending || nothing}
            onClick={() => {
              void change
                .run(
                  (key) =>
                    client.post("/api/v1/companies/{companyId}/party-checks", {
                      path: { companyId: props.companyId },
                      headers: { "Idempotency-Key": key },
                    }),
                  { create: true },
                )
                .then((saved) => {
                  if (saved !== undefined) {
                    reload();
                  }
                });
            }}
          >
            {t("party-checks.checkNow")}
          </Button>
        </Stack>
      </Allowed>
    </Stack>
  );
}

/**
 * The checks as a section of the company screen of `@eolent/parties`: give it to `CompanySectionsProvider` of that package. It has the shape of its `CompanySection`, so this package needs no
 * code of Parties.
 */
export const partyChecksCompanySection: {
  readonly id: string;
  readonly label: string;
  readonly permission: string;
  readonly component: ComponentType<{ readonly companyId: string; readonly version: string }>;
} = {
  id: "partyChecks.checks",
  label: "party-checks.tab",
  permission: "PartyChecks.Checks.Read",
  component: CompanyPartyChecks,
};
