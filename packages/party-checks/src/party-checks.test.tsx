// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { createAccess, createModuleRegistry } from "@eolent/core";
import { AccessProvider } from "@eolent/core/react";
import { I18nProvider, createTranslator, shellMessages } from "@eolent/shell";
import type { ReactNode } from "react";
import type { PartyChecksClient } from "./api.ts";
import {
  PartyChecksClientProvider,
  PartyChecksPage,
  partyChecksCompanySection,
  partyChecksMessages,
  partyChecksModule,
} from "./index.ts";

afterEach(cleanup);

interface Call {
  readonly method: string;
  readonly path: string;
  readonly options: Record<string, unknown> | undefined;
}

const check = {
  id: "k1",
  companyId: "c1",
  companyName: "Example Trading",
  provider: "ares",
  number: "12345678",
  checkedAt: "2026-12-10T09:00:00Z",
  result: "valid",
  registerName: "Example Trading s.r.o.",
  registerAddress: "Vzorova 1, 602 00 Brno",
  error: null,
  createdAt: "2026-12-10T09:00:00Z",
};

/** A client that answers from a table of `METHOD path` to a function, and records every call. */
function fakeClient(answers: Record<string, () => unknown>): { client: PartyChecksClient; calls: Call[] } {
  const calls: Call[] = [];
  const on =
    (method: string) =>
    (path: string, options?: Record<string, unknown>): Promise<unknown> => {
      calls.push({ method, path, options });
      const answer = answers[`${method} ${path}`];
      return answer === undefined
        ? Promise.reject(new Error(`unexpected ${method} ${path}`))
        : Promise.resolve(answer());
    };
  return { client: { get: on("GET"), post: on("POST") } as unknown as PartyChecksClient, calls };
}

function Wrapper(props: {
  readonly client: PartyChecksClient;
  readonly permissions: readonly string[];
  readonly children: ReactNode;
}): ReactNode {
  const translator = createTranslator({
    culture: "en",
    messages: partyChecksMessages.en ?? {},
    fallback: shellMessages,
  });
  return (
    <I18nProvider translator={translator}>
      <AccessProvider access={createAccess({ tenantId: "t", permissions: props.permissions, features: {} })}>
        <PartyChecksClientProvider client={props.client}>{props.children}</PartyChecksClientProvider>
      </AccessProvider>
    </I18nProvider>
  );
}

const read = "PartyChecks.Checks.Read";
const run = "PartyChecks.Checks.Run";
const companyPath = "/api/v1/companies/{companyId}/party-checks";

describe("the module", () => {
  it("registers its page and menu entry for who may read checks", () => {
    const registry = createModuleRegistry();
    registry.register(partyChecksModule());
    const access = createAccess({ tenantId: "t", permissions: [read], features: {} });
    expect(registry.routes(access).map((route) => route.path)).toEqual(["/party-checks"]);
    expect(registry.menu(access).map((item) => item.label)).toEqual(["party-checks.menu.checks"]);
    const none = createAccess({ tenantId: "t", permissions: [], features: {} });
    expect(registry.routes(none)).toEqual([]);
    expect(partyChecksCompanySection.permission).toBe(read);
  });
});

describe("the section of the company screen", () => {
  const Section = partyChecksCompanySection.component;

  // R2
  it("shows the newest result per register, with the name and address the register returned", async () => {
    const { client, calls } = fakeClient({
      [`GET ${companyPath}`]: () => ({ items: [check], providers: ["ares"] }),
    });
    render(
      <Wrapper client={client} permissions={[read]}>
        <Section companyId="c1" version="v1" />
      </Wrapper>,
    );
    expect(await screen.findByText("ARES (Czech business register)")).toBeTruthy();
    expect(screen.getByText("Valid")).toBeTruthy();
    expect(screen.getByText("Example Trading s.r.o.")).toBeTruthy();
    expect(screen.getByText("Vzorova 1, 602 00 Brno")).toBeTruthy();
    expect(calls[0]?.options).toMatchObject({ path: { companyId: "c1" } });
    // Without the permission to run there is no button.
    expect(screen.queryByRole("button", { name: "Check now" })).toBeNull();
  });

  // W3
  it("checks now with an idempotency key and reads again", async () => {
    let items: unknown[] = [];
    const { client, calls } = fakeClient({
      [`GET ${companyPath}`]: () => ({ items, providers: ["ares"] }),
      [`POST ${companyPath}`]: () => {
        items = [{ ...check, result: "unavailable" }];
        return { items, providers: ["ares"] };
      },
    });
    render(
      <Wrapper client={client} permissions={[read, run]}>
        <Section companyId="c1" version="v1" />
      </Wrapper>,
    );
    expect(await screen.findByText("This company has not been checked yet.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Check now" }));
    expect(await screen.findByText("No answer")).toBeTruthy();
    expect(screen.getByText(/it is asked again later/)).toBeTruthy();
    const post = calls.find((call) => call.method === "POST");
    expect(post?.options).toMatchObject({ path: { companyId: "c1" } });
    expect((post?.options as { headers: Record<string, string> }).headers["Idempotency-Key"]).toBeTruthy();
  });

  it("says why nothing can be checked and disables the button", async () => {
    const { client } = fakeClient({ [`GET ${companyPath}`]: () => ({ items: [], providers: [] }) });
    render(
      <Wrapper client={client} permissions={[read, run]}>
        <Section companyId="c1" version="v1" />
      </Wrapper>,
    );
    expect(await screen.findByText(/There is nothing to check now/)).toBeTruthy();
    expect(screen.getByRole<HTMLButtonElement>("button", { name: "Check now" }).disabled).toBe(true);
  });
});

describe("the list of checks", () => {
  // R3
  it("lists the checks, links the company and filters by the result", async () => {
    const { client, calls } = fakeClient({
      "GET /api/v1/party-checks": () => ({
        items: [check, { ...check, id: "k2", companyName: null, result: "invalid" }],
        nextCursor: null,
      }),
    });
    render(
      <Wrapper client={client} permissions={[read]}>
        <PartyChecksPage />
      </Wrapper>,
    );
    const link = await screen.findByRole("link", { name: "Example Trading" });
    expect(link.getAttribute("href")).toBe("/companies/c1");
    expect(screen.getByRole("link", { name: "Erased company" })).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Filter by Result"), { target: { value: "invalid" } });
    await waitFor(() => {
      expect(calls.at(-1)?.options).toMatchObject({ filter: { result: "invalid" } });
    });
  });
});
