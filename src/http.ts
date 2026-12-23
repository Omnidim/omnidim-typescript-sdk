import { readFileSync } from "node:fs";
import { OmniDimensionError } from "./errors.js";

// package.json sits one level above both src/ and build/.
const { version: SDK_VERSION } = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
) as { version: string };

// Computed once. Only language, runtime, OS and CPU type: nothing that names the machine or user.
const runtime = process.versions.bun
  ? { name: "bun", version: process.versions.bun }
  : process.versions.deno
    ? { name: "deno", version: process.versions.deno }
    : { name: "node", version: process.versions.node };
const CLIENT_INFO: Record<string, string> = {
  "X-OmniDimension-Lang": "js",
  "X-OmniDimension-Runtime": runtime.name,
  "X-OmniDimension-Runtime-Version": runtime.version,
  "X-OmniDimension-OS": process.platform === "win32" ? "windows" : process.platform,
  "X-OmniDimension-Arch": process.arch,
};

export const DEFAULT_BASE_URL = "https://backend.omnidim.io/api/v1";

export interface ClientOptions {
  /** Your OmniDimension API key. Get one at https://omnidim.io/api-management */
  apiKey: string;
  /** Override the API base URL. Defaults to production. */
  baseURL?: string;
  /** Custom fetch implementation. Defaults to the global `fetch`. */
  fetch?: typeof fetch;
  /** Per-request timeout in milliseconds. Defaults to 60000. */
  timeout?: number;
  /** Headers added to every request. */
  defaultHeaders?: Record<string, string>;
}

export interface RequestOptions {
  query?: Record<string, unknown> | undefined;
  body?: unknown;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

function buildQuery(query: Record<string, unknown> | undefined): string {
  if (!query) return "";
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      for (const item of value) params.append(key, String(item));
    } else {
      params.append(key, String(value));
    }
  }
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export class HttpClient {
  readonly baseURL: string;
  private readonly apiKey: string;
  private readonly fetchImpl: typeof fetch;
  private readonly timeout: number;
  private readonly defaultHeaders: Record<string, string>;

  constructor(options: ClientOptions) {
    const apiKey = options.apiKey?.trim();
    if (!apiKey || apiKey.length < 8) {
      throw new Error(
        "An OmniDimension API key is required. Get one at https://omnidim.io/api-management",
      );
    }
    const fetchImpl = options.fetch ?? globalThis.fetch;
    if (typeof fetchImpl !== "function") {
      throw new Error(
        "No global fetch found. Use Node 20+ or pass a `fetch` implementation.",
      );
    }
    this.apiKey = apiKey;
    // Strip trailing slashes without a backtracking regex (`/\/+$/` is
    // polynomial on long all-slash inputs; this scan is linear).
    const rawBase = options.baseURL ?? DEFAULT_BASE_URL;
    let baseEnd = rawBase.length;
    while (baseEnd > 0 && rawBase[baseEnd - 1] === "/") baseEnd--;
    this.baseURL = rawBase.slice(0, baseEnd);
    this.fetchImpl = fetchImpl;
    this.timeout = options.timeout ?? 60_000;
    this.defaultHeaders = options.defaultHeaders ?? {};
  }

  async request<T>(
    method: HttpMethod,
    path: string,
    options: RequestOptions = {},
  ): Promise<T> {
    const url = this.baseURL + path + buildQuery(options.query);
    const headers: Record<string, string> = {
      Authorization: `Bearer ${this.apiKey}`,
      Accept: "application/json",
      // nginx logs count API traffic by SDK and version from this header.
      "User-Agent": `omnidim-typescript-sdk/${SDK_VERSION}`,
      ...CLIENT_INFO,
      ...this.defaultHeaders,
      ...options.headers,
    };

    const hasBody = options.body !== undefined && method !== "GET";
    // A FormData body goes as multipart. fetch writes its Content-Type with the
    // boundary, so setting one here would break the body.
    const isForm = options.body instanceof FormData;
    if (hasBody && !isForm) headers["Content-Type"] = "application/json";

    const controller = new AbortController();
    // Remember the first abort cause, even if the other signal fires before fetch rejects.
    let callerAborted = false;
    const onAbort = () => {
      if (controller.signal.aborted) return;
      callerAborted = true;
      controller.abort();
    };
    if (options.signal) {
      if (options.signal.aborted) onAbort();
      else options.signal.addEventListener("abort", onAbort, { once: true });
    }
    const timer = setTimeout(() => controller.abort(), this.timeout);

    let response: Response;
    try {
      response = await this.fetchImpl(url, {
        method,
        headers,
        body: !hasBody ? undefined : isForm ? (options.body as FormData) : JSON.stringify(options.body),
        signal: controller.signal,
      });
    } catch (err) {
      const timedOut = controller.signal.aborted && !callerAborted;
      throw new OmniDimensionError(
        0,
        callerAborted
          ? `Request to ${method} ${path} was aborted`
          : timedOut
            ? `Request to ${method} ${path} timed out after ${this.timeout}ms`
            : `Network error on ${method} ${path}: ${(err as Error).message}`,
      );
    } finally {
      clearTimeout(timer);
      options.signal?.removeEventListener("abort", onAbort);
    }

    const text = await response.text();
    let parsed: unknown = undefined;
    if (text) {
      try {
        parsed = JSON.parse(text);
      } catch {
        parsed = text;
      }
    }

    if (!response.ok) {
      throw new OmniDimensionError(
        response.status,
        extractErrorMessage(parsed, response),
        parsed,
        extractRequestId(parsed, response),
      );
    }

    return parsed as T;
  }
}

function extractRequestId(body: unknown, response: Response): string | undefined {
  const record = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const id = response.headers.get("X-Request-Id") ?? record["request_id"] ?? record["ref"];
  return typeof id === "string" && id ? id : undefined;
}

function extractErrorMessage(body: unknown, response: Response): string {
  if (body && typeof body === "object") {
    const record = body as Record<string, unknown>;
    const candidate =
      record["error_description"] ?? record["error"] ?? record["detail"] ?? record["message"];
    if (typeof candidate === "string" && candidate) return candidate;
  }
  if (typeof body === "string" && body) return body;
  return `Request failed with status ${response.status}`;
}
