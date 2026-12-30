# OmniDimension TypeScript SDK

Official JavaScript and TypeScript SDK for the [OmniDimension](https://omnidim.io) voice-AI REST API. Build voice AI agents, dispatch calls, run bulk call campaigns, build workflows, and manage knowledge bases, phone numbers, and WhatsApp from Node.js.

## Install

```bash
npm install @omnidim-ai/sdk
```

Requires Node.js 20 or later. This is a server-side SDK; do not ship your API key to a browser.

## Let your coding assistant read the docs

Docs MCP lets a coding assistant search the OmniDimension docs and API reference and find the right API call. It needs no sign-in.

```bash
claude mcp add --transport http omnidim-docs https://docs.omnidim.io/mcp --scope user
```

For every other client, see the [Docs MCP guide](https://docs.omnidim.io/docs/mcp/docs-server).

## Quick start

```ts
import OmniDimension from "@omnidim-ai/sdk";

const client = new OmniDimension({ apiKey: process.env.OMNIDIM_API_KEY! });

const agents = await client.agents.list({ pagesize: 10 });

const call = await client.calls.dispatch({
  agent_id: 123,
  to_number: "+15551234567",
});
```

Get an API key at [omnidim.io/api-management](https://omnidim.io/api-management).

## Resources

The client exposes one accessor per API area:

| Accessor | Covers |
|---|---|
| `client.account` | Wallet balance, minutes remaining, plan and add-ons, balance history, payments, referrals, support cases, public prices |
| `client.agents` | List, create, get, update, delete agents; save, list, diff, restore, rename, and delete version history |
| `client.calls` | Dispatch outbound calls, list and read call logs |
| `client.bulkCalls` | Create and manage bulk-call campaigns, live status |
| `client.knowledgeBase` | Upload, list, attach, detach, delete knowledge files |
| `client.phoneNumbers` | List numbers, attach, detach, import from any provider, list released numbers |
| `client.providers` | List LLM, voice, STT, TTS providers; voice details; providers you can import a number from |
| `client.integrations` | List, create (custom API, Cal.com), attach to and detach from agents |
| `client.voices` | Create, list, update, and delete cloned voices; read and regenerate voice samples |
| `client.workflows` | List, create, edit, validate, publish, activate, test workflows; read executions |
| `client.whatsapp` | WhatsApp numbers, templates, conversations, messages, and calling |
| `client.chat` | Text chat sessions with an agent |
| `client.callerMemory` | What agents remember about each caller |
| `client.reseller` | Partner operations (requires partner-level credentials) |

Every method returns a promise that resolves to the parsed JSON response, typed from the spec.

### Checking credit before you dial

```ts
const wallet = await client.account.balance();
console.log(wallet.balance.amount, wallet.balance.currency);
console.log(wallet.estimated_minutes_remaining, "minutes left");

if (!wallet.plan.is_usage_based && wallet.balance.amount <= 0) {
  throw new Error("Out of credit. Top up before dialing.");
}
```

Check `plan.is_usage_based` before treating a zero balance as a stop
condition: such an organization keeps placing calls and is metered to its
payment method instead. The API key's user needs Billing access in the
organization.

## Error handling

Non-2xx responses and network failures throw `OmniDimensionError`:

```ts
import { OmniDimensionError } from "@omnidim-ai/sdk";

try {
  await client.agents.get(999);
} catch (err) {
  if (err instanceof OmniDimensionError) {
    console.error(err.status, err.message, err.body);
  }
}
```

`status` is the HTTP status code (0 for network or timeout errors). `body` is the parsed error payload when present.

## Configuration

```ts
new OmniDimension({
  apiKey: "...",
  baseURL: "https://backend.omnidim.io/api/v1", // override the API host
  timeout: 60000,                                // per-request timeout in ms, 90000 for importNumber
  fetch: customFetch,                            // custom fetch implementation
  defaultHeaders: { "X-My-Header": "value" },    // headers on every request
});
```

## What the SDK sends

Every request carries these headers so we can see which SDK versions and platforms use the API. They name no machine, user or path. Pass `defaultHeaders` to override any of them.

| Header | Meaning | Example |
|---|---|---|
| `User-Agent` | SDK name and version | `omnidim-typescript-sdk/<version>` |
| `X-OmniDimension-Lang` | SDK language | `js` |
| `X-OmniDimension-Runtime` | JavaScript runtime | `node`, `bun`, `deno` |
| `X-OmniDimension-Runtime-Version` | Runtime version | `20.11.1` |
| `X-OmniDimension-OS` | Operating system | `linux`, `darwin`, `windows` |
| `X-OmniDimension-Arch` | CPU type | `x64`, `arm64` |

When the server sends a request id, `OmniDimensionError.requestId` holds it and the error message ends with `(request id: ...)`. Quote it when you contact support.

## Types

Schema types are exported for use in your own code:

```ts
import type { Agent, AccountBalance, Call, Voice, AgentVersion } from "@omnidim-ai/sdk";
```

## Links

- TypeScript SDK guide: [docs.omnidim.io/docs/sdks/typescript](https://docs.omnidim.io/docs/sdks/typescript)
- API reference: [docs.omnidim.io/docs/api-reference](https://docs.omnidim.io/docs/api-reference)
- OpenAPI spec: [docs.omnidim.io/openapi.yaml](https://docs.omnidim.io/openapi.yaml)
- Issues: [github.com/Omnidim/omnidim-typescript-sdk/issues](https://github.com/Omnidim/omnidim-typescript-sdk/issues)

## Support

- Ask in [our Discord](https://discord.gg/kdjzykMTHJ), where engineers from the team answer build questions.
- Bugs and feature requests: [open an issue](https://github.com/Omnidim/omnidim-typescript-sdk/issues).
- Account or billing: [support@omnidim.io](mailto:support@omnidim.io).

## License

[MIT](LICENSE)
