import type { HttpClient } from "../http.js";
import type { BodyOf, QueryOf, ResultOf } from "../types.js";

export class Agents {
  constructor(private readonly http: HttpClient) {}

  /** List agents for the authenticated user, with pagination. */
  list(query?: QueryOf<"listAgents">) {
    return this.http.request<ResultOf<"listAgents">>("GET", "/agents", { query });
  }

  /** Create a new agent. */
  create(body: BodyOf<"createAgent">, idempotencyKey?: string) {
    return this.http.request<ResultOf<"createAgent">>("POST", "/agents/create", {
      body,
      headers: typeof idempotencyKey === "string" ? { "Idempotency-Key": idempotencyKey } : undefined,
    });
  }

  /** Retrieve a single agent by id. */
  get(agentId: number | string, query?: QueryOf<"getAgent">) {
    return this.http.request<ResultOf<"getAgent">>("GET", `/agents/${agentId}`, { query });
  }

  /** Update an agent's configuration. */
  update(agentId: number | string, body: BodyOf<"updateAgent">) {
    return this.http.request<ResultOf<"updateAgent">>("PUT", `/agents/${agentId}`, { body });
  }

  /** Delete an agent. */
  delete(agentId: number | string, query?: QueryOf<"deleteAgent">) {
    return this.http.request<ResultOf<"deleteAgent">>("DELETE", `/agents/${agentId}`, { query });
  }

  /** List an agent's saved config versions, newest first. */
  listVersions(agentId: number | string, query?: QueryOf<"listAgentVersions">) {
    return this.http.request<ResultOf<"listAgentVersions">>(
      "GET",
      `/agents/${agentId}/versions`,
      { query },
    );
  }

  /** Save the agent's current configuration as a named version. */
  saveVersion(agentId: number | string, body: BodyOf<"createAgentVersion">) {
    return this.http.request<ResultOf<"createAgentVersion">>(
      "POST",
      `/agents/${agentId}/versions`,
      { body },
    );
  }

  /**
   * What changed for a version. By default compares with the previous version
   * (what changed in it); pass `against: "current"` for what restoring it would
   * change, or a version number to compare with that version.
   */
  diffVersion(
    agentId: number | string,
    versionNumber: number | string,
    query?: QueryOf<"diffAgentVersion">,
  ) {
    return this.http.request<ResultOf<"diffAgentVersion">>(
      "GET",
      `/agents/${agentId}/versions/${versionNumber}/diff`,
      { query },
    );
  }

  /** Restore a version onto the live agent (saves the current state first). */
  restoreVersion(agentId: number | string, versionNumber: number | string, body?: BodyOf<"restoreAgentVersion">) {
    return this.http.request<ResultOf<"restoreAgentVersion">>(
      "POST",
      `/agents/${agentId}/versions/${versionNumber}/restore`,
      { body },
    );
  }

  /** Rename a version (name/note only). */
  renameVersion(
    agentId: number | string,
    versionNumber: number | string,
    body: BodyOf<"renameAgentVersion">,
  ) {
    return this.http.request<ResultOf<"renameAgentVersion">>(
      "PATCH",
      `/agents/${agentId}/versions/${versionNumber}`,
      { body },
    );
  }

  /** Delete a saved version. */
  deleteVersion(agentId: number | string, versionNumber: number | string, query?: QueryOf<"deleteAgentVersion">) {
    return this.http.request<ResultOf<"deleteAgentVersion">>(
      "DELETE",
      `/agents/${agentId}/versions/${versionNumber}`,
      { query },
    );
  }

  /** List the post-call actions of an agent. */
  listPostCallActions(agentId: number | string, query?: QueryOf<"listPostCallActions">) {
    return this.http.request<ResultOf<"listPostCallActions">>(
      "GET",
      `/agents/${agentId}/post-call-actions`,
      { query },
    );
  }

  /** Add a post-call action to an agent. Pass an idempotency key to make a retry safe. */
  addPostCallAction(
    agentId: number | string,
    body: BodyOf<"addPostCallAction">,
    idempotencyKey?: string,
  ) {
    return this.http.request<ResultOf<"addPostCallAction">>(
      "POST",
      `/agents/${agentId}/post-call-actions`,
      { body, headers: idempotencyKey ? { "Idempotency-Key": idempotencyKey } : undefined },
    );
  }

  /** Update a post-call action. */
  updatePostCallAction(
    agentId: number | string,
    actionId: number | string,
    body: BodyOf<"updatePostCallAction">,
  ) {
    return this.http.request<ResultOf<"updatePostCallAction">>(
      "PATCH",
      `/agents/${agentId}/post-call-actions/${actionId}`,
      { body },
    );
  }

  /** Delete a post-call action. */
  deletePostCallAction(
    agentId: number | string,
    actionId: number | string,
    query?: QueryOf<"deletePostCallAction">,
  ) {
    return this.http.request<ResultOf<"deletePostCallAction">>(
      "DELETE",
      `/agents/${agentId}/post-call-actions/${actionId}`,
      { query },
    );
  }

  publish(agentId: number | string, body?: BodyOf<"publishAgent">) {
    return this.http.request<ResultOf<"publishAgent">>("POST", `/agents/${agentId}/publish`, { body });
  }

  unpublish(agentId: number | string, body?: BodyOf<"unpublishAgent">) {
    return this.http.request<ResultOf<"unpublishAgent">>("POST", `/agents/${agentId}/unpublish`, { body });
  }

  publishVersion(agentId: number | string, versionNumber: number | string, body?: BodyOf<"publishAgentVersion">) {
    return this.http.request<ResultOf<"publishAgentVersion">>("POST", `/agents/${agentId}/versions/${versionNumber}/publish`, { body });
  }

  createDemoLink(agentId: number | string, body: BodyOf<"createAgentDemoLink">) {
    return this.http.request<ResultOf<"createAgentDemoLink">>("POST", `/agents/${agentId}/demo_links`, { body });
  }
}
