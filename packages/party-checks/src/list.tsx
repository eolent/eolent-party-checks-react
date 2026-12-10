import { useMemo, useRef } from "react";
import type { ReactNode } from "react";
import { ProblemAlert, RecordLink, useGridQuery, useSelectedRecord, useT } from "@eolent/shell";
import { useList } from "@eolent/shell/data";
import { Button, DataGrid, EmptyState, LoadMore, Page, Toolbar } from "@eolent/ui";
import type { DataGridLabels, GridColumn } from "@eolent/ui";
import type { PartyChecksFilterableProperties, PartyChecksSortableProperties } from "./api.ts";
import { useClient } from "./client.tsx";
import { ResultBadge, useDateTime } from "./display.tsx";
import type { PartyCheckResponse } from "./types.ts";

type ChecksPath = "/api/v1/party-checks";
const sortable: readonly PartyChecksSortableProperties[ChecksPath][] = [];
const filterable: readonly PartyChecksFilterableProperties[ChecksPath][] = ["result"];

function useLabels(): DataGridLabels {
  const t = useT();
  return useMemo(
    () => ({
      filterBy: (header: string) => t("party-checks.grid.filterBy", { header }),
      from: (header: string) => t("party-checks.grid.from", { header }),
      to: (header: string) => t("party-checks.grid.to", { header }),
      any: t("party-checks.grid.any"),
      columns: t("party-checks.grid.columns"),
      loading: t("shell.loading"),
    }),
    [t],
  );
}

/** The checks of the tenant, the newest first, with a filter on the result; a company's name opens the company. */
export function PartyChecksPage(): ReactNode {
  const t = useT();
  const client = useClient();
  const dateTime = useDateTime();
  // The filter is in the address (`/party-checks?filter[result]=invalid`), so a filtered list can be linked and reloaded.
  const grid = useGridQuery<
    PartyChecksSortableProperties[ChecksPath],
    PartyChecksFilterableProperties[ChecksPath]
  >({ sortable, filterable });
  const list = useList(
    (cursor, signal) =>
      client.get("/api/v1/party-checks", {
        query: { limit: 25, ...(cursor === undefined ? {} : { cursor }) },
        filter: grid.apiFilter,
        signal,
      }),
    [client, grid.key],
  );
  const [, openCompany] = useSelectedRecord("/companies");
  // The columns are built once per language, so they call the latest function through a ref.
  const open = useRef(openCompany);
  open.current = openCompany;
  const columns = useMemo<readonly GridColumn<PartyCheckResponse>[]>(
    () => [
      {
        id: "company",
        header: t("party-checks.field.company"),
        hideable: false,
        cell: (check) => (
          <RecordLink
            base="/companies"
            id={check.companyId}
            variant="ghost"
            size="sm"
            onSelect={() => {
              open.current(check.companyId);
            }}
          >
            {check.companyName ?? t("party-checks.erased")}
          </RecordLink>
        ),
      },
      {
        id: "provider",
        header: t("party-checks.field.provider"),
        cell: (check) => t(`party-checks.provider.${check.provider}`),
      },
      {
        id: "result",
        header: t("party-checks.field.result"),
        filter: {
          kind: "select",
          options: ["valid", "invalid", "unavailable"].map((value) => ({
            value,
            label: t(`party-checks.result.${value}`),
          })),
        },
        cell: (check) => <ResultBadge result={check.result} />,
      },
      { id: "number", header: t("party-checks.field.number"), cell: (check) => check.number ?? "" },
      {
        id: "registerName",
        header: t("party-checks.field.registerName"),
        cell: (check) => check.registerName ?? "",
      },
      {
        id: "checkedAt",
        header: t("party-checks.field.checkedAt"),
        cell: (check) => dateTime(check.checkedAt),
      },
    ],
    [t, dateTime],
  );
  const labels = useLabels();
  return (
    <Page title={t("party-checks.title")}>
      {grid.filtered ? (
        <Toolbar>
          <Button variant="ghost" onClick={grid.clear}>
            {t("party-checks.filter.clear")}
          </Button>
        </Toolbar>
      ) : null}
      {list.problem === undefined ? null : <ProblemAlert problem={list.problem} onRetry={list.reload} />}
      <DataGrid
        columns={columns}
        rows={list.items}
        getRowId={(check) => check.id}
        labels={labels}
        sort={grid.sort}
        onSortChange={grid.onSortChange}
        filters={grid.filters}
        onFiltersChange={grid.onFiltersChange}
        loading={list.loading}
        empty={
          list.problem === undefined ? (
            <EmptyState>{t(grid.filtered ? "party-checks.empty" : "party-checks.list.none")}</EmptyState>
          ) : undefined
        }
      />
      <LoadMore
        hasMore={list.hasMore}
        loading={list.loading}
        onMore={list.more}
        label={t("party-checks.more")}
        loadingLabel={t("shell.loading")}
      />
    </Page>
  );
}
