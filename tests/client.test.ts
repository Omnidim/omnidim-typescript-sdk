import { readFileSync } from "node:fs";
import { describe, it, expect, vi } from "vitest";
import OmniDimension, { OmniDimensionError } from "../src/index.js";
import { HttpClient } from "../src/http.js";

const pkg = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
) as { version: string };

interface Captured {
  url: string;
  init: RequestInit;
}

/** Build a fake fetch that records the call and returns a canned response. */
function fakeFetch(
  body: unknown,
  init: { status?: number; text?: string } = {},
): { fetch: typeof fetch; calls: Captured[] } {
  const calls: Captured[] = [];
  const status = init.status ?? 200;
  const text = init.text ?? (body === undefined ? "" : JSON.stringify(body));
  const fn = vi.fn(async (url: string | URL | Request, reqInit?: RequestInit) => {
    calls.push({ url: String(url), init: reqInit ?? {} });
    return new Response(text || null, {
      status,
      headers: { "content-type": "application/json" },
    });
  });
  return { fetch: fn as unknown as typeof fetch, calls };
}

function client(fetchImpl: typeof fetch, overrides = {}) {
  return new OmniDimension({ apiKey: "test-api-key-1234", fetch: fetchImpl, ...overrides });
}

describe("construction", () => {
  it("rejects a missing or too-short api key", () => {
    expect(() => new OmniDimension({ apiKey: "" })).toThrow(/API key is required/i);
    expect(() => new OmniDimension({ apiKey: "short" })).toThrow(/API key is required/i);
  });

  it("strips a trailing slash from baseURL", () => {
    const http = new HttpClient({
      apiKey: "test-api-key-1234",
      baseURL: "https://example.com/api/v1/",
      fetch: fakeFetch({}).fetch,
    });
    expect(http.baseURL).toBe("https://example.com/api/v1");
  });

  it("exposes all eight resources", () => {
    const c = client(fakeFetch({}).fetch);
    for (const r of [
      "agents",
      "calls",
      "bulkCalls",
      "knowledgeBase",
      "phoneNumbers",
      "providers",
      "reseller",
      "integrations",
      "workflows",
    ] as const) {
      expect(c[r]).toBeDefined();
    }
  });
});

describe("requests", () => {
  it("sends the bearer auth header and Accept", async () => {
    const { fetch, calls } = fakeFetch({ bots: [] });
    await client(fetch).agents.list();
    const headers = calls[0]!.init.headers as Record<string, string>;
    expect(headers["Authorization"]).toBe("Bearer test-api-key-1234");
    expect(headers["Accept"]).toBe("application/json");
  });

  it("builds a query string and skips undefined values", async () => {
    const { fetch, calls } = fakeFetch({ bots: [] });
    await client(fetch).agents.list({ pageno: 2, pagesize: 50, name: undefined });
    expect(calls[0]!.url).toBe(
      "https://backend.omnidim.io/api/v1/agents?pageno=2&pagesize=50",
    );
  });

  it("repeats array query params", async () => {
    const { fetch, calls } = fakeFetch({});
    const http = new HttpClient({ apiKey: "test-api-key-1234", fetch });
    await http.request("GET", "/x", { query: { tag: ["a", "b"] } });
    expect(calls[0]!.url).toBe("https://backend.omnidim.io/api/v1/x?tag=a&tag=b");
  });

  it("sends a JSON body with Content-Type on POST", async () => {
    const { fetch, calls } = fakeFetch({ id: 1 });
    await client(fetch).calls.dispatch({ agent_id: 1, to_number: "+15551234567" } as never);
    const headers = calls[0]!.init.headers as Record<string, string>;
    expect(calls[0]!.init.method).toBe("POST");
    expect(headers["Content-Type"]).toBe("application/json");
    expect(JSON.parse(calls[0]!.init.body as string)).toEqual({
      agent_id: 1,
      to_number: "+15551234567",
    });
  });

  it("sends an Idempotency-Key header on purchase only when supplied", async () => {
    const { fetch, calls } = fakeFetch({ success: true });
    const body = { region: "US", phone_number: "+15551234567" } as never;
    await client(fetch).phoneNumbers.purchase(body, "9f2c1d40-7a53-4b8e-9b7a-1c2d3e4f5a6b");
    const withKey = calls[0]!.init.headers as Record<string, string>;
    expect(withKey["Idempotency-Key"]).toBe("9f2c1d40-7a53-4b8e-9b7a-1c2d3e4f5a6b");

    await client(fetch).phoneNumbers.purchase(body);
    const withoutKey = calls[1]!.init.headers as Record<string, string>;
    expect(withoutKey["Idempotency-Key"]).toBeUndefined();
  });

  it("sends an Idempotency-Key header on createClonedVoice only when supplied", async () => {
    const { fetch, calls } = fakeFetch({ success: true });
    const body = { name: "Agent voice" } as never;
    await client(fetch).voices.createClonedVoice(body, "9f2c1d40-7a53-4b8e-9b7a-1c2d3e4f5a6b");
    const withKey = calls[0]!.init.headers as Record<string, string>;
    expect(withKey["Idempotency-Key"]).toBe("9f2c1d40-7a53-4b8e-9b7a-1c2d3e4f5a6b");

    await client(fetch).voices.createClonedVoice(body);
    const withoutKey = calls[1]!.init.headers as Record<string, string>;
    expect(withoutKey["Idempotency-Key"]).toBeUndefined();
  });

  it("interpolates path parameters", async () => {
    const { fetch, calls } = fakeFetch({ id: 42 });
    await client(fetch).agents.get(42);
    expect(calls[0]!.url).toBe("https://backend.omnidim.io/api/v1/agents/42");
    expect(calls[0]!.init.method).toBe("GET");
  });

  it("does not attach a body to GET requests", async () => {
    const { fetch, calls } = fakeFetch({});
    await client(fetch).agents.list();
    expect(calls[0]!.init.body).toBeUndefined();
  });

  it("returns parsed JSON", async () => {
    const { fetch } = fakeFetch({ bots: [{ id: 1 }] });
    const result = (await client(fetch).agents.list()) as { bots: unknown[] };
    expect(result.bots).toHaveLength(1);
  });

  it("returns undefined for an empty body", async () => {
    const { fetch } = fakeFetch(undefined, { status: 204, text: "" });
    const result = await client(fetch).agents.delete(1);
    expect(result).toBeUndefined();
  });
});

describe("kyc document upload", () => {
  const PDF = new TextEncoder().encode("%PDF-1.7\nxxxxxxxxxx");

  it("sends multipart and leaves Content-Type to fetch, so the boundary is set", async () => {
    const { fetch, calls } = fakeFetch({ success: true, next_step: "verify-aadhaar" });
    const result = await client(fetch).reseller.uploadKycDocument(
      "upload-pan",
      { user_id: 7, region: "IN", carrier: "carrier-2-new" },
      new Blob([PDF], { type: "application/pdf" }),
      "pan.pdf",
    );
    const { init } = calls[0];
    const headers = init.headers as Record<string, string>;
    expect(headers["Content-Type"]).toBeUndefined();
    expect(init.body).toBeInstanceOf(FormData);
    const form = init.body as FormData;
    expect(form.get("user_id")).toBe("7");
    expect(form.get("region")).toBe("IN");
    expect(form.get("carrier")).toBe("carrier-2-new");
    const file = form.get("document") as File;
    expect(file.name).toBe("pan.pdf");
    expect(new Uint8Array(await file.arrayBuffer())).toEqual(PDF);
    expect(result).toEqual({ success: true, next_step: "verify-aadhaar" });
  });

  it("accepts raw bytes and omits carrier when not given", async () => {
    const { fetch, calls } = fakeFetch({});
    await client(fetch).reseller.uploadKycDocument("upload-gst", { user_id: 7, region: "IN" }, PDF, "gst.pdf");
    const form = calls[0].init.body as FormData;
    expect(form.has("carrier")).toBe(false);
    expect((form.get("document") as File).name).toBe("gst.pdf");
  });

  it("still sends JSON for every other step", async () => {
    const { fetch, calls } = fakeFetch({});
    await client(fetch).reseller.submitKycStep("verify-pan", { user_id: 7, region: "IN" } as never);
    const headers = calls[0].init.headers as Record<string, string>;
    expect(headers["Content-Type"]).toBe("application/json");
    expect(JSON.parse(calls[0].init.body as string)).toEqual({ user_id: 7, region: "IN" });
  });
});

describe("errors", () => {
  it("throws OmniDimensionError with the parsed error message", async () => {
    const { fetch } = fakeFetch(
      { error: "not_found", error_description: "Agent not found" },
      { status: 404 },
    );
    await expect(client(fetch).agents.get(999)).rejects.toMatchObject({
      name: "OmniDimensionError",
      status: 404,
      message: "Agent not found",
    });
  });

  it("falls back to a generic message when no error field is present", async () => {
    const { fetch } = fakeFetch({}, { status: 500 });
    await expect(client(fetch).agents.list()).rejects.toMatchObject({
      status: 500,
      message: "Request failed with status 500",
    });
  });

  it("wraps network failures as status 0", async () => {
    const fetch = vi.fn(async () => {
      throw new Error("ECONNREFUSED");
    }) as unknown as typeof fetch;
    const err = await client(fetch)
      .agents.list()
      .catch((e: unknown) => e);
    expect(err).toBeInstanceOf(OmniDimensionError);
    expect((err as OmniDimensionError).status).toBe(0);
    expect((err as OmniDimensionError).message).toMatch(/Network error/);
  });

  it("times out and reports it", async () => {
    const fetch = vi.fn((_url: string, init?: RequestInit) => {
      return new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () =>
          reject(new DOMException("aborted", "AbortError")),
        );
      });
    }) as unknown as typeof fetch;
    const err = await client(fetch, { timeout: 10 })
      .agents.list()
      .catch((e: unknown) => e);
    expect(err).toBeInstanceOf(OmniDimensionError);
    expect((err as OmniDimensionError).message).toMatch(/timed out/);
  });

  it("keeps the timeout cause when the caller aborts before fetch rejects", async () => {
    const caller = new AbortController();
    const fetch = vi.fn((_url: string, init?: RequestInit) => {
      return new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => {
          caller.abort();
          reject(new DOMException("aborted", "AbortError"));
        }, { once: true });
      });
    }) as unknown as typeof fetch;
    const c = new HttpClient({ apiKey: "test-api-key-1234", fetch, timeout: 5 });
    await expect(c.request("GET", "/agents", { signal: caller.signal })).rejects.toMatchObject({
      name: "OmniDimensionError",
      status: 0,
      message: "Request to GET /agents timed out after 5ms",
    });
  });

  it("recognizes a signal that was aborted before the request started", async () => {
    const caller = new AbortController();
    caller.abort();
    const fetch = vi.fn(async (_url: string, init?: RequestInit) => {
      expect(init?.signal?.aborted).toBe(true);
      throw new DOMException("aborted", "AbortError");
    }) as unknown as typeof fetch;
    const c = new HttpClient({ apiKey: "test-api-key-1234", fetch });
    await expect(c.request("GET", "/agents", { signal: caller.signal })).rejects.toMatchObject({
      name: "OmniDimensionError",
      status: 0,
      message: "Request to GET /agents was aborted",
    });
  });

  it("distinguishes caller abort from request timeout", async () => {
    const fetch = vi.fn((_url: string, init?: RequestInit) => {
      return new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () =>
          reject(new DOMException("aborted", "AbortError")),
        );
      });
    }) as unknown as typeof fetch;
    const abortController = new AbortController();
    const c = new HttpClient({
      apiKey: "test-api-key-1234",
      fetch,
      timeout: 10_000,
    });
    const promise = c.request("GET", "/agents", { signal: abortController.signal })
      .catch((e: unknown) => e);
    abortController.abort();
    const err = await promise;
    expect(err).toBeInstanceOf(OmniDimensionError);
    expect((err as OmniDimensionError).message).toMatch(/was aborted/);
    expect((err as OmniDimensionError).message).not.toMatch(/timed out/);
  });
});

describe("user agent", () => {
  it("identifies the SDK and version on every request", async () => {
    const { fetch, calls } = fakeFetch({});
    await new HttpClient({ apiKey: "test-api-key-1234", fetch }).request("GET", "/agents");
    const headers = calls[0]!.init.headers as Record<string, string>;
    // The backend labels API traffic by this exact name.
    expect(headers["User-Agent"]).toBe(`omnidim-typescript-sdk/${pkg.version}`);
  });

  it("lets defaultHeaders override it", async () => {
    const { fetch, calls } = fakeFetch({});
    await new HttpClient({
      apiKey: "test-api-key-1234",
      fetch,
      defaultHeaders: { "User-Agent": "mine" },
    }).request("GET", "/agents");
    expect((calls[0]!.init.headers as Record<string, string>)["User-Agent"]).toBe("mine");
  });
});

describe("client info headers", () => {
  it("sends language, runtime, OS and arch, and no retry count", async () => {
    const { fetch, calls } = fakeFetch({});
    await new HttpClient({ apiKey: "test-api-key-1234", fetch }).request("GET", "/agents");
    const h = calls[0]!.init.headers as Record<string, string>;
    expect(h["X-OmniDimension-Lang"]).toBe("js");
    expect(h["X-OmniDimension-Runtime"]).toBe("node");
    expect(h["X-OmniDimension-Runtime-Version"]).toBe(process.versions.node);
    expect(h["X-OmniDimension-OS"]).toMatch(/^(linux|darwin|windows)$/);
    expect(h["X-OmniDimension-Arch"]).toMatch(/^(x64|arm64)$/);
    expect(h["X-OmniDimension-Retry-Count"]).toBeUndefined();
  });

  it("lets defaultHeaders override them", async () => {
    const { fetch, calls } = fakeFetch({});
    await new HttpClient({
      apiKey: "test-api-key-1234",
      fetch,
      defaultHeaders: { "X-OmniDimension-Lang": "x" },
    }).request("GET", "/agents");
    expect((calls[0]!.init.headers as Record<string, string>)["X-OmniDimension-Lang"]).toBe("x");
  });
});

describe("request id on errors", () => {
  async function fail(headers: Record<string, string>, body: unknown) {
    const fn = (async () =>
      new Response(JSON.stringify(body), { status: 500, headers })) as unknown as typeof fetch;
    return new HttpClient({ apiKey: "test-api-key-1234", fetch: fn })
      .request("GET", "/agents")
      .then(() => undefined, (e: OmniDimensionError) => e);
  }

  it("reads the X-Request-Id header", async () => {
    const e = (await fail({ "X-Request-Id": "abc" }, { error: "bad" }))!;
    expect(e.requestId).toBe("abc");
    expect(e.message).toContain("(request id: abc)");
  });

  it("reads request_id then ref from the body", async () => {
    expect((await fail({}, { error: "bad", request_id: "r1" }))!.requestId).toBe("r1");
    expect((await fail({}, { error: "bad", ref: "f9" }))!.requestId).toBe("f9");
  });

  it("stays undefined and leaves the message alone when the server sends none", async () => {
    const e = (await fail({}, { error: "bad" }))!;
    expect(e.requestId).toBeUndefined();
    expect(e.message).toBe("bad");
  });
});
