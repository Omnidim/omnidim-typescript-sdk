import { HttpClient, type ClientOptions } from "./http.js";
import { Account } from "./resources/account.js";
import { Agents } from "./resources/agents.js";
import { Calls } from "./resources/calls.js";
import { BulkCalls } from "./resources/bulkCalls.js";
import { KnowledgeBase } from "./resources/knowledgeBase.js";
import { PhoneNumbers } from "./resources/phoneNumbers.js";
import { Providers } from "./resources/providers.js";
import { Reseller } from "./resources/reseller.js";
import { Voices } from "./resources/voices.js";
import { Workflows } from "./resources/workflows.js";
import { Integrations } from "./resources/integrations.js";
import { WhatsApp } from "./resources/whatsapp.js";
import { Chat } from "./resources/chat.js";
import { CallerMemory } from "./resources/callerMemory.js";

export { OmniDimensionError } from "./errors.js";
export type { ClientOptions } from "./http.js";
export * from "./types.js";
export type {
  AccountBalance,
  AccountBalanceAmount,
  AccountPlan,
  AccountConcurrency,
  AccountAutoRecharge,
} from "./resources/account.js";
export type {
  Integration,
  IntegrationHeader,
  IntegrationParam,
  CustomApiIntegrationInput,
  CalIntegrationInput,
  IntegrationListResponse,
  IntegrationMutationResponse,
} from "./resources/integrations.js";
export type { KycDocumentFields } from "./resources/reseller.js";

/**
 * The OmniDimension API client.
 *
 * ```ts
 * import OmniDimension from "@omnidim-ai/sdk";
 *
 * const client = new OmniDimension({ apiKey: process.env.OMNIDIM_API_KEY! });
 * const { bots } = await client.agents.list();
 * ```
 */
export class OmniDimension {
  readonly account: Account;
  readonly agents: Agents;
  readonly calls: Calls;
  readonly bulkCalls: BulkCalls;
  readonly knowledgeBase: KnowledgeBase;
  readonly phoneNumbers: PhoneNumbers;
  readonly providers: Providers;
  readonly reseller: Reseller;
  readonly voices: Voices;
  readonly integrations: Integrations;
  readonly workflows: Workflows;
  readonly whatsapp: WhatsApp;
  readonly chat: Chat;
  readonly callerMemory: CallerMemory;

  constructor(options: ClientOptions) {
    const http = new HttpClient(options);
    this.account = new Account(http);
    this.agents = new Agents(http);
    this.calls = new Calls(http);
    this.bulkCalls = new BulkCalls(http);
    this.knowledgeBase = new KnowledgeBase(http);
    this.phoneNumbers = new PhoneNumbers(http);
    this.providers = new Providers(http);
    this.reseller = new Reseller(http);
    this.voices = new Voices(http);
    this.integrations = new Integrations(http);
    this.workflows = new Workflows(http);
    this.whatsapp = new WhatsApp(http);
    this.chat = new Chat(http);
    this.callerMemory = new CallerMemory(http);
  }
}

export default OmniDimension;
