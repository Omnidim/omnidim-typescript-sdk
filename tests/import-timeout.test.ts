import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import OmniDimension from "../src/index.js";

const RINGCENTRAL = {
  provider: "ringcentral",
  phone_number: "+12025550123",
  ringcentral: { authorization_id: "803000000001", password: "pw", outbound_proxy: "sip60.ringcentral.com:5090" },
} as const;

const neverAnswers = ((_url: unknown, init?: RequestInit) =>
  new Promise((_resolve, reject) => {
    init?.signal?.addEventListener("abort", () => reject(new Error("aborted")));
  })) as unknown as typeof fetch;

async function importOutcomeAfter(ms: number, timeout?: number) {
  const client = new OmniDimension({ apiKey: "test-api-key-1234", fetch: neverAnswers, timeout });
  let outcome = "waiting";
  client.phoneNumbers.importNumber(RINGCENTRAL).catch((err: Error) => {
    outcome = err.message;
  });
  await vi.advanceTimersByTimeAsync(ms);
  return outcome;
}

describe("importNumber timeout", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it("still waits for a slow provider after 89 seconds", async () => {
    expect(await importOutcomeAfter(89_000)).toBe("waiting");
  });

  it("gives up after 90 seconds", async () => {
    expect(await importOutcomeAfter(90_000)).toMatch(/timed out after 90000ms/);
  });

  it("keeps a timeout the caller set", async () => {
    expect(await importOutcomeAfter(5_000, 5_000)).toMatch(/timed out after 5000ms/);
  });
});

describe("timeout of every other call", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it("gives up after 60 seconds", async () => {
    const client = new OmniDimension({ apiKey: "test-api-key-1234", fetch: neverAnswers });
    const outcome = expect(client.agents.list()).rejects.toThrow(/timed out after 60000ms/);
    await vi.advanceTimersByTimeAsync(60_000);
    await outcome;
  });
});
