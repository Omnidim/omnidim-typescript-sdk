import { describe, expect, it, vi } from "vitest";
import OmniDimension from "../src/index.js";

const BODY = { sent: "body" };
const QUERY = { sent: "query" };

type Method = (...input: unknown[]) => Promise<unknown>;
type Client = Record<string, Record<string, Method>>;

const cases: [string, (c: Client) => Promise<unknown>, typeof BODY | undefined, typeof QUERY | undefined][] = [
  ["agents.get", (c) => c.agents.get(7, QUERY), undefined, QUERY],
  ["agents.delete", (c) => c.agents.delete(7, QUERY), undefined, QUERY],
  ["agents.restoreVersion", (c) => c.agents.restoreVersion(7, 7, BODY), BODY, undefined],
  ["bulkCalls.get", (c) => c.bulkCalls.get(7, QUERY), undefined, QUERY],
  ["bulkCalls.start", (c) => c.bulkCalls.start(7, BODY), BODY, undefined],
  ["calls.getLog", (c) => c.calls.getLog(7, QUERY), undefined, QUERY],
  ["knowledgeBase.list", (c) => c.knowledgeBase.list(QUERY), undefined, QUERY],
  ["integrations.removeFromAgent", (c) => c.integrations.removeFromAgent(7, 7, QUERY), undefined, QUERY],
  ["agents.publish", (c) => c.agents.publish(7, BODY), BODY, undefined],
  ["agents.unpublish", (c) => c.agents.unpublish(7, BODY), BODY, undefined],
  ["agents.publishVersion", (c) => c.agents.publishVersion(7, 7, BODY), BODY, undefined],
  ["agents.createDemoLink", (c) => c.agents.createDemoLink(7, BODY), BODY, undefined],
  ["calls.getEvents", (c) => c.calls.getEvents(7, QUERY), undefined, QUERY],
  ["bulkCalls.cancelRetries", (c) => c.bulkCalls.cancelRetries(7, BODY), BODY, undefined],
  ["bulkCalls.updateAutoRetry", (c) => c.bulkCalls.updateAutoRetry(7, BODY), BODY, undefined],
  ["bulkCalls.updateReportVariables", (c) => c.bulkCalls.updateReportVariables(7, BODY), BODY, undefined],
  ["integrations.get", (c) => c.integrations.get(7, QUERY), undefined, QUERY],
  ["integrations.listCalendlyEventTypes", (c) => c.integrations.listCalendlyEventTypes(7, QUERY), undefined, QUERY],
  ["integrations.updateCalendly", (c) => c.integrations.updateCalendly(7, BODY, QUERY), BODY, QUERY],
  ["integrations.updateCustomApi", (c) => c.integrations.updateCustomApi(7, BODY), BODY, undefined],
  ["phoneNumbers.importNumber", (c) => c.phoneNumbers.importNumber(BODY), BODY, undefined],
  ["phoneNumbers.listReleased", (c) => c.phoneNumbers.listReleased(QUERY), undefined, QUERY],
  ["reseller.setMarkup", (c) => c.reseller.setMarkup(BODY), BODY, undefined],
  ["reseller.removeMarkup", (c) => c.reseller.removeMarkup(BODY), BODY, undefined],
  ["account.getPlanAndAddons", (c) => c.account.getPlanAndAddons(QUERY), undefined, QUERY],
  ["account.getBalanceHistory", (c) => c.account.getBalanceHistory(QUERY), undefined, QUERY],
  ["account.listPayments", (c) => c.account.listPayments(QUERY), undefined, QUERY],
  ["account.listSupportCases", (c) => c.account.listSupportCases(QUERY), undefined, QUERY],
  ["workflows.listExecutions", (c) => c.workflows.listExecutions(7, QUERY), undefined, QUERY],
  ["workflows.cancelExecutions", (c) => c.workflows.cancelExecutions(7, BODY), BODY, undefined],
  ["whatsapp.createTemplate", (c) => c.whatsapp.createTemplate(7, BODY), BODY, undefined],
  ["whatsapp.updateNumberSettings", (c) => c.whatsapp.updateNumberSettings(7, BODY), BODY, undefined],
  ["whatsapp.registerNumber", (c) => c.whatsapp.registerNumber(7, BODY), BODY, undefined],
  ["whatsapp.blockContacts", (c) => c.whatsapp.blockContacts(7, BODY), BODY, undefined],
  ["whatsapp.unblockContacts", (c) => c.whatsapp.unblockContacts(7, BODY), BODY, undefined],
  ["whatsapp.getNumberInsights", (c) => c.whatsapp.getNumberInsights(7, QUERY), undefined, QUERY],
  ["chat.createSession", (c) => c.chat.createSession(BODY), BODY, undefined],
  ["chat.sendMessage", (c) => c.chat.sendMessage(7, BODY), BODY, undefined],
  ["callerMemory.listCallers", (c) => c.callerMemory.listCallers(QUERY), undefined, QUERY],
  ["callerMemory.getCaller", (c) => c.callerMemory.getCaller(7, QUERY), undefined, QUERY],
];

describe("a method passed straight to map keeps its old request", () => {
  it.each([
    ["agents.create", (c: Client) => [BODY, BODY].map(c.agents.create, c.agents), BODY],
    ["bulkCalls.create", (c: Client) => [BODY, BODY].map(c.bulkCalls.create, c.bulkCalls), BODY],
    ["bulkCalls.start", (c: Client) => [7, 7].map(c.bulkCalls.start, c.bulkCalls), undefined],
    ["agents.get", (c: Client) => [7, 7].map(c.agents.get, c.agents), undefined],
  ] as const)("%s ignores the list index", async (_name, call, body) => {
    const fetch = vi.fn(async (_url: string, _init?: RequestInit) => new Response("{}", { status: 200 }));
    const client = new OmniDimension({ apiKey: "test-api-key-1234", fetch: fetch as unknown as typeof globalThis.fetch });
    await Promise.all(call(client as unknown as Client));
    for (const [url, init] of fetch.mock.calls) {
      expect(new Headers(init?.headers).has("Idempotency-Key")).toBe(false);
      expect(init?.body ? JSON.parse(init.body as string) : undefined).toEqual(body);
      expect(new URL(url).search).toBe("");
    }
  });
});

describe("every method sends what it is given", () => {
  it.each(cases)("%s", async (_name, call, body, query) => {
    const fetch = vi.fn(async (_url: string, _init?: RequestInit) => new Response("{}", { status: 200 }));
    const client = new OmniDimension({ apiKey: "test-api-key-1234", fetch: fetch as unknown as typeof globalThis.fetch });
    await call(client as unknown as Client);
    const [url, init] = fetch.mock.calls[0]!;
    const sentBody = init?.body ? JSON.parse(init.body as string) : undefined;
    const sentQuery = Object.fromEntries(new URL(url).searchParams);
    expect({ body: sentBody, query: sentQuery }).toEqual({ body, query: query ?? {} });
  });
});
