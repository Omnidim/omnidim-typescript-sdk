import type { HttpClient } from "../http.js";
import type { QueryOf, ResultOf } from "../types.js";

export class CallerMemory {
  constructor(private readonly http: HttpClient) {}

  listCallers(query?: QueryOf<"listMemoryCallers">) {
    return this.http.request<ResultOf<"listMemoryCallers">>("GET", "/caller_memory/callers", { query });
  }

  getCaller(callerId: number | string, query?: QueryOf<"getMemoryCaller">) {
    return this.http.request<ResultOf<"getMemoryCaller">>("GET", `/caller_memory/callers/${callerId}`, { query });
  }
}
