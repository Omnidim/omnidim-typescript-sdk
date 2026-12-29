const RESULT = /ResultOf<"(\w+)">/g;
const RETRY_KEY = "Idempotency-Key";
const HTTP_VERBS = new Set(["get", "post", "put", "patch", "delete"]);

const resolved = (spec, node) => {
  while (node?.$ref) node = node.$ref.slice(2).split("/").reduce((at, key) => at[key], spec);
  return node;
};

function parametersOf(spec, item, operation) {
  const all = [...(item.parameters ?? []), ...(operation.parameters ?? [])]
    .map((parameter) => resolved(spec, parameter))
    .map((parameter) => ({ ...parameter, schema: resolved(spec, parameter.schema) }));
  return [...new Map(all.map((parameter) => [`${parameter.in} ${parameter.name}`, parameter])).values()];
}

export function operationsIn(spec) {
  return Object.entries(spec.paths).flatMap(([path, item]) =>
    Object.entries(item)
      .filter(([verb, operation]) => HTTP_VERBS.has(verb) && operation.operationId)
      .map(([verb, operation]) => ({
        id: operation.operationId,
        verb: verb.toUpperCase(),
        path,
        tag: operation.tags?.[0] ?? "",
        summary: operation.summary,
        body: operation.requestBody && Object.keys(resolved(spec, operation.requestBody).content),
        bodyRequired: resolved(spec, operation.requestBody)?.required === true,
        parameters: parametersOf(spec, item, operation),
      })),
  );
}

const singular = (word) => word.replace(/s$/, "");
const camel = (words) =>
  words.filter(Boolean).map((word, i) => (i ? word[0].toUpperCase() + word.slice(1) : word)).join("");

const wordsOf = (name) => name.split(/(?<=[a-z0-9])(?=[A-Z])/).map((word) => word.toLowerCase());

export function methodName({ id, resource }) {
  const group = new Set(wordsOf(resource).map(singular));
  const words = wordsOf(id);
  const rest = words.filter((word) => !group.has(singular(word)));
  return camel(rest.length ? rest : words);
}

function isArgument(name) {
  if (!/^[a-z]\w*$/i.test(name) || ["body", "query", "idempotencyKey"].includes(name)) return false;
  try {
    return Boolean(new Function(name, '"use strict"'));
  } catch {
    return false;
  }
}

function byHand(operation) {
  try {
    return unusual(operation);
  } catch (error) {
    return `it could not be read (${error.message})`;
  }
}

function unusual({ id, path, summary, body, bodyRequired, parameters }) {
  const named = (place) => parameters.filter((parameter) => parameter.in === place);
  const inUrl = [...path.matchAll(/\{([^}]*)\}/g)].map(([, name]) => name);
  if (!/^[a-z][A-Za-z0-9]*$/.test(id)) return "its id is not a plain name";
  if (!/^[\w/{}.-]+$/.test(path)) return "its path has unusual characters";
  if (!summary || /\*\/|\n/.test(summary)) return "it needs a one-line summary";
  if (`${inUrl.sort()}` !== `${named("path").map(({ name }) => name).sort()}`) return "its path and its path inputs differ";
  const odd = named("path").find(
    ({ name, schema }) => !isArgument(camel(name.split("_"))) || !["string", "integer"].includes(schema?.type),
  );
  if (odd) return `${odd.name} cannot be a plain argument`;
  if (new Set(inUrl.map((name) => camel(name.split("_")))).size < inUrl.length) return "two path inputs share a name";
  if (named("cookie").length) return "it reads a cookie";
  if (named("header").some(({ required }) => required)) return "it requires a header";
  if (body && !bodyRequired && named("query").some(({ required }) => required)) {
    return "its body is optional but a query input is required";
  }
  if (body && !body.includes("application/json")) return `it sends ${body.join(", ")}`;
  const header = parameters.find((parameter) => parameter.in === "header" && parameter.name !== RETRY_KEY);
  return header && `it reads the ${header.name} header`;
}

export function methodSource(name, operation) {
  const { id, verb, path, body, bodyRequired, parameters, summary } = operation;
  const named = (place) => parameters.filter((parameter) => parameter.in === place);
  const inPath = named("path").map(({ name, schema }) => ({
    name,
    argument: camel(name.split("_")),
    isText: schema.type === "string",
  }));
  const url = inPath.reduce((at, { name, argument, isText }) =>
    at.replace(`{${name}}`, `\${${isText ? `encodeURIComponent(${argument})` : argument}}`), path);
  const query = named("query");
  const retryKey = named("header").find(({ name }) => name === RETRY_KEY);
  const headers = `headers: idempotencyKey ? { "${RETRY_KEY}": idempotencyKey } : undefined`;
  const sent = [body && "body", query.length && "query", retryKey && headers].filter(Boolean);
  const args = [
    ...inPath.map(({ argument, isText }) => `${argument}: ${isText ? "string" : "number | string"}`),
    ...(body ? [`body${bodyRequired ? "" : "?"}: BodyOf<"${id}">`] : []),
    ...(query.length ? [`query${query.some(({ required }) => required) ? "" : "?"}: QueryOf<"${id}">`] : []),
    ...(retryKey ? ["idempotencyKey?: string"] : []),
  ];
  const quoted = inPath.length ? `\`${url}\`` : `"${url}"`;
  return [
    `  /** ${summary}. */`,
    `  ${name}(${args.join(", ")}) {`,
    `    return this.http.request<ResultOf<"${id}">>("${verb}", ${quoted}${sent.length ? `, { ${sent.join(", ")} }` : ""});`,
    "  }",
  ].join("\n");
}

function withTypeImports(source) {
  const used = ["BodyOf", "QueryOf", "ResultOf"].filter((type) => source.includes(`${type}<`));
  return source.replace(/import type \{[^}]*\} from "\.\.\/types\.js";/, (line) => {
    const names = line.slice(line.indexOf("{") + 1, line.indexOf("}")).split(",").map((name) => name.trim());
    const missing = used.filter((type) => !names.includes(type));
    return missing.length
      ? `import type { ${[...names, ...missing].filter(Boolean).sort().join(", ")} } from "../types.js";`
      : line;
  });
}

const addToClass = (source, method) =>
  source.replace(/^export class [\s\S]*?(?=\n\}$)/m, (classSoFar) => `${classSoFar}\n\n${method}`);

export function addMissingMethods(spec, files, leftOut) {
  const operations = operationsIn(spec);
  const tagOf = new Map(operations.map(({ id, tag }) => [id, tag]));
  const fileOf = new Map();
  const written = new Set();
  for (const [file, source] of Object.entries(files)) {
    for (const [, id] of source.matchAll(RESULT)) {
      written.add(id);
      fileOf.set(tagOf.get(id), file);
    }
  }
  const updated = { ...files };
  const added = [];
  const skipped = [];
  for (const operation of operations) {
    const { id, tag } = operation;
    if (written.has(id) || leftOut.includes(id)) continue;
    const file = fileOf.get(tag);
    const resource = file?.replace(/\.ts$/, "");
    const name = file && methodName({ id, resource });
    const reason = file
      ? byHand(operation) ||
        (new RegExp(`^  (async )?${name}\\(`, "m").test(updated[file]) && `${file} already has ${name}`)
      : `no resource holds the "${tag}" section yet`;
    if (reason) {
      skipped.push(`${id}: write it by hand, ${reason}`);
      continue;
    }
    updated[file] = withTypeImports(addToClass(updated[file], methodSource(name, operation)));
    added.push(`${resource}.${name}`);
  }
  return { files: updated, added, skipped };
}
