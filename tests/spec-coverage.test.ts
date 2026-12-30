import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Resource methods are hand-written; src/generated/types.ts is not. A new
// endpoint therefore lands fully typed and completely uncallable, and nothing
// notices. That is how ten bulk-call operations sat unimplemented.
//
// An absence that is on purpose goes in DELIBERATE with a reason. An absence
// without one is the only thing that fails.
const DELIBERATE: Record<string, string> = JSON.parse(
  readFileSync(fileURLToPath(new URL("../scripts/left-out.json", import.meta.url)), "utf8"),
);

const dir = (p: string) => fileURLToPath(new URL(p, import.meta.url));

function specOperations(): string[] {
  const src = readFileSync(dir("../src/generated/types.ts"), "utf8");
  const block = src.slice(src.indexOf("export interface operations {"));
  // Operation names sit at one level of indentation; everything nested under
  // them is deeper, so the indent alone separates them.
  return [...block.matchAll(/^ {4}(\w+): \{$/gm)].map((m) => m[1]);
}

function implementedOperations(): Set<string> {
  const resources = dir("../src/resources/");
  const found = new Set<string>();
  for (const file of readdirSync(resources)) {
    const src = readFileSync(resources + file, "utf8");
    for (const m of src.matchAll(/ResultOf<"(\w+)">/g)) found.add(m[1]);
  }
  return found;
}

describe("spec coverage", () => {
  const operations = specOperations();
  const implemented = implementedOperations();

  it("finds the generated operations", () => {
    expect(operations.length).toBeGreaterThan(50);
  });

  it("has a method or a stated reason for every operation", () => {
    const undeclared = operations.filter(
      (id) => !implemented.has(id) && !(id in DELIBERATE),
    );
    expect(undeclared, `no method for: ${undeclared.join(", ")}`).toEqual([]);
  });

  it("does not excuse an operation that is implemented", () => {
    const stale = Object.keys(DELIBERATE).filter((id) => implemented.has(id));
    expect(stale, `implemented but still listed as deliberate: ${stale.join(", ")}`).toEqual([]);
  });

  it("lets every method send what its operation takes", () => {
    const types = readFileSync(dir("../src/generated/types.ts"), "utf8");
    const operationTypes = types.slice(types.indexOf("export interface operations {"));
    const blockOf = (id: string) => operationTypes.match(new RegExp(`^ {4}${id}: \\{$[\\s\\S]*?^ {4}\\};$`, "m"))![0];
    const methods = readdirSync(dir("../src/resources/"))
      .flatMap((file) => readFileSync(dir("../src/resources/") + file, "utf8").split(/\n {2}\}\n/));
    const cannotSend = [...implemented].flatMap((id) => {
      const method = methods.find((source) => source.includes(`ResultOf<"${id}">`))!;
      const takes = blockOf(id).split("responses:")[0];
      return [
        ...(/^ {12}query\??: (?!never)/m.test(takes) && !/\bquery\b/.test(method) ? [`${id}: query`] : []),
        ...(/requestBody\??: (?!never)/.test(takes) && !/\bbody\b/.test(method) ? [`${id}: body`] : []),
        ...(/^ {12}header\??: \{[^}]*^ {16}(?!"Idempotency-Key"|\/\*|\*)[\w"-]+: /m.test(takes) ? [`${id}: header`] : []),
        ...(/^ {12}cookie\??: (?!never)/m.test(takes) ? [`${id}: cookie`] : []),
        ...(/^ {12}header\??: \{[^}]*"Idempotency-Key"/m.test(takes) && !method.includes("idempotencyKey") ? [`${id}: retry key`] : []),
      ];
    });
    expect(cannotSend).toEqual([]);
  });
});
