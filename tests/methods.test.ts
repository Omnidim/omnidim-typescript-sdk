import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { addMissingMethods, methodName } from "../scripts/methods.mjs";

const RESOURCES = fileURLToPath(new URL("../src/resources/", import.meta.url));
const CALLER_MEMORY = readFileSync(`${RESOURCES}callerMemory.ts`, "utf8");

const json = { "application/json": {} };
const noteId = { name: "note_id", in: "path", required: true, schema: { type: "integer" } };
const listed = { operationId: "listMemoryCallers", tags: ["Caller memory"], summary: "List callers" };
const fresh = {
  operationId: "updateMemoryNote",
  tags: ["Caller memory"],
  summary: "Change a note",
  parameters: [{ name: "note_id", in: "path", required: true, schema: { type: "integer" } }],
  requestBody: { required: true, content: { "application/json": {} } },
};
const specWith = (operation: object) => ({
  paths: { "/caller_memory/callers": { get: listed }, "/caller_memory/notes/{note_id}": { put: operation } },
});
const add = (operation: object, leftOut: string[] = []) =>
  addMissingMethods(specWith(operation), { "callerMemory.ts": CALLER_MEMORY }, leftOut);

describe("methods for new operations", () => {
  it("writes the method the way the others are written", () => {
    const { files, added, skipped } = add(fresh);
    expect({ added, skipped }).toEqual({ added: ["callerMemory.updateNote"], skipped: [] });
    expect(files["callerMemory.ts"]).toContain(`
  /** Change a note. */
  updateNote(noteId: number | string, body: BodyOf<"updateMemoryNote">) {
    return this.http.request<ResultOf<"updateMemoryNote">>("PUT", \`/caller_memory/notes/\${noteId}\`, { body });
  }
}
`);
    expect(files["callerMemory.ts"]).toContain('import type { BodyOf, QueryOf, ResultOf } from "../types.js";');
  });

  it("writes inside the class when the file ends with something else", () => {
    const { files } = addMissingMethods(
      specWith(fresh),
      { "callerMemory.ts": `${CALLER_MEMORY}\nexport interface Extra {\n  id: number;\n}\n` },
      [],
    );
    const [inClass, after] = files["callerMemory.ts"].split("export interface Extra");
    expect(inClass).toContain("updateNote(noteId");
    expect(after).toBe(" {\n  id: number;\n}\n");
  });

  it("escapes a text id, keeps an optional body optional and takes a safe-retry key", () => {
    const { files } = add({
      ...fresh,
      parameters: [
        { name: "note_id", in: "path", required: true, schema: { type: "string" } },
        { name: "Idempotency-Key", in: "header" },
      ],
      requestBody: { required: false, content: { "application/json": {} } },
    });
    expect(files["callerMemory.ts"]).toContain(`
  updateNote(noteId: string, body?: BodyOf<"updateMemoryNote">, idempotencyKey?: string) {
    return this.http.request<ResultOf<"updateMemoryNote">>("PUT", \`/caller_memory/notes/\${encodeURIComponent(noteId)}\`, { body, headers: idempotencyKey ? { "Idempotency-Key": idempotencyKey } : undefined });
  }
`);
  });

  it("follows references and lets an operation replace a shared input", () => {
    const spec = {
      paths: {
        "/caller_memory/callers": { get: listed },
        "/caller_memory/notes/{note_id}": {
          parameters: [noteId],
          put: {
            ...fresh,
            parameters: [{ ...noteId, schema: { $ref: "#/components/schemas/NoteName" } }],
            requestBody: { $ref: "#/components/requestBodies/Note" },
          },
        },
      },
      components: {
        schemas: { NoteName: { type: "string" } },
        requestBodies: { Note: { required: true, content: json } },
      },
    };
    const { files } = addMissingMethods(spec, { "callerMemory.ts": CALLER_MEMORY }, []);
    expect(files["callerMemory.ts"]).toContain('updateNote(noteId: string, body: BodyOf<"updateMemoryNote">) {');
    expect(files["callerMemory.ts"]).toContain("${encodeURIComponent(noteId)}`, { body });");
  });

  it("asks for a hand-written method when two path inputs would share a name", () => {
    const twice = ["note_id", "noteId"].map((name) => ({ ...noteId, name }));
    const spec = {
      paths: {
        "/caller_memory/callers": { get: listed },
        "/caller_memory/notes/{note_id}/{noteId}": { put: { ...fresh, parameters: twice } },
      },
    };
    const { added, skipped } = addMissingMethods(spec, { "callerMemory.ts": CALLER_MEMORY }, []);
    expect({ added, reason: skipped.join() }).toEqual({ added: [], reason: expect.stringContaining("share a name") });
  });

  it("drops only the words the resource already says", () => {
    for (const [resource, id, name] of [
      ["reseller", "setResellerMarkup", "setMarkup"],
      ["chat", "createChatSession", "createSession"],
      ["bulkCalls", "listBulkCallNumbers", "listNumbers"],
      ["agents", "listAgents", "list"],
    ]) {
      expect(methodName({ id, resource })).toBe(name);
    }
  });

  it("changes nothing the second time", () => {
    const { files } = add(fresh);
    const again = addMissingMethods(specWith(fresh), files, []);
    expect(again.files).toEqual(files);
    expect(again.added).toEqual([]);
  });

  it("leaves out an operation we left out on purpose", () => {
    expect(add(fresh, ["updateMemoryNote"])).toMatchObject({ added: [], skipped: [] });
  });

  it("never writes a second method with the same name", () => {
    const { files } = add(fresh);
    const clash = addMissingMethods(specWith({ ...fresh, operationId: "updateCallerNote" }), files, []);
    expect(clash.files).toEqual(files);
    expect(clash.skipped.join()).toContain("already has updateNote");
  });

  it("asks for a hand-written method when the usual one would be wrong", () => {
    for (const [change, reason] of [
      [{ requestBody: { content: { "multipart/form-data": {} } } }, "multipart/form-data"],
      [{ parameters: [noteId, { name: "X-Mode", in: "header" }] }, "X-Mode"],
      [{ tags: ["Contacts"] }, "Contacts"],
      [{ tags: undefined }, "section"],
      [{ operationId: 'x">(), evil()' }, "plain name"],
      [{ summary: "*/ evil() /*" }, "summary"],
      [{ parameters: [] }, "path inputs differ"],
      [{ parameters: [{ ...noteId, schema: { type: "object" } }] }, "note_id"],
      [{ parameters: [noteId, { name: "mode", in: "cookie" }] }, "cookie"],
      [{ parameters: [noteId, { name: "Idempotency-Key", in: "header", required: true }] }, "requires a header"],
      [{ parameters: [noteId, { name: "mode", in: "query", required: true }], requestBody: { content: json } }, "optional"],
    ] as const) {
      const { files, added, skipped } = add({ ...fresh, ...change });
      expect(files["callerMemory.ts"]).toBe(CALLER_MEMORY);
      expect(added).toEqual([]);
      expect(skipped.join()).toContain(reason);
    }
  });
});
