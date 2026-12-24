import type { HttpClient } from "../http.js";
import type { BodyOf, ResultOf } from "../types.js";

export class Chat {
  constructor(private readonly http: HttpClient) {}

  createSession(body: BodyOf<"createChatSession">) {
    return this.http.request<ResultOf<"createChatSession">>("POST", "/chat/sessions/create", { body });
  }

  sendMessage(sessionId: number | string, body: BodyOf<"sendChatMessage">) {
    return this.http.request<ResultOf<"sendChatMessage">>("POST", `/chat/sessions/${sessionId}/message`, { body });
  }

  endSession(sessionId: number | string) {
    return this.http.request<ResultOf<"endChatSession">>("POST", `/chat/sessions/${sessionId}/end`);
  }

  getSession(sessionId: number | string) {
    return this.http.request<ResultOf<"getChatSession">>("GET", `/chat/sessions/${sessionId}`);
  }
}
