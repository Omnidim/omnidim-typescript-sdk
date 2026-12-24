/**
 * This file is auto-generated from the OmniDimension OpenAPI spec.
 * Do not make direct changes to the file. Run `npm run regen` to refresh.
 */

export interface paths {
    "/sessions/create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create session
         * @description Create a short-lived voice session and get a `ws_url` for one conversation.
         *
         *     This is step 1 of 2. Creating the session starts no audio. The client then
         *     connects to `ws_url` over WebSocket to talk.
         *
         *     Call this endpoint from your server with your API key. Return only `ws_url`
         *     to your client, and never the API key. The `ws_url` is single-use and
         *     expires, so it is safe to hand to your client. For how to connect and talk,
         *     see "Connect the client and talk" below the request details.
         */
        post: operations["createSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chat/sessions/create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create chat session
         * @description Open a text chat with an agent and get its greeting. Then send messages
         *     with Send chat message, and call End chat session when you are done.
         *     A session with no message for 30 minutes ends on its own.
         *
         *     Call this from your server: your API key must never reach a browser
         *     or app. [Add a chat agent to any website or app](/docs/chat-api)
         *     walks through the whole flow.
         *
         *     A `live` chat is for your customers:
         *
         *     - talks to the agent as you last published it;
         *     - runs the agent's tools for real (`tool_results` is refused). Its end
         *       call and transfer tools end the chat; a transfer reports the number
         *       in `transferred_to` and connects nobody, so route the customer
         *       yourself;
         *     - is listed under the `API-Chat` channel in Call Logs;
         *     - runs post-call analysis and the agent's post-call actions
         *       (webhooks, email, connected apps), as a call does.
         *
         *     A `test` chat (the default) is for checking an agent:
         *
         *     - talks to the agent as you last edited it, so you can fix the agent
         *       and test again before you publish;
         *     - never runs the agent's tools. Each tool returns what you set in
         *       `tool_results`, or `{"status": "ok", "data": {}}` when you set
         *       nothing. The end call and transfer tools still run, so you see the
         *       agent end or transfer the chat;
         *     - is listed under the `MCP-Test` channel, apart from your real chats;
         *     - runs post-call analysis to extract variables, and sends nothing to
         *       your webhooks, email or connected apps;
         *
         *     Each agent reply is billed as a chat message, paid from your balance
         *     before the agent answers (see [Chat API](/docs/chat-api#cost)). A
         *     balance too low for one more reply is refused with
         *     `insufficient_balance`. A session ends after 100 agent replies.
         *
         *     A test chat's response also has a `briefing`: the agent's tools with
         *     their exact names and parameters (key `tool_results` by these names),
         *     and the dynamic variables its prompt expects, with the ones you did not
         *     pass in `custom_variables`.
         *
         *     To test an agent well, play one caller goal per chat. Judge the agent
         *     on the tools it called and their arguments (`tool_calls`) and on the
         *     final record, not only on what it said.
         */
        post: operations["createChatSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chat/sessions/{session_id}/message": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Send chat message
         * @description Send one message as the customer and get the agent's reply, plus the
         *     tools it called on this turn with their arguments and results.
         *
         *     The agent can close the chat itself, as on a call: with its end call
         *     tool (`end_call`) when the conversation is done, or its transfer tool
         *     (`transfer_call`) when the customer must go to a person, in which case
         *     it tells them the number. The response then has `status: ended`,
         *     `ended_by`, `transferred_to` and the whole `transcript`. The chat is
         *     already saved: show the reply and stop. Both tools follow the agent's
         *     own end call and transfer settings.
         *
         *     In a test chat, `tool_results` here applies to this turn only, on top
         *     of the ones set when the session was created; use it to make a tool
         *     fail on one turn. A live chat refuses `tool_results`.
         */
        post: operations["sendChatMessage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chat/sessions/{session_id}/end": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * End chat session
         * @description Save the chat and start post-call analysis (and, in a live chat, the
         *     agent's post-call actions). Ending a chat twice is harmless. A session
         *     with no message for 30 minutes is ended for you. Then call Get chat session until `analysis_status` is
         *     `done` to read the full record.
         */
        post: operations["endChatSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chat/sessions/{session_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get chat session
         * @description The session's state and, once it has ended, its full record in the
         *     same shape as Get call log: transcript, per-turn tool calls and
         *     timings, extracted variables, summary and sentiment. Analysis takes a
         *     few seconds after the end; poll until `analysis_status` is `done`.
         */
        get: operations["getChatSession"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/agents": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List agents
         * @description Retrieve all agents for the authenticated user with pagination support.
         */
        get: operations["listAgents"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/agents/create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create agent
         * @description Create an agent from a name and a context. Every other setting is optional.
         *
         *     Optional settings: transcriber, model, voice, web search, transfer,
         *     end-call conditions, post-call actions (email, webhook, Omni CRM, Cloud
         *     WhatsApp, or a workflow), ambient background track, initial ringing
         *     sound and multilingual support.
         *
         *     Leave out `model`, `transcriber` and `voice` to get your organization's
         *     defaults, which always work. To pick one, use the LLM, STT or TTS provider
         *     list: it shows only the models your organization can use. Any other model is
         *     refused, and the error names the default to use.
         *
         *     > **Voicemail detection is turned on per account.** If it is off for yours, ask OmniDimension support to turn it on before you configure the `voicemail` object.
         */
        post: operations["createAgent"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/agents/{agent_id}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        /**
         * Get agent
         * @description Get one agent by ID.
         *
         *     The response includes `can_publish`: whether [version
         *     history](/docs/api-reference/agents/listAgentVersions) is on for the agent's
         *     organization.
         *
         *     The response uses stored field names, such as `context_title` and
         *     `voice_external_id`. `updateAgent` takes the names in its own request
         *     body instead, such as `context_breakdown[].title` and `voice.voice_id`.
         */
        get: operations["getAgent"];
        /**
         * Update agent
         * @description Update an agent. Send only the fields you want to change.
         *
         *     `post_call_actions` replaces the agent's email, webhook, Omni CRM, Cloud WhatsApp and workflow actions as one set, but only if you send at least one of those types. Google Sheets, Slack, Salesforce, HubSpot and Zoho Bigin actions are replaced only when you send their key. Other actions are kept. If a sent action gives a variable key a new prompt, kept actions with the same key take that prompt too. To change one action alone, use `/agents/{agent_id}/post-call-actions`.
         *
         *     > **Voicemail detection is turned on per account.** If it is off for yours, ask OmniDimension support to turn it on before you configure the `voicemail` object.
         */
        put: operations["updateAgent"];
        post?: never;
        /**
         * Delete agent
         * @description Permanently delete an agent.
         */
        delete: operations["deleteAgent"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/agents/{agent_id}/post-call-actions": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        /**
         * List post-call actions
         * @description List every post-call action on the agent, each with its own `id`.
         */
        get: operations["listPostCallActions"];
        put?: never;
        /**
         * Add a post-call action
         * @description Add one post-call action to an agent.
         *
         *     The agent's other actions stay as they are. Send an `Idempotency-Key` header
         *     to retry safely: the same key and body return the action the first request
         *     added.
         */
        post: operations["addPostCallAction"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/agents/{agent_id}/post-call-actions/{action_id}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
                /** @description The ID of the post-call action. */
                action_id: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete a post-call action
         * @description Remove one post-call action from the agent. The agent's other actions are not changed.
         */
        delete: operations["deletePostCallAction"];
        options?: never;
        head?: never;
        /**
         * Update a post-call action
         * @description Change fields of one post-call action. Fields you don't send keep their value. The `type` cannot change.
         */
        patch: operations["updatePostCallAction"];
        trace?: never;
    };
    "/integrations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List integrations
         * @description List your workspace integrations, with each one's `id` and
         *     `integration_type`.
         *
         *     Stored credentials (tokens, secrets, passwords, API keys, and the values of
         *     a custom API's headers and parameters) are never returned. They read
         *     `********`. When you create an integration, send the real values: `********`
         *     is refused. Accounts that sign in with OAuth (Google Sheets, Slack, HubSpot,
         *     Salesforce, Zoho Bigin) are connected in the dashboard.
         *
         *     Without parameters it returns every integration, oldest first, with all
         *     fields. To find one in a long list, filter by `integration_type` or
         *     `name`, pass `order=newest` to see the latest connected first, page with
         *     `pageno` and `pagesize`, and pass `response_format=concise` to get only
         *     `id`, `name`, `integration_type`, `user_name` and `organization_id`. Then
         *     read the one you picked with Get an integration.
         */
        get: operations["listIntegrations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/integrations/{integration_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get an integration
         * @description Read one of your integrations by id, with all its fields. Stored
         *     credentials read `********`, as in List integrations.
         */
        get: operations["getIntegration"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/integrations/{integration_id}/calendly-event-types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List Calendly event types
         * @description The active event types of a Calendly integration's account, read live from
         *     Calendly: name, length, booking link and the questions Calendly asks the
         *     invitee. `current_event_type_uri` is the one the agent books today. To book
         *     another, pass its `uri` to Update Calendly integration.
         */
        get: operations["listCalendlyEventTypes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/integrations/calendly/{integration_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Update Calendly integration
         * @description Choose which Calendly event type the agent books, by its `uri` from List
         *     Calendly event types. Only the person who connected the integration can
         *     change it.
         */
        patch: operations["updateCalendlyIntegration"];
        trace?: never;
    };
    "/integrations/custom-api": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create a custom API integration
         * @description Save a call to your own HTTP endpoint as an integration.
         *
         *     Attach it to an agent with `attachAgentIntegration`. The agent calls the
         *     endpoint during a call when the conversation needs it, then uses the
         *     response in its reply. The agent fills parameters marked `isLLMGenerated`
         *     from the conversation.
         */
        post: operations["createCustomApiIntegration"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/integrations/custom-api/{integration_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Edit a custom API integration
         * @description Change a custom API integration. Only the fields you send change; agents it
         *     is attached to use the new settings on their next call. Header values come
         *     back hidden as `********` from listings: send the real value or leave
         *     `headers` out. Only the person who created the integration can edit it.
         */
        patch: operations["updateCustomApiIntegration"];
        trace?: never;
    };
    "/integrations/cal": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create a Cal.com integration
         * @description Connect a Cal.com event type as an integration.
         *
         *     Attach it to an agent with `attachAgentIntegration`. The agent can then
         *     check availability and book meetings during a call.
         */
        post: operations["createCalIntegration"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/agents/{agent_id}/integrations": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        /**
         * List an agent's integrations
         * @description List the integrations attached to the agent. Stored credentials read `********`.
         */
        get: operations["listAgentIntegrations"];
        put?: never;
        /**
         * Attach an integration to an agent
         * @description Attach an integration to an agent.
         *
         *     The agent can use it on its next call. Integrations already attached stay as
         *     they are.
         */
        post: operations["attachAgentIntegration"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/agents/{agent_id}/integrations/{integration_id}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
                /** @description The ID of the integration to detach. */
                integration_id: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Detach an integration from an agent
         * @description Remove the integration from the agent. The integration itself is kept and stays available to attach again.
         */
        delete: operations["detachAgentIntegration"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/agents/{agent_id}/versions": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        /**
         * List agent versions
         * @description List an agent's saved versions, newest first. Includes manual (named) versions and system backups taken before a restore. Nothing is saved automatically.
         */
        get: operations["listAgentVersions"];
        put?: never;
        /**
         * Save an agent version
         * @description Save the agent's current configuration as a named version.
         */
        post: operations["createAgentVersion"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/agents/{agent_id}/versions/{version_number}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
                /** @description The version number, as returned in `version_number` from the list or save endpoints. */
                version_number: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete an agent version
         * @description Delete a saved version.
         */
        delete: operations["deleteAgentVersion"];
        options?: never;
        head?: never;
        /**
         * Rename an agent version
         * @description Rename a saved version or edit its note. Version history is immutable otherwise; only the name and note can change.
         */
        patch: operations["renameAgentVersion"];
        trace?: never;
    };
    "/agents/{agent_id}/versions/{version_number}/diff": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
                /** @description The version number, as returned in `version_number` from the list or save endpoints. */
                version_number: number;
            };
            cookie?: never;
        };
        /**
         * Diff an agent version
         * @description Get a record-level diff for one agent version.
         *
         *     By default it compares this version with the one before it. Use
         *     `against=current` to compare with the live config, which shows what
         *     restoring this version would change. Use `against=<number>` to compare with
         *     another version.
         */
        get: operations["diffAgentVersion"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/agents/{agent_id}/publish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Publish an agent
         * @description Publish the agent's current setup. It is saved as a version and callers
         *     hear exactly that version until the next publish; later edits wait for it.
         *     Needs agent versioning on your plan.
         */
        post: operations["publishAgent"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/agents/{agent_id}/unpublish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Unpublish an agent
         * @description Stop serving a published version. Every edit is live again at once.
         */
        post: operations["unpublishAgent"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/agents/{agent_id}/versions/{version_number}/publish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Publish an agent version
         * @description Put one saved version live. Callers hear it until the next publish. Your
         *     working draft is not touched.
         */
        post: operations["publishAgentVersion"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/agents/{agent_id}/demo_links": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create a demo link for an agent
         * @description Make a public page where anyone with the link can talk to the agent, the
         *     dashboard's Share Demo. Share `page_url`. Only for your organization's own agents.
         */
        post: operations["createAgentDemoLink"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/agents/{agent_id}/versions/{version_number}/restore": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
                /** @description The version number, as returned in `version_number` from the list or save endpoints. */
                version_number: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Restore an agent version
         * @description Restore a version onto the live agent.
         *
         *     Your current setup is saved first as a backup version, so restoring is
         *     undoable. Configuration comes back. Knowledge files or integrations deleted
         *     since this version was saved can't be re-linked. They are reported in
         *     `skipped`.
         */
        post: operations["restoreAgentVersion"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/dispatch": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Dispatch call
         * @description Start a call to a phone number with an agent.
         *
         *     The phone number must include a country code with a leading plus.
         */
        post: operations["dispatchCall"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List call logs
         * @description Retrieve call logs with pagination and optional filtering.
         *
         *     With `summary=day`, returns per-day counts for one agent instead of
         *     call rows: how calls were started, how many were dialed with their own
         *     post-call actions, what each delivery channel did, how fast the agent
         *     replied, and how many calls had words ignored, a cut-off or a fallback.
         *     The same reply and call numbers come per agent version. Use it to
         *     compare a good day or version with a bad one before reading single calls.
         *     `agentid`, `date_from` and `date_to` are required, for at most 31 days
         *     and 20,000 calls. A range that is too large or too slow returns `400`
         *     asking for fewer days. One summary runs per account at a time: a
         *     second one returns `429` with `Retry-After`.
         */
        get: operations["listCallLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/logs/{call_log_id}/events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get call events
         * @description What happened on one call, step by step: what the caller and the agent
         *     said, how long the agent took to reply, the tools it ran, transfers,
         *     voicemail, language switches, interruptions, errors, and how the call
         *     ended.
         *
         *     Use it to find out why a call went the way it did: why it hung up, why
         *     a transfer failed, or where the agent was slow.
         *
         *     For a transfer, read `transfer`: `dialed` is the numbers the carrier
         *     was given, `status` says whether anyone answered (`answered`,
         *     `not_answered`, `caller_hung_up`, `not_started`, `unknown`), and
         *     `fail_reason` is the carrier's reason. `end_reason: transferred` only
         *     means the call was handed off, not that it was answered.
         *
         *     Calls older than 30 days have no timeline. For those,
         *     `timeline_available` is `false` and `turns` holds the transcript only.
         */
        get: operations["getCallEvents"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/logs/{call_log_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get call log
         * @description Detailed information about a specific call (duration, status, transcript, sentiment, extracted variables, and `post_call_override`: the post-call actions it was dialed with, which replace the agent's own for that call). For a transferred call, read `transfer` to see which numbers were dialed and whether anyone answered (`transfer.status`).
         */
        get: operations["getCallLog"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Fetch bulk calls
         * @description List bulk-call campaigns with pagination and optional status filter.
         */
        get: operations["fetchBulkCalls"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create bulk call
         * @description Create a bulk-call campaign.
         *
         *     Only `name`, `phone_number_id` and a `contact_list` are needed to dial a
         *     list now. Every other field adds one behavior: drafts, rotation, filtering,
         *     scheduling, retries or dynamic feeding.
         *
         *     The guide below the field reference shows each behavior with a working
         *     request, every refusal message with its fix, and the endpoints that operate
         *     a running campaign.
         */
        post: operations["createBulkCall"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/{campaign_id}/add_contact": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Add contact to dynamic campaign
         * @description Push one contact into a dynamic bulk-call campaign.
         *
         *     Dynamic campaigns are created from the dashboard (Bulk Call > Create New
         *     Campaign > Dynamic Campaign) and wait for contacts. Use this webhook to feed
         *     them from a CRM, form or automation platform. The contact is queued at once.
         *     The campaign calls it as soon as it is within operating hours.
         */
        post: operations["addBulkCallContact"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/{bulk_call_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Bulk call details
         * @description Get detailed information about a bulk-call campaign.
         */
        get: operations["getBulkCall"];
        /**
         * Bulk call actions
         * @description Pause, resume, or reschedule a running campaign.
         */
        put: operations["bulkCallActions"];
        post?: never;
        /**
         * Cancel bulk call
         * @description Cancel a scheduled bulk-call campaign. A campaign that is already running, or is still a draft, is refused.
         */
        delete: operations["cancelBulkCall"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/{bulk_call_id}/lines": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Bulk call results
         * @description List per-contact results for a campaign.
         *
         *     Each row has what happened on the call, the variables you sent, and
         *     `call.recording_id`.
         *
         *     ## Paging
         *
         *     Call with no `cursor`. Then pass back the `next_cursor` you were given until
         *     it is `null`. Rows come oldest first. `pagesize` defaults to 30 and goes up
         *     to 150. Cursors are opaque, so never build one. No contact is skipped or
         *     returned twice, even while the campaign dials.
         *
         *     ```
         *     cursor = None
         *     while True:
         *         page = GET /lines?pagesize=150&cursor={cursor}
         *         handle(page["records"])
         *         cursor = page["next_cursor"]
         *         if not cursor: break
         *     ```
         *
         *     ## Transcripts are not in the row
         *
         *     Transcripts reach 212 KB, so rows carry only `call.recording_id`. Fetch the
         *     transcript from `GET /calls/logs/{recording_id}`.
         */
        get: operations["listBulkCallLines"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/{bulk_call_id}/numbers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List rotation pool
         * @description The campaign's number pool, and which number is dialing right now.
         *
         *     `calls_this_cycle` is what `fixed_count` rotation compares against, so
         *     it is the field to watch for the next rotation. `calls_dispatched` is
         *     the number's lifetime total across every cycle.
         */
        get: operations["listBulkCallNumbers"];
        put?: never;
        /**
         * Add number to rotation pool
         * @description Add one of your numbers to the campaign's rotation pool.
         *
         *     It works while the campaign runs, so use it to bring in a fresh number when
         *     healthy ones run low.
         *
         *     The number must be yours and not already in the pool. It may have any agent
         *     of its own: the campaign's agent makes the calls, and the number's agent
         *     still answers people who call it back. A number with no agent at all gets
         *     this campaign's agent attached as its inbound agent.
         */
        post: operations["addBulkCallNumber"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/{bulk_call_id}/numbers/{assignment_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Pause or resume a pool number
         * @description Stop or resume dialing from one number in the pool.
         *
         *     Pause a number that goes bad mid-campaign. Dialing moves to the next number,
         *     and the paused number keeps its history and counters. You cannot pause the
         *     last active number of a running campaign.
         *
         *     Send the state you want, not a toggle, so a retry is harmless.
         *
         *     `assignment_id` is the number's id **within this campaign's pool**, from List rotation pool. It is not the `phone_number_id`.
         */
        put: operations["setBulkCallNumberActive"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/{campaign_id}/add_contacts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Add contacts in bulk
         * @description Add up to 1000 contacts to a campaign in one request.
         *
         *     This is the batch form of Add contact to dynamic campaign. Prefer it
         *     whenever you have more than a handful of contacts.
         *
         *     Repeated numbers are kept, not merged. The same number with different
         *     variables is called twice.
         *
         *     Rows that fail validation are reported in `rejected`, and the rest are still
         *     added. A row missing a column that the campaign's `call_conditions` need is
         *     also rejected. The condition values are not evaluated on this route.
         */
        post: operations["addBulkCallContacts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/{bulk_call_id}/start": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Start a draft campaign
         * @description Start a campaign that was created with `save_as_draft: true`.
         *
         *     Drafts let you build a campaign over several requests: create it, add
         *     contacts in batches, set the number pool, set concurrency, then start
         *     when everything is in place. A campaign that is already running,
         *     scheduled, or finished cannot be started.
         */
        post: operations["startBulkCall"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/{bulk_call_id}/concurrency": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Change concurrency
         * @description Change how many calls the campaign places at once, even while it runs.
         *
         *     Raise it to finish sooner. Lower it if your team cannot keep up with
         *     transfers or fewer calls are answered. The ceiling is your account's
         *     concurrency limit.
         */
        put: operations["setBulkCallConcurrency"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/{bulk_call_id}/rotation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Change rotation settings
         * @description Change how a campaign uses its number pool.
         *
         *     Send only the fields you want to change. At least one field is required.
         *
         *     It works while the status is `draft`, `scheduled`, `in_progress`, `waiting`,
         *     `paused`, `auto_paused` or `retry_scheduled`. Any other status is refused
         *     with `Cannot edit rotation for status: <status>`. To change which numbers
         *     are in the pool, use the numbers endpoints.
         */
        put: operations["setBulkCallRotation"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/{bulk_call_id}/cancel_retries": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Cancel scheduled retries
         * @description Cancel every retry waiting for its scheduled time. Due, queued retries still dial.
         */
        post: operations["cancelBulkCallRetries"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/{bulk_call_id}/auto_retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Change a campaign's auto retry
         * @description Change auto retry after the campaign was created, with the same rules as
         *     `createBulkCall`'s `retry_config`. Send `retry_steps`. The deprecated
         *     `auto_retry_schedule`, `retry_schedule_days` and `retry_schedule_hours`,
         *     with `retry_limit`, are still accepted without it. The change is logged
         *     in the campaign's history.
         */
        put: operations["updateBulkCallAutoRetry"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/{bulk_call_id}/report_variables": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Set a campaign's report variables
         * @description Choose which extracted variables the campaign report counts, as free text
         *     or as a fixed set of values. Replaces the whole list; send `[]` to clear it.
         */
        put: operations["updateBulkCallReportVariables"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/{bulk_call_id}/manual_retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Retry contacts that did not connect
         * @description Re-queue contacts that did not connect, without a new campaign.
         *
         *     Use it after a campaign finishes with more no-answers than expected, or when
         *     the cause was on your side. Retried contacts keep their original variables.
         *
         *     The retry is refused in these cases:
         *
         *     - The status is not `completed`. The error is `Cannot retry calls. Current status: <status>`.
         *     - Auto retry is on and some contacts are still `Pending` or `In Progress`. The error is `Cannot retry while calls are still in progress and auto retry is enabled`.
         *     - A value in `failure_reasons` is not an allowed status. The error is `Invalid failure reason(s)` and lists the allowed values.
         *     - No contact matches. The error is `No failed calls found to retry matching criteria`.
         *
         *     Each contact is retried from its latest call only. With
         *     `skip_known_invalid_numbers` on, contacts whose last call ended with the
         *     carrier saying the number does not exist are skipped. Connected calls with
         *     no conversation are not retried.
         */
        post: operations["retryBulkCall"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/calls/bulk_call/{bulk_call_id}/daily-time-control": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Set calling hours
         * @description Limit a campaign to a daily calling window in its timezone.
         *
         *     Outside the window the campaign holds, then resumes the next day.
         */
        put: operations["setBulkCallDailyTimeControl"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/bulk-call/{bulk_call_id}/live-status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Bulk call live status
         * @description Real-time status of a running bulk-call campaign.
         */
        get: operations["getBulkCallLiveStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/knowledge_base/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List knowledge base files
         * @description List all knowledge-base files for the authenticated user.
         */
        get: operations["listKnowledgeBaseFiles"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/knowledge_base/can_upload": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Check file upload capability
         * @description Check whether a file can be uploaded based on size and type.
         */
        post: operations["canUploadFile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/knowledge_base/create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Upload file to knowledge base
         * @description Upload a PDF file. The file content must be Base64 encoded.
         */
        post: operations["uploadKnowledgeBaseFile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/knowledge_base/attach": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Attach files to agent
         * @description Attach multiple knowledge-base files to an agent.
         */
        post: operations["attachKnowledgeBaseFiles"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/knowledge_base/detach": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Detach files from agent
         * @description Detach multiple knowledge-base files from an agent.
         */
        post: operations["detachKnowledgeBaseFiles"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/knowledge_base/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Delete file from knowledge base
         * @description Permanently delete a file. Removes it from any attached agents. Cannot be undone.
         */
        post: operations["deleteKnowledgeBaseFile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/phone_number/list": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List phone numbers
         * @description Retrieve the phone numbers on your account, whether you bought them
         *     from the OmniDimension number shop or imported your own.
         *
         *     Each number has `channels`: `voice`, `whatsapp` or both. Numbers
         *     connected only for WhatsApp are left out unless you pass
         *     `include_whatsapp_only=true`. Ids are shared with List WhatsApp
         *     numbers: the same number has the same id in both lists.
         */
        get: operations["listPhoneNumbers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/phone_number/released": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List released phone numbers
         * @description Phone numbers your organization lost in the last days, newest first,
         *     and why: the renewal failed because your balance did not cover it,
         *     auto renew was off when the paid period ended, or it was released on
         *     request. Use it when a number is missing from List phone numbers.
         */
        get: operations["listReleasedPhoneNumbers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/phone_number/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search available phone numbers
         * @description Search the OmniDimension number shop for numbers you can buy in a region.
         *
         *     Price and validity are flat per region. Every result shows the same
         *     `monthly_rental_usd` and `validity_days`, and a purchase charges exactly
         *     that.
         *
         *     A region can have several carriers, each with different number series. Pass
         *     the `carrier` you want. The response names the carrier its results came
         *     from, and a purchase must pass that carrier.
         */
        get: operations["searchPhoneNumbers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/phone_number/purchase": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Purchase a phone number
         * @description Buy a phone number from the OmniDimension number shop.
         *
         *     The monthly rental comes out of your wallet. The number is added to your
         *     account, ready to attach to an agent.
         */
        post: operations["purchasePhoneNumber"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/phone_number/release": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Release a phone number
         * @description Release a phone number and stop its rental.
         *
         *     It is not charged at the next renewal. Only a number currently allocated to
         *     the account can be released.
         */
        post: operations["releasePhoneNumber"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/phone_number/auto_renew": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Switch auto-renew on a phone number
         * @description Turn auto-renew on or off for a number bought from the number shop.
         *
         *     With auto-renew off, the number is not charged again. It works until the end
         *     of the period already paid for, then it is released. Turn auto-renew on
         *     before that date and the number renews as normal. Sending the value the
         *     number already has changes nothing and still succeeds.
         */
        post: operations["setPhoneNumberAutoRenew"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/phone_number/attach": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Attach phone number to agent
         * @description Attach a phone number to an existing agent.
         *
         *     A number can have two agents. The inbound agent answers calls to the
         *     number, and SMS and WhatsApp replies use it too. The outbound agent runs
         *     a bulk call from the number that names no `bot_id`; leave it unset and such
         *     a bulk call uses the inbound agent. A bulk call that names its agent can use
         *     any of your numbers. The outbound agent's API calls that name no
         *     `from_number_id` also go out from this number, to numbers with its country code.
         *     Pick which one to set with `direction`; without it, the call sets the
         *     inbound agent.
         *
         *     Without `user_id`, use any number and agent your key can manage. With
         *     `user_id`, both must belong to that client.
         */
        post: operations["attachPhoneNumber"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/phone_number/detach": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Detach phone number
         * @description Detach a phone number from its agents: both the inbound and the outbound
         *     agent are removed.
         *
         *     Without `user_id`, use any number your key can manage. With `user_id`, the
         *     number must belong to that client.
         */
        post: operations["detachPhoneNumber"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/phone_number/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Import phone number
         * @description Import a number you already own, from any provider.
         *
         *     Send the `provider`, the `phone_number`, and the provider's own details
         *     in an object with the provider's name. `GET /providers/phone_numbers`
         *     lists every provider with its fields and where to find each one.
         *
         *     RingCentral, Voicelink, Vobiz and `sip` need SIP trunking on your
         *     account. A RingCentral import waits for RingCentral to accept the
         *     details, so allow 90 seconds before you time out.
         */
        post: operations["importPhoneNumber"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/phone_number/import/twilio": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Import Twilio number
         * @description Import an existing Twilio number by providing your Twilio credentials. For new work, use `POST /phone_number/import` with `provider` set to `twilio`. This endpoint keeps working.
         */
        post: operations["importTwilioNumber"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/phone_number/import/exotel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Import Exotel number
         * @description Import an Exotel number by providing your Exotel credentials. For new work, use `POST /phone_number/import` with `provider` set to `exotel`. This endpoint keeps working.
         */
        post: operations["importExotelNumber"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/phone_number/import/sip": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Import SIP trunk
         * @description Import a phone number associated with a SIP trunk. For new work, use `POST /phone_number/import` with `provider` set to `sip`. This endpoint keeps working.
         */
        post: operations["importSipTrunk"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/providers/llms": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List LLM providers
         * @description Retrieve all available Large Language Model providers.
         */
        get: operations["listLLMProviders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/providers/voices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List voices
         * @description List the voices your organization can use, with filters and pagination.
         *
         *     Use `provider=featured` for OmniDimension voices in the order the dashboard
         *     shows them.
         *
         *     Omit `provider` to search every voice your organization can use. To see
         *     which providers your organization has enabled, call `listTTSProviders`.
         *
         *     Each voice keeps its own `service`: save it as the agent's voice provider. An
         *     unknown provider, or one your organization cannot use, returns a 400 whose
         *     message lists the providers you can use. Cartesia supports filtering by name,
         *     language, accent and gender. Other providers support pagination only.
         */
        get: operations["listVoices"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/providers/stt": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List STT providers
         * @description Retrieve all Speech-to-Text providers.
         */
        get: operations["listSTTProviders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/providers/tts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List TTS providers
         * @description Retrieve all Text-to-Speech providers.
         */
        get: operations["listTTSProviders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/providers/phone_numbers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List phone number providers
         * @description Every provider you can import a number from, with the fields each one
         *     needs, where to find them, and the setup to do first. Send those fields
         *     to `POST /phone_number/import` in an object with the provider's name.
         */
        get: operations["listPhoneNumberProviders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/providers/all": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List all providers
         * @description Comprehensive response with services and voices in one payload.
         */
        get: operations["listAllProviders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/providers/voice/{voice_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get voice details
         * @description Detailed metadata for a specific voice.
         */
        get: operations["getVoice"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/organizations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List child organizations
         * @description List your child organizations with their users.
         *
         *     Each organization shows its balance, cost-per-minute rate, and concurrency
         *     limit. Each user shows the dashboard menu access flags, limited to your
         *     reseller's permissions.
         */
        get: operations["listChildOrganizations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/users/add": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Add user
         * @description Create a new child user and organization under the reseller.
         *     The new organization is linked to your reseller account
         *     automatically.
         */
        post: operations["addUser"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/markups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List markups
         * @description List the markups you have set. A markup is a percent added on top of your
         *     own price for one product.
         *
         *     A markup with `organization_id` set to `null` covers every client. A markup
         *     with an `organization_id` covers that client only, and wins over the markup
         *     for every client.
         *
         *     The list has only your own markups.
         *
         *     `your_prices` shows the price you pay for each product, before any
         *     markup. It is the price a markup is added to.
         *
         *     Who may call: the reseller account owner or an admin. Any other key gets
         *     `403`.
         */
        get: operations["listResellerMarkups"];
        put?: never;
        /**
         * Set a markup
         * @description Set the percent you add on top of your own price for one product.
         *
         *     Leave out `organization_id` to set the markup for every client. Send it to
         *     set the markup for one client. A markup for one client wins over the markup
         *     for every client.
         *
         *     Set the same product again, for the same client or for every client, and
         *     the percent changes in place. No second markup is created.
         *
         *     If two requests save the same markup at the same moment, one gets `409`.
         *     Send it again.
         *
         *     Who may call: the reseller account owner or an admin. Any other key gets
         *     `403`. `organization_id` must be one of your clients.
         */
        post: operations["setResellerMarkup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/markups/remove": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Remove a markup
         * @description Remove one of your markups by its `id`. The clients it covered pay your own
         *     price for that product again, unless another markup of yours covers them.
         *
         *     Who may call: the reseller account owner or an admin. Any other key gets
         *     `403`. An `id` that is not one of your markups gets `404`.
         */
        post: operations["removeResellerMarkup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/users/access-control": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Update user access control
         * @description Enable or disable dashboard menu access flags for a child user.
         *
         *     Only the flags you pass change. Flags outside your reseller's permissions
         *     are silently ignored.
         */
        post: operations["setUserAccessControl"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/identity": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get brand identity
         * @description Read your brand and custom email server settings.
         *
         *     Your client organizations see the brand: your brand name on their emails and
         *     in their verification calls. Your own emails do not change.
         *
         *     Who may call: a key whose user is the owner or an admin of a reseller
         *     organization. Any other user gets `403`.
         *
         *     `has_identity` is `false` and `identity` is `{}` until the first save. `smtp` never contains the password. `can_use_brand_identity` is `false` for an account that cannot hold a brand, such as one that already holds another organization's configuration. That account can read, but every write returns `403`.
         *
         *     Errors: `401` for a missing or invalid key. `403` when the user is not the
         *     owner or an admin. `500` for a server error.
         */
        get: operations["getResellerIdentity"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/identity/save": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Save brand identity
         * @description Set the brand your client organizations see.
         *
         *     The first save creates the brand. Later saves change only the fields you
         *     send. Your own emails do not change.
         *
         *     Who may call: a key whose user is the owner or an admin of a reseller
         *     organization that can hold a brand. Any other user gets `403`. An account
         *     that already holds another organization's configuration also gets `403`.
         *
         *     `platform_name` and `company_name` are 1 to 60 characters of plain text. On the first save, a name you leave out is taken from your organization name. `primary_color` is a hex color such as `#1976d2`. `real_email` is the sender and reply-to address on your clients' emails.
         *
         *     The response is the full brand state, the same object `GET
         *     /reseller/identity` returns.
         *
         *     Errors: `400 invalid_request` for an empty, too long or non-plain-text name,
         *     a `primary_color` that is not hex, or a `real_email` that is not an email
         *     address. The `error_description` says which. `401` for a missing or invalid
         *     key. `403 forbidden` when the user is not the owner or an admin, or the
         *     account cannot hold a brand. `500 server_error` for a server error.
         */
        post: operations["saveResellerIdentity"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/identity/smtp/save": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Save custom email server
         * @description Send your clients' emails through your own email server.
         *
         *     Emails then come from your domain. The server gets a live login check before
         *     anything is saved. If the login fails, nothing changes and the response is
         *     `400` with the reason. Save your brand first.
         *
         *     Who may call: a key whose user is the owner or an admin of a reseller
         *     organization that can hold a brand and use a custom email server. Any other
         *     user gets `403`.
         *
         *     `host` and `port` are required. `encryption` is `starttls` (the default), `ssl` or `none`. If you leave `password` blank and a server is already saved, the saved password is used. The password is never returned.
         *
         *     The response is the full brand state, the same object `GET
         *     /reseller/identity` returns, with `smtp.active` set to `true`. To check a
         *     server without saving it, use `POST /reseller/identity/smtp/test`. To stop
         *     using it, use `POST /reseller/identity/smtp/disable`.
         *
         *     Errors: `400 invalid_request` when no brand is saved, `host` or `port` is
         *     missing, `encryption` is not one of the three values, or the login fails.
         *     `401` for a missing or invalid key. `403 forbidden` when the user is not the
         *     owner or an admin, or the account cannot hold a brand or use a custom email
         *     server. `500 server_error` for a server error.
         */
        post: operations["saveResellerIdentitySmtp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/identity/smtp/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Test custom email server
         * @description Check that a login to an email server works, without saving it.
         *
         *     Nothing changes for your clients. Use it before `POST
         *     /reseller/identity/smtp/save`.
         *
         *     Send the same body as the save call. If you leave `password` blank, the
         *     saved password is used. Save a brand first.
         *
         *     Who may call: a key whose user is the owner or an admin of a reseller
         *     organization that can hold a brand and use a custom email server. Any other
         *     user gets `403`.
         *
         *     Errors: `400 invalid_request` when no brand is saved, `host` or `port` is
         *     missing, or the login fails. The `error_description` gives the reason. `401`
         *     for a missing or invalid key. `403 forbidden` when the user is not the owner
         *     or an admin, or the account cannot hold a brand or use a custom email
         *     server. `500 server_error` for a server error.
         */
        post: operations["testResellerIdentitySmtp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/identity/smtp/disable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Disable custom email server
         * @description Stop sending your clients' emails through your own email server.
         *
         *     Their emails go back to the default sender. The saved server and its login
         *     are kept, so you can switch it on again with `POST
         *     /reseller/identity/smtp/save`. Your brand does not change.
         *
         *     Send no body. Who may call: a key whose user is the owner or an admin of a
         *     reseller organization that can hold a brand and use a custom email server.
         *     Any other user gets `403`.
         *
         *     The response is the full brand state, the same object `GET
         *     /reseller/identity` returns, with `smtp.active` set to `false`.
         *
         *     Errors: `400 invalid_request` when no brand is saved. `401` for a missing or
         *     invalid key. `403 forbidden` when the user is not the owner or an admin, or
         *     the account cannot hold a brand or use a custom email server. `500
         *     server_error` for a server error.
         */
        post: operations["disableResellerIdentitySmtp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/users/access": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Block or restore a client
         * @description Block a client, or restore one you blocked.
         *
         *     Nothing is deleted. The client's agents, numbers, campaigns and history
         *     stay, and a restore brings the client back as it was.
         *
         *     Send exactly one of `user_id` (one user) or `organization_id` (every user in
         *     a client organization). Both must be your direct clients.
         *
         *     Block (`blocked: true`): the client is signed out and its API keys stop
         *     working at once. Users already blocked by their own organization admin, or
         *     whose account expired, are left as they are. To block the owner of a client
         *     organization, send `organization_id` so the whole organization is blocked.
         *
         *     Restore (`blocked: false`): lifts only the blocks you made, and clears an
         *     expiry date that passed while the client was blocked. Restoring a user you
         *     did not block returns `409`.
         *
         *     `detach_numbers` (only with `organization_id` and `blocked: true`) also detaches the organization's phone numbers from their agents, so nothing answers on them. The response lists them in `detached_numbers`, so you can attach them again.
         *
         *     Who may call: a reseller key. Any other key gets `403`.
         *
         *     Errors: `400 invalid_request` when `blocked` or `detach_numbers` is not a
         *     JSON boolean, `user_id` and `organization_id` are both sent or both missing,
         *     an id is not an integer, or `detach_numbers` is used without
         *     `organization_id` or with `blocked: false`. `401` for a missing or invalid
         *     key. `403 forbidden` when the key is not a reseller's, or when you block a
         *     client organization's owner by `user_id`. `404 not_found` when the user or
         *     organization is not your client. A client that belongs to someone else gives
         *     the same answer as one that does not exist. `409 conflict` when you restore
         *     a user you did not block.
         */
        post: operations["setClientAccess"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/usage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get usage across your clients
         * @description Get usage, spend and margin across all your clients for one period.
         *
         *     The response has each client's minutes, calls, spend and margin, your
         *     totals, how long your balance will last, and your recurring revenue.
         *
         *     Pass `month`, or `date_from` and `date_to`. With neither, you get the
         *     current month. Days are counted in your account's timezone, which the
         *     response returns. A range can span at most 366 days.
         *
         *     All amounts are in US dollars. Revenue and margin count credit sales to your
         *     clients in the period. Usage counts what your clients spent their credit on.
         *     Burn and runway always use the last 30 days, so the period does not change
         *     them.
         *
         *     Who may call: the reseller account owner or an admin. Any other key gets
         *     `403`.
         */
        get: operations["getResellerUsage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/usage/clients/{organization_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get one client's usage
         * @description Get one client's usage statement for a period.
         *
         *     The statement has the client's spend by type, its calls by day, agent,
         *     campaign, number and direction, the numbers and channels it bought, and your
         *     margin on it.
         *
         *     Takes the same `month`, or `date_from` and `date_to`, as `GET
         *     /reseller/usage`. Amounts are in US dollars at the rates you set for the
         *     client. Minutes are billable minutes. Each breakdown lists the biggest spend
         *     first, and `by_day` runs oldest first.
         *
         *     Who may call: the reseller account owner or an admin. A client that is not
         *     your direct client gets `404`, the same answer as one that does not exist.
         */
        get: operations["getResellerClientUsage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/clients/release-preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Preview releasing a client
         * @description Preview what releasing a client would do, changing nothing.
         *
         *     Call it before `POST /reseller/clients/release` to confirm the amounts and
         *     the numbers that come back.
         *
         *     The response has the client's balance and the share that returns to you,
         *     each number and whether it transfers back to you, the client's users, and
         *     `has_live_subscription`. A release is refused while `has_live_subscription`
         *     is true.
         *
         *     Who may call: a reseller key. Any other key gets `403`. A client that is not
         *     your direct client gets `404`, the same answer as one that does not exist.
         */
        get: operations["previewClientRelease"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/clients/release": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Release a client
         * @description End your relationship with one direct client, for good.
         *
         *     This is one-way. Unlike blocking, a release cannot be undone.
         *
         *     It reverts the balance you funded, detaches the client's numbers, takes back
         *     the ones you bought, unlinks the organization, and retires its logins so the
         *     same email can sign up fresh. The client organization stays as history.
         *
         *     Preview it first with `GET /reseller/clients/release-preview`.
         *
         *     Who may call: a reseller key. Any other key gets `403`. A client that is not
         *     your direct client gets `404`.
         *
         *     Errors: `409 conflict` while the client has a live subscription. Cancel it
         *     first. `500 server_error` if the balance moved during the release. Nothing
         *     changes, so try again.
         */
        post: operations["releaseClient"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/users/expiry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Update user expiry
         * @description Set or remove the expiry date on a child user.
         *
         *     The user must belong to a child organization of your reseller.
         */
        post: operations["setUserExpiry"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/users/api-keys": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Issue a client API key
         * @description Issue a named API key for a user in one of your client organizations.
         *
         *     The secret is in this response only, so store it now. No listing shows it
         *     again. To rotate a key, issue a new one, switch the integration to it, then
         *     revoke the old one.
         */
        post: operations["issueChildApiKey"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/users/api-keys/revoke": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Revoke a client API key
         * @description Revoke one API key of a client user.
         *
         *     The key stops working on the next request. Pass the key's `api_key_id`, or
         *     `0` for the default key every account gets at signup. Revoking a key that is
         *     already revoked succeeds. `GET /reseller/organizations` lists each user's
         *     active keys by `id` and `name`.
         */
        post: operations["revokeChildApiKey"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/concurrency": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Set child concurrency limit
         * @description Set the maximum number of simultaneous calls a client can run.
         *
         *     `new_limit` is the absolute figure you want, not a change to the current one.
         *
         *     Assigning is free. Any figure is accepted, nothing is deducted from you, and
         *     the call never fails for lack of capacity.
         *
         *     It does not create capacity. Your own concurrent call limit is the ceiling
         *     for your whole account family at dial time, so each figure you set is a
         *     per-client cap. Assign a client more than you hold and the extra cannot be
         *     dialed.
         */
        post: operations["setChildConcurrency"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/credits/calculate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Calculate credit operation
         * @description Preview the cost of a transfer or revert without moving any credits.
         *
         *     Use it to confirm amounts before calling the transfer or revert endpoints.
         *     The response shape differs between forward transfers and reverts. See the
         *     examples.
         */
        post: operations["calculateCreditOperation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/credits/transfer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Transfer credits to a child
         * @description Transfer minutes from your balance to a client at the rate you set.
         *
         *     Two amounts move. Your balance is debited at your own rate, and the client
         *     is credited at `cost_per_min`. The gap is your margin. A `cost_per_min`
         *     below your own rate is refused as a loss.
         *
         *     The target organization must be your direct child. Use the calculate
         *     endpoint first to preview both amounts.
         */
        post: operations["transferCreditsToChild"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/credits/revert": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Revert credits
         * @description Take unused minutes back from a client. The exact mirror of a
         *     transfer, so you do not pass a rate.
         *
         *     The client is deducted at their own current rate, which is what they
         *     were charged, and you are refunded at your rate, which is what it cost
         *     you. Use the calculate endpoint first to preview both amounts.
         */
        post: operations["revertCreditsFromChild"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/credits/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Credit transfer logs
         * @description List credit transfers and reverts for your reseller account.
         *
         *     Results are paginated, newest first by default. Date filters are inclusive.
         *
         *     Filter by client, by type, or both. `totals` sums every matching
         *     successful log, not only the page you got back.
         *
         *     On every log, `cost_amount` is the change on the sending side and
         *     `credit_amount` is the change on the receiving side. On a transfer you
         *     send, so `cost_amount` is negative and `credit_amount` is positive. On a
         *     revert the client sends, so `cost_amount` is the amount taken from the
         *     client and `credit_amount` is what you get back.
         */
        get: operations["getResellerCreditLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/kyc/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get KYC status
         * @description Get a client's identity verification status for every carrier it can verify
         *     on.
         *
         *     Use `next_step` to know which call comes next, so one poll drives the whole
         *     flow.
         *
         *     Verification is per carrier, not per region. A client verified on one
         *     carrier of a region still has to verify on the other before it can buy
         *     there. A region with one carrier returns one entry.
         */
        get: operations["getResellerKycStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/kyc/requirements": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get KYC requirements for a region
         * @description Get the ordered verification steps for a carrier and the fields each step
         *     needs.
         *
         *     Use it to build a verification form without hardcoding the sequence.
         *
         *     Carriers in the same region do not share a step list. One verifies contact
         *     details with an OTP pair and ends in a preview-then-accept. Another has no
         *     OTP step and verifies Aadhaar by sending the client to a verification page
         *     in a browser. Read this endpoint per carrier and branch on each step's
         *     `method`.
         */
        get: operations["getResellerKycRequirements"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reseller/kyc/steps/{step}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Submit a KYC verification step
         * @description Run one step of a client's identity verification.
         *
         *     One endpoint handles every step. The `step` path parameter names the step.
         *     The body carries `user_id`, `region`, `carrier`, and whatever that step
         *     needs. The example below is the `register` step on `carrier-1`.
         *
         *     Steps, their fields and how each runs are per carrier. Read them from the
         *     requirements operation for your carrier, follow `next_step`, and branch on
         *     `method`.
         */
        post: operations["submitResellerKycStep"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/pricing": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get public prices
         * @description OmniDimension's current public prices: plans, per-minute rates by region,
         *     top-ups, agency plans and any running sale. No API key is needed, and a
         *     key that you send is ignored.
         *
         *     Each region is a full list in its own currency. Use the region whose
         *     `countries` names the account's country, and the one with an empty
         *     `countries` list for everyone else. Rupee rates are rounded to 2 decimal
         *     places, as on the pricing page.
         *
         *     Phone calls and phone numbers cost extra and are not in this list.
         *
         *     These are list prices. An existing account may pay different rates:
         *     read those on Get account balance.
         *
         *     Each IP address may make 60 requests a minute. Every reply carries
         *     `RateLimit-Limit`, `RateLimit-Remaining` and `RateLimit-Reset`, the
         *     seconds until the count restarts. Prices change rarely, so keep a reply
         *     for a minute or more.
         */
        get: operations["getPublicPricing"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/plan": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get plan and add-ons
         * @description Read your organization's plan: its status and renewal or expiry date,
         *     your concurrency add-ons, your concurrency limit, which plan features
         *     you have, and the phone numbers that renew in the next 14 days with
         *     whether your balance covers each renewal. It also says when your
         *     organization was created, whether it is paid, and how many calls it
         *     made in the last 7 and 30 days.
         *
         *     Your balance and rates are on Get account balance.
         *
         *     The API key's user needs Billing access in your organization. If
         *     you get a `403`, an administrator can grant it when Billing is
         *     enabled for your organization. When it is not, contact support.
         */
        get: operations["getPlanAndAddons"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/referrals": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get referrals
         * @description Your referral link, how many people joined through it, how many
         *     rewards you earned, and your most recent referrals with the status of
         *     each reward. A reward on hold says so in `status_text`.
         *
         *     `program_available` is `false` when referral rewards are not offered
         *     to your account.
         */
        get: operations["getReferrals"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/support/cases": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List support cases
         * @description The support cases you filed, newest first, as your ticket page lists
         *     them: case number, title, type, status, when it was created and
         *     resolved, and when the last public message was posted. Read one
         *     case's messages with Get support case.
         *
         *     Cases belong to the person who filed them, so you see your own cases,
         *     not your colleagues'. There is no `user_id` parameter: sending one
         *     returns `400`, and a reseller reads a client's cases with the client's
         *     own API key. A white-label account gets an empty list.
         */
        get: operations["listSupportCases"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/support/cases/{case_number}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get support case
         * @description One support case you filed, with its public thread: the messages you
         *     and support exchanged, as your ticket page shows them. Internal notes
         *     are never included. A case you didn't file returns `404`, and so does
         *     any case for a white-label account. `user_id` is not accepted (`400`).
         */
        get: operations["getSupportCase"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/balance": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get account balance
         * @description Read your organization's wallet balance, plan and auto-recharge state.
         *
         *     The response also has the minutes the balance buys at your rates and your
         *     concurrency headroom.
         *
         *     Call it before a campaign, or on a schedule, so you learn about low credit
         *     here and not from a call failing with `402 payment_required`.
         *
         *     The response always describes the organization the API key belongs to. There
         *     is no parameter for another account. Resellers read a client's figures
         *     through the Reseller endpoints.
         *
         *     Calls stop when the balance reaches zero. Turn on auto-recharge in the
         *     dashboard to top up before that happens.
         *
         *     The API key's user needs Billing access in your organization. If you get a
         *     `403`, an administrator can grant it when Billing is enabled for your
         *     organization. When it is not, contact support.
         */
        get: operations["getAccountBalance"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/payments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List payments
         * @description The payments you made, newest first: balance top-ups and subscription
         *     payments, what each was for, the amount and currency, its status, the
         *     subscription period, and why a failed one was refused.
         *
         *     Use it to answer "did my payment go through?" or "why was my card
         *     declined?". It lists the payments the API key's user made, as the
         *     billing page shows them. Card details are never included.
         *
         *     The API key's user needs Billing access in your organization.
         */
        get: operations["listPayments"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/balance/history": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get balance history
         * @description Every change to your organization's balance, newest first: each call
         *     charge, recharge, phone number purchase or renewal, subscription
         *     credit, reward and adjustment, with the signed amount and the balance
         *     right after it.
         *
         *     Use it to find out where credit went, or when a top-up landed. The
         *     dashboard's usage statement shows the same entries as totals per day
         *     and per kind.
         *
         *     Days are in your account's time zone. Without dates you get the last 31
         *     days; a range covers at most 31 days. The API key's user needs Billing
         *     access in your organization.
         */
        get: operations["getBalanceHistory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/voices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List cloned voices
         * @description List your cloned voices, oldest first, one cursor page at a time.
         *
         *     Call it with no `cursor`. Then pass back each `next_cursor` until it is
         *     `null`.
         *
         *     When a voice is `ready`, put its `voice_id` in an agent's `voice.voice_id`
         *     with `voice.provider: cartesia`.
         */
        get: operations["listClonedVoices"];
        put?: never;
        /**
         * Create a cloned voice
         * @description Clone a voice from a Base64 audio sample.
         *
         *     The sample must be 1 KB to 25 MB. MP3, WAV and WebM are accepted. A
         *     non-audio body is refused.
         *
         *     Creation is asynchronous. The call returns `202` at once with `status:
         *     processing`. Poll `GET /voices/{voice_id}` until `status` is `ready` or
         *     `failed`. Then use `voice_id` in an agent's `voice` config with
         *     `voice.provider: cartesia`.
         *
         *     Send `consent: true` to confirm you have the right to clone this voice. The
         *     attestation is recorded against the clone.
         *
         *     Limits apply per user: 5 clones an hour, 20 a day, and 200 stored
         *     (processing plus ready). A request over a limit is refused with `429`.
         */
        post: operations["createClonedVoice"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/voices/{voice_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a cloned voice
         * @description One cloned voice, including its creation `status`.
         */
        get: operations["getClonedVoice"];
        put?: never;
        post?: never;
        /**
         * Delete a cloned voice
         * @description Delete a cloned voice and remove it from the provider. A voice that is
         *     still `processing` cannot be deleted.
         */
        delete: operations["deleteClonedVoice"];
        options?: never;
        head?: never;
        /**
         * Update a cloned voice
         * @description Change the name, description or gender of a cloned voice.
         */
        patch: operations["updateClonedVoice"];
        trace?: never;
    };
    "/voices/{voice_id}/sample": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Play a cloned voice sample
         * @description Stream the generated mp3 sample of a cloned voice.
         *
         *     Only the owner can fetch it. Send your API key in the `Authorization`
         *     header. If no sample exists yet, the call returns `404`
         *     (`sample_not_ready`).
         */
        get: operations["getClonedVoiceSample"];
        put?: never;
        /**
         * Regenerate a cloned voice sample
         * @description Regenerate the sample audio for a `ready` voice.
         */
        post: operations["regenerateClonedVoiceSample"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/workflow-node-types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List workflow node types
         * @description Search the node types a workflow can use.
         *
         *     Examples are `whatsapp`, `voice_ai` and `conditional`. Call it first when
         *     you do not know which node to add. Then call `getWorkflowNodeType` for one
         *     type's settings.
         */
        get: operations["listWorkflowNodeTypes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/workflow-node-types/{node_type}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a workflow node type
         * @description Get the settings one node type reads.
         *
         *     Call it before you add or edit a node. Its `fields` are the keys of the
         *     node's `config`. Use `detail=full` only when you need help text and
         *     examples.
         */
        get: operations["getWorkflowNodeType"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/workflow-node-types/{node_type}/options/{field}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List choices for a node field
         * @description List the choices for one `ref` field of a node type.
         *
         *     Examples are the phone numbers, agents or integrations in your account. Call
         *     it for every `ref` field and never guess an id. If it returns `400
         *     no_options`, the field is not a list choice, so ask the user for the value.
         */
        get: operations["listWorkflowFieldOptions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/workflows": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List workflows
         * @description List your workflows, oldest first, one cursor page at a time.
         *
         *     Use it to find a workflow id. Pass back `next_cursor` until it is `null`.
         */
        get: operations["listWorkflows"];
        put?: never;
        /**
         * Create a workflow
         * @description Create a workflow with a draft.
         *
         *     Without `graph`, the draft holds one `trigger` node, ready for
         *     `editWorkflow` ops. Pass `graph` only to start from a complete graph. The
         *     response carries the `revision` you need to edit.
         */
        post: operations["createWorkflow"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/caller_memory/callers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List remembered callers
         * @description The people your agents remember, 50 at a time, with which memory pools
         *     remember each one. Read one with `getMemoryCaller`. Needs caller memory on
         *     your plan and the Caller memory role.
         */
        get: operations["listMemoryCallers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/caller_memory/callers/{caller_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get what is remembered about a caller
         * @description One caller and what each memory pool knows about them: the profile, the
         *     recent conversations, and `block_preview`, the exact text agents on that
         *     pool are given when this person next calls.
         */
        get: operations["getMemoryCaller"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/workflows/{workflow_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a workflow
         * @description Get one workflow with its draft, status and `revision`.
         *
         *     Call it before every edit to get the current `revision`. Use
         *     `view=structure` to see nodes and edges without config on a large workflow.
         *     Secrets read back as `********`.
         */
        get: operations["getWorkflow"];
        put?: never;
        post?: never;
        /**
         * Delete a workflow
         * @description Delete a workflow and stop its published version.
         *
         *     This cannot be undone, so confirm with the user first. To stop it without
         *     deleting, use `deactivateWorkflow`.
         */
        delete: operations["deleteWorkflow"];
        options?: never;
        head?: never;
        /**
         * Edit a workflow draft
         * @description Change the draft with a list of `ops`.
         *
         *     Ops add, update, move or delete nodes, and connect or disconnect them. They
         *     apply all together or not at all. Send the `revision` from your last read.
         *     On `409 revision_conflict`, read the workflow again and retry.
         *
         *     Secrets read back as `********`. Send them back unchanged to keep the stored
         *     value. This edits the draft only. Use `publishWorkflow` to make it live.
         */
        patch: operations["editWorkflow"];
        trace?: never;
    };
    "/workflows/{workflow_id}/validate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Validate a workflow draft
         * @description Check the draft and list what blocks publish.
         *
         *     It changes nothing. Call it after your edits and fix every error before
         *     `publishWorkflow`.
         */
        post: operations["validateWorkflow"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/workflows/{workflow_id}/publish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Publish a workflow
         * @description Make the draft the live version.
         *
         *     Real events then run it, unless the workflow is paused. Publish is refused
         *     while the draft has errors, so run `validateWorkflow` first. Ask the user
         *     before you publish.
         */
        post: operations["publishWorkflow"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/workflows/{workflow_id}/activate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Activate a workflow
         * @description Turn the published workflow on, so real events run it. Use it to resume a workflow you paused with `deactivateWorkflow`.
         */
        post: operations["activateWorkflow"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/workflows/{workflow_id}/deactivate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Deactivate a workflow
         * @description Turn the published workflow off.
         *
         *     Real events stop running it. The workflow and its draft stay. Use
         *     `activateWorkflow` to turn it back on.
         */
        post: operations["deactivateWorkflow"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/workflows/{workflow_id}/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Test a workflow
         * @description Run the draft once with `payload` as the trigger data.
         *
         *     Every node runs for real: WhatsApp messages, SMS, emails and calls go out,
         *     and CRM records change. Ask the user first, and use their own phone number
         *     or email in the payload.
         *
         *     It returns an `execution_id` at once. Poll `getWorkflowExecution` for the
         *     result.
         */
        post: operations["testWorkflow"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/workflows/{workflow_id}/executions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List workflow runs
         * @description List recent runs of a workflow, newest first, with the step that failed.
         *
         *     Use it to find the run behind "my workflow didn't run after the call":
         *     filter by `state=failed`, or by the `call_sid` of the call that should
         *     have started it. Read one run's steps with `getWorkflowExecution`.
         */
        get: operations["listWorkflowExecutions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/workflows/{workflow_id}/executions/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Cancel workflow runs
         * @description Stop runs of this workflow that are `running` or `waiting`, one or many.
         *     Finished runs are skipped. Steps that already ran are not undone: a sent
         *     message stays sent.
         */
        post: operations["cancelWorkflowExecutions"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/workflows/{workflow_id}/executions/{execution_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a workflow run
         * @description Get one workflow run with the result of each step.
         *
         *     Use it to read the outcome of `testWorkflow`. The run is finished when
         *     `state` is `completed`, `failed` or `cancelled`.
         */
        get: operations["getWorkflowExecution"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/numbers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List WhatsApp numbers
         * @description List the WhatsApp numbers your API key can see.
         *
         *     Numbers come oldest first, and archived ones are left out. Use it to find a
         *     number id for the other routes. Each number carries `capabilities`, which
         *     says what it can send.
         */
        get: operations["listWhatsappNumbers"];
        put?: never;
        /**
         * Connect WhatsApp numbers
         * @description Connect numbers from your WhatsApp Business Account with your Meta access
         *     token.
         *
         *     List the numbers first with [Preview
         *     numbers](/docs/api-reference/whatsapp/previewWhatsappNumbers), then pass the
         *     ids you want.
         *
         *     The token must never expire and must carry both
         *     `whatsapp_business_management` and `whatsapp_business_messaging`. A system
         *     user token does. Add `app_secret` to receive replies. Without it the number
         *     can send but not receive.
         *
         *     Connecting a number again updates it. Send a new `access_token` or
         *     `app_secret` to change either. One number failing does not stop the others.
         *     It is listed in `failed` with the reason.
         */
        post: operations["importWhatsappNumbers"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/numbers/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Preview numbers to connect
         * @description List the numbers on your WhatsApp Business Account with their health.
         *     Connects nothing.
         *
         *     The access token is checked first, against the same rules as connecting, so
         *     a preview that passes can connect.
         *
         *     Fix a number with `needs_migration` or `needs_registration` in WhatsApp
         *     Manager before you connect it, or its sends fail.
         */
        post: operations["previewWhatsappNumbers"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/numbers/{number_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a WhatsApp number
         * @description Get one number with its status, quality, messaging limit and what it can
         *     send.
         *
         *     A number in another workspace answers `404`.
         */
        get: operations["getWhatsappNumber"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/numbers/{number_id}/templates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List templates
         * @description List the number's message templates, as last synced, oldest first.
         *
         *     Pass `status=approved` to see exactly the templates a send accepts. If a
         *     template you expect is missing, run `syncWhatsappTemplates` first.
         */
        get: operations["listWhatsappTemplates"];
        put?: never;
        /**
         * Create a template
         * @description Create a message template on a direct Meta number and send it to WhatsApp
         *     for review.
         *
         *     It answers the new template with status `pending`. WhatsApp usually
         *     reviews it within minutes. Run `syncWhatsappTemplates` later to see the
         *     result. Only an `approved` template can be sent.
         *
         *     The number must list `template_create` in its capabilities.
         *
         *     For an image or document header, upload the file with
         *     `POST /whatsapp/media` first and pass its `media_id` in `header_media`.
         *     AI assistants connected through MCP can't upload files, so they create
         *     text headers only. Create a video header, an authentication template, or
         *     a link that changes per message in the dashboard.
         */
        post: operations["createWhatsappTemplate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/numbers/{number_id}/templates/sync": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Sync templates
         * @description Pull the number's templates and review statuses from WhatsApp into your
         *     list.
         *
         *     Run it after you create or edit a template. It runs at most once a
         *     minute per number. A second call inside that minute answers `429`.
         */
        post: operations["syncWhatsappTemplates"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/numbers/{number_id}/templates/{template_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete a template
         * @description Delete one template from WhatsApp and from your list.
         *
         *     It deletes only that language of the template. A post-call action that
         *     uses it stops sending it. A template that a campaign uses is not deleted:
         *     delete the campaign first. This cannot be undone, so confirm with the user
         *     first.
         */
        delete: operations["deleteWhatsappTemplate"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/numbers/{number_id}/calling": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get calling settings
         * @description Get whether calling is on for this number and whether it can be turned on.
         *
         *     The response lists the checks. A failing check does not fail the request: it
         *     stays `200` and names the check that blocks. Meta Cloud numbers only. Your
         *     plan must include calling.
         */
        get: operations["getWhatsappCalling"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Turn calling on or off
         * @description Turn calling on or off for a Meta Cloud number.
         *
         *     A customer calls this number. It does not place calls. Turning calling on
         *     needs every blocking check to pass, or the request answers `409`. Turning it
         *     off is always allowed.
         */
        patch: operations["setWhatsappCalling"];
        trace?: never;
    };
    "/whatsapp/numbers/{number_id}/conversations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List conversations
         * @description List a number's inbox, newest activity first.
         *
         *     There are no event webhooks, so poll with `updated_since` to learn about new
         *     messages. Page with `cursor`.
         */
        get: operations["listWhatsappConversations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/conversations/{conversation_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a conversation
         * @description Get one conversation: owner, 24-hour window, opt-out state and unread count.
         *
         *     Poll it while a person is answering.
         */
        get: operations["getWhatsappConversation"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/conversations/{conversation_id}/take_over": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Take over a conversation
         * @description Take the conversation from the agent, so it stops replying and your team
         *     answers.
         *
         *     Repeating it changes nothing. Hand it back with
         *     `handBackWhatsappConversation` when the person is done.
         */
        post: operations["takeOverWhatsappConversation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/conversations/{conversation_id}/hand_back": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Hand a conversation back
         * @description Give the conversation back to the agent and clear any pause.
         *
         *     The agent answers the customer's next message. Repeating it changes nothing.
         */
        post: operations["handBackWhatsappConversation"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List messages
         * @description List one conversation's messages, newest first.
         *
         *     Poll forward with `after`, the id of the newest message you have, to get
         *     only new ones. Page back through history with `cursor`. Do not pass both.
         */
        get: operations["listWhatsappMessages"];
        put?: never;
        /**
         * Send a message
         * @description Send a text, template, image or document message to a customer.
         *
         *     It goes out from `phone_number_id`. Set `type` and the field that matches
         *     it.
         *
         *     Outside the 24-hour window, only a template goes through. Text, image and
         *     document sends are refused with `409 window_closed`. A template send works
         *     any time and can start a new conversation.
         *
         *     A send does not take the conversation over, so the agent keeps answering.
         *     Set `take_over: true` to stop the agent and answer yourself.
         *
         *     `Idempotency-Key` is required. The same key with the same body replays the first answer instead of sending again.
         */
        post: operations["sendWhatsappMessage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/messages/{message_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a message
         * @description Get one message with its `timeline` of delivery and read steps, oldest
         *     first.
         *
         *     Poll it after a send to learn whether the message was delivered and read. It
         *     also shows what the send cost once charged.
         */
        get: operations["getWhatsappMessage"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/media": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Upload media
         * @description Upload an image or document, then send it by `media_id` with
         *     `sendWhatsappMessage`, or use it as a template header with
         *     `createWhatsappTemplate`. A template header file is at most 5 MB.
         *
         *     Uploading is free. Only the send is charged. The `media_id` works for 24
         *     hours, only for the number and type it was uploaded for.
         *
         *     Images can be JPEG, PNG or WebP up to 5 MB. Documents can be PDF, DOCX, XLSX
         *     or plain text up to 16 MB. The type is read from the file's bytes, not its
         *     name.
         */
        post: operations["uploadWhatsappMedia"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/numbers/{number_id}/opt_outs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List opt-outs
         * @description Who opted out of messages from this number, oldest first. By default it
         *     lists active opt-outs only.
         */
        get: operations["listWhatsappOptOuts"];
        put?: never;
        /**
         * Block a customer
         * @description Block a customer from receiving messages you start from this number.
         *
         *     The block lasts until you lift it. The response is `201` for a new block. It
         *     is `200` with the entry unchanged if the customer was already blocked.
         */
        post: operations["addWhatsappOptOut"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/numbers/{number_id}/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get number settings
         * @description A number's settings: its name, whether the agent replies, the reply
         *     touches, the welcome prompts and commands, and the inbound workflow.
         *
         *     `automation` is `null` on numbers that are not Meta Cloud, and when Meta
         *     could not be read right now.
         *
         *     `inbound_workflow` is the published workflow whose `whatsapp_inbound`
         *     trigger names this number. It takes customers' images, videos, documents
         *     and audio; text still goes to the agent. To set or change it, create a
         *     workflow with a `whatsapp_inbound` trigger node for this number and
         *     publish it.
         */
        get: operations["getWhatsappNumberSettings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Update number settings
         * @description Change any of a number's name, agent replies, reply touches, and welcome
         *     prompts and commands. Only the fields you send change.
         *
         *     `automation` replaces both lists at Meta: send the full lists you want,
         *     and empty lists to clear them. Meta Cloud numbers only. When Meta refuses
         *     it, nothing else changes either.
         *
         *     Turning `voice` on is billed per second of audio: the first try returns
         *     `400 voice_charges_not_acknowledged` with the rate in `voice_billing`.
         *     Show the rate, then send again with `acknowledge_voice_charges: true`.
         */
        patch: operations["updateWhatsappNumberSettings"];
        trace?: never;
    };
    "/whatsapp/numbers/{number_id}/register": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Register number with Meta
         * @description Register a Meta Cloud number with the WhatsApp Cloud API using its
         *     6-digit two-step verification PIN. This fixes health error 141000 and
         *     send error 133010.
         *
         *     If two-step verification was never turned on for this number, this PIN
         *     becomes its PIN: tell the customer to keep it.
         */
        post: operations["registerWhatsappNumber"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/numbers/{number_id}/blocked": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List blocked contacts
         * @description Contacts blocked on WhatsApp for this number. A blocked contact cannot
         *     message the number, and the number cannot message them. Meta Cloud
         *     numbers only.
         *
         *     This is WhatsApp's own block, not an opt-out. An opt-out
         *     (`listWhatsappOptOuts`) only stops messages you start.
         */
        get: operations["listWhatsappBlockedContacts"];
        put?: never;
        /**
         * Block contacts
         * @description Block up to 100 contacts on WhatsApp for this number, so they cannot
         *     message it and it cannot message them. Meta Cloud numbers only.
         *     `failed` lists the ones WhatsApp did not block.
         */
        post: operations["blockWhatsappContacts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/numbers/{number_id}/blocked/remove": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Unblock contacts
         * @description Unblock up to 100 contacts on WhatsApp for this number. Meta Cloud numbers only.
         */
        post: operations["unblockWhatsappContacts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/numbers/{number_id}/insights": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get number insights
         * @description Analytics for one number over the last 7, 30 or 90 days, in the key
         *     user's time zone: conversations, messages, reply, delivery, read and
         *     failure rates, the same figures for the period before, a daily series,
         *     what needs attention, the agent's work, top templates and health.
         *
         *     A rate the provider cannot report is `null`, never 0. `details.spend`
         *     is `null` unless the key's user can see billing.
         */
        get: operations["getWhatsappNumberInsights"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/numbers/{number_id}/opt_outs/{opt_out_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Lift a block
         * @description Lift a block you added, or a marketing block made in WhatsApp.
         *
         *     The entry stays in the list with `active: false`. You cannot lift a
         *     customer's own STOP over the API. The customer must lift it in WhatsApp or
         *     message you again.
         */
        delete: operations["liftWhatsappOptOut"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/campaigns": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List campaigns
         * @description Your WhatsApp campaigns, oldest first. Filter by status or by number.
         */
        get: operations["listWhatsappCampaigns"];
        put?: never;
        /**
         * Create a campaign
         * @description Create a draft campaign from an approved template. It sends nothing until
         *     you launch it.
         *
         *     Add contacts and launch it with the next calls. Scheduling is not offered.
         */
        post: operations["createWhatsappCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/campaigns/{campaign_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a campaign
         * @description Get one campaign with its counts and analytics.
         *
         *     Analytics include per-source figures and failed contacts grouped by reason.
         *     `delivery_rate` and `read_rate` are null on a number that does not report
         *     receipts.
         */
        get: operations["getWhatsappCampaign"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/campaigns/{campaign_id}/contacts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List campaign contacts
         * @description List per-contact status for a campaign, oldest first.
         *
         *     A contact that read the message and then replied STOP counts as read and
         *     opted out.
         */
        get: operations["listWhatsappCampaignContacts"];
        put?: never;
        /**
         * Add campaign contacts
         * @description Add one contact, or up to 500 at once, to a campaign.
         *
         *     On a draft they are stored for launch. On a running campaign they are sent
         *     now. A contact already in the campaign is skipped, so a retry is safe.
         *
         *     Each contact needs a `phone_number`. Every other key is kept and can fill a
         *     template parameter through `variable_mapping`.
         */
        post: operations["addWhatsappCampaignContacts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/campaigns/{campaign_id}/launch": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Launch a campaign
         * @description Start a draft campaign and queue every pending contact once.
         *
         *     It needs at least one contact, unless `data_source` is `webhook`. Launch
         *     checks the plan's monthly broadcast allowance and the wallet balance.
         *     `Idempotency-Key` is required, so a retry does not start it twice.
         */
        post: operations["launchWhatsappCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/campaigns/{campaign_id}/pause": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Pause a campaign
         * @description Stop sending until you resume.
         *
         *     Only a running campaign can be paused. A pause you make by hand is never
         *     resumed automatically.
         */
        post: operations["pauseWhatsappCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/campaigns/{campaign_id}/resume": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Resume a campaign
         * @description Resume a paused campaign.
         *
         *     Pending contacts are sent. A contact already sent is never sent again.
         *     Resume checks the wallet and allowance again, so it can answer `402`.
         */
        post: operations["resumeWhatsappCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/campaigns/{campaign_id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Cancel a campaign
         * @description Stop a campaign for good. Contacts not yet sent are not sent. A completed
         *     or already-canceled campaign cannot be canceled.
         */
        post: operations["cancelWhatsappCampaign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /**
         * @description What the markup applies to.
         *
         *     - `telephony_outbound`: outbound telephony, per minute.
         *     - `telephony_inbound`: inbound telephony, per minute.
         *     - `phone_number`: the monthly rent of a phone number, at purchase and at every renewal.
         *     - `concurrency`: each extra concurrent call, per month.
         * @example telephony_outbound
         * @enum {string}
         */
        ResellerMarkupProduct: "telephony_outbound" | "telephony_inbound" | "phone_number" | "concurrency";
        /** @description The price you pay for each product, before any markup. */
        ResellerOwnPrices: {
            /** @description Your outbound telephony rate. `null` when you pay each call's own rate. */
            telephony_outbound?: {
                /** @example 0.01 */
                per_minute?: number;
                /** @example USD */
                currency?: string;
            } | null;
            /** @description Your inbound telephony rate. `null` when you pay each call's own rate. */
            telephony_inbound?: {
                /** @example 0.01 */
                per_minute?: number;
                /** @example USD */
                currency?: string;
            } | null;
            /** @description The lowest monthly rent you pay for a phone number. */
            phone_number?: {
                /** @example 2 */
                per_month?: number;
                /** @example USD */
                currency?: string;
                /** @description `true` when carriers charge different rents, so the figure is the lowest. */
                varies?: boolean;
            } | null;
            /** @description What you pay for each extra concurrent call, per month. */
            concurrency?: {
                /** @example 5 */
                per_month?: number;
                /** @example USD */
                currency?: string;
            };
        };
        ResellerMarkup: {
            /** @example 42 */
            id?: number;
            /**
             * @description The client the markup covers. `null` means every client of yours.
             * @example null
             */
            organization_id?: number | null;
            product?: components["schemas"]["ResellerMarkupProduct"];
            /**
             * @description Percent added to your own price.
             * @example 20
             */
            percent?: number;
        };
        /**
         * @description Reseller keys only: act as one of your clients by its user id. Omit
         *     it to act on your own account.
         *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
         * @example 1234
         */
        ClientUserId: number;
        /** @description Your brand and custom email server state. The SMTP password is never returned. */
        ResellerIdentityState: {
            success?: boolean;
            /** @description Whether this account may hold a brand. When `false`, every write returns `403`. */
            can_use_brand_identity?: boolean;
            /** @description Whether this account may send clients' emails through its own email server. */
            can_use_custom_smtp?: boolean;
            /** @description `false` until the first save. */
            has_identity?: boolean;
            /** @description The saved brand. Empty until the first save. Other branding keys can appear. */
            identity?: {
                platform_name?: string;
                company_name?: string;
                logo_url?: string;
                primary_color?: string;
                real_email?: string;
            } & {
                [key: string]: unknown;
            };
            smtp?: {
                /** @description A server is saved. */
                configured?: boolean;
                /** @description Clients' emails go out through the saved server now. */
                active?: boolean;
                host?: string;
                port?: number;
                username?: string;
                /** @enum {string} */
                encryption?: "starttls" | "ssl" | "none";
                from_email?: string;
            };
        };
        ResellerIdentitySmtpInput: {
            /** @description Email server host name. */
            host: string;
            /** @description Email server port, usually 587 for `starttls` or 465 for `ssl`. */
            port: number;
            /** @description Login name. */
            username?: string;
            /** @description Login password. Leave it blank to use the saved password. */
            password?: string;
            /**
             * @default starttls
             * @enum {string}
             */
            encryption: "starttls" | "ssl" | "none";
            /** @description Address your clients' emails are sent from. */
            from_email?: string;
        };
        Pagination: {
            /** @example 1 */
            page?: number;
            /** @example 30 */
            page_size?: number;
            /** @example 100 */
            total?: number;
        };
        Error: {
            error?: string;
            message?: string;
        };
        /**
         * @description Test chats only. What each of the agent's tools returns, keyed by
         *     tool name. The agent sees the value as the tool's result. Script a
         *     failure as `{"status": "error", "error": "<short_code>"}`. A tool you
         *     leave out returns `{"status": "ok", "data": {}}`.
         * @example {
         *       "book_appointment": {
         *         "status": "error",
         *         "error": "calendar_unavailable"
         *       },
         *       "lookup_order": {
         *         "status": "ok",
         *         "data": {
         *           "state": "shipped"
         *         }
         *       }
         *     }
         */
        ChatToolResults: {
            [key: string]: unknown;
        };
        ChatTurn: {
            /** @example 4521 */
            session_id?: number;
            /**
             * @description What the agent said.
             * @example Tomorrow at 10 is open. Can I have your name?
             */
            reply?: string;
            /** @description Tools the agent called on this turn, with their arguments and the result it got. */
            tool_calls?: {
                function_name?: string;
                /** @description The arguments the agent passed. */
                args?: unknown;
                /** @description What the tool returned to the agent. */
                result?: unknown;
                success?: boolean;
                error?: string;
                /**
                 * @description Test chats only. Where the result came from: your
                 *     `tool_results` (`scripted`), an empty success because you
                 *     scripted nothing for this tool (`default`), or the tool itself
                 *     (`real`: the end call and transfer tools).
                 * @enum {string}
                 */
                source?: "scripted" | "default" | "real";
            }[];
            /** @description True when the agent ended the chat on this turn (same as `status` being `ended`). */
            should_end?: boolean;
            /**
             * @description `ended` when the agent closed the chat on this turn, with its end
             *     call or transfer tool. The chat is already saved: show the reply,
             *     and do not call End chat session. The fields below are then set.
             * @enum {string}
             */
            status?: "active" | "ended";
            ended_by?: components["schemas"]["ChatEndedBy"];
            /**
             * @description When the agent transferred the chat, the number it sent the customer to.
             * @example +15551234567
             */
            transferred_to?: string | null;
            transcript?: components["schemas"]["ChatTranscript"];
        };
        /**
         * @description How the chat ended: the agent ran its end call tool (`agent`) or
         *     transfer tool (`transfer`), you called End chat session (`client`),
         *     nobody wrote for 30 minutes (`idle`), or the agent sent 100 replies
         *     (`turn_limit`). Null while the chat is active.
         * @enum {string|null}
         */
        ChatEndedBy: "agent" | "transfer" | "client" | "idle" | "turn_limit" | null;
        /** @description Test chats only, on Create chat session. What you need to plan scenarios. */
        ChatBriefing: {
            /**
             * @description Test chats talk to your latest edits, before you publish.
             * @enum {string}
             */
            agent_version?: "draft";
            tools?: {
                /** @description The exact name to key `tool_results` by. */
                name?: string;
                description?: string;
                parameters?: {
                    [key: string]: unknown;
                };
                /** @description True for the end call and transfer tools, which run for real and end the chat. */
                runs_in_test?: boolean;
            }[];
            /** @description The dynamic variables the agent's prompt uses. */
            dynamic_variables?: string[];
            /** @description Of those, the ones this session did not get in `custom_variables`. */
            missing_variables?: string[];
        };
        /**
         * @description The whole chat, oldest first, once it has ended. The greeting has no customer line.
         * @example [
         *       {
         *         "role": "agent",
         *         "text": "Hi, this is Sam from Demo Dental. How can I help?"
         *       },
         *       {
         *         "role": "customer",
         *         "text": "I need to talk to a person."
         *       },
         *       {
         *         "role": "agent",
         *         "text": "Sure, I am transferring you to +15551234567 now."
         *       }
         *     ]
         */
        ChatTranscript: {
            /** @enum {string} */
            role?: "agent" | "customer";
            text?: string;
        }[];
        SessionError: {
            /** @description Machine-readable error code. */
            error?: string;
            /** @description Human-readable explanation. */
            error_description?: string;
            /**
             * @description Stable, specific reason. Present on the newer endpoints (Voice
             *     cloning, WhatsApp); older endpoints return only `error`.
             */
            code?: string;
            /**
             * @description Correlates this response with the server log. Present alongside
             *     `code`. Also sent as the `X-Request-Id` header.
             */
            request_id?: string;
        };
        /**
         * @description The v1 error envelope. Some errors add keys: `errors` (validation
         *     issues), `op_index` and `hint` (a refused op), `revision` (the current
         *     revision after a conflict).
         */
        WorkflowError: {
            /** @description Machine-readable error code, such as `revision_conflict`. */
            error?: string;
            /** @description Human-readable explanation. */
            error_description?: string;
            /** @description Stable, specific reason. Present on 400 errors and auth errors. */
            code?: string;
            /** @description Correlates this response with the server log. Also sent as the `X-Request-Id` header. */
            request_id?: string;
            /** @description On `validation_failed`, the issues that blocked the request. */
            errors?: components["schemas"]["WorkflowIssue"][];
            /** @description On `invalid_op`, the zero-based position of the op that failed. */
            op_index?: number;
            /** @description On `invalid_op`, what to do next. */
            hint?: string;
            /** @description On `revision_conflict`, the current revision of the draft. */
            revision?: string;
        };
        /** @description One problem found in a draft. */
        WorkflowIssue: {
            /**
             * @description Stable issue code. `not_found`: an id is not in this workspace, pick one with
             *     `listWorkflowFieldOptions`. `templated_ref`: an id field holds a `{{ }}` template; ids
             *     must be literal. Others include `missing_field`, `bad_option`, `bad_handle`,
             *     `unreachable`, `trigger_count`, `unknown_type`, `unknown_reference` and `malformed`.
             */
            code?: string;
            message?: string;
            /** @description Id of the node the issue is about, if any. */
            node?: string | null;
            /** @description Config field the issue is about, if any. */
            field?: string | null;
            /** @description What to do to fix it. */
            hint?: string | null;
        };
        /** @description What validation found. Errors block publish. Warnings do not. */
        WorkflowIssues: {
            errors?: components["schemas"]["WorkflowIssue"][];
            warnings?: components["schemas"]["WorkflowIssue"][];
        };
        /**
         * @description A complete graph to start a workflow from, in the same shape `getWorkflow`
         *     returns under `draft`. A workflow you read can be sent back as a new one.
         *     It is built with the same checks as `editWorkflow` ops. Most callers skip it
         *     and build with `editWorkflow` instead.
         */
        WorkflowGraph: {
            nodes: {
                /** @description Lowercase letters, digits and underscores, starting with a letter. Later nodes read this node's output as `{{ context.<id>.<field> }}`. */
                id: string;
                /** @description A node type from `listWorkflowNodeTypes`. */
                type: string;
                label?: string;
                position?: {
                    x?: number;
                    y?: number;
                };
                /** @description The node's settings. The fields come from `getWorkflowNodeType`. */
                config?: {
                    [key: string]: unknown;
                };
            }[];
            edges: {
                /** @description Id of the node the edge starts at. */
                from: string;
                /** @description Id of the node the edge ends at. */
                to: string;
                /** @description The output of the `from` node. Omit it, or send `default`, for a plain node's only output. */
                handle?: string;
            }[];
        };
        /** @description A node as the API shows it. */
        WorkflowNode: {
            id?: string;
            /** @description A node type from `listWorkflowNodeTypes`. */
            type?: string;
            label?: string | null;
            position?: {
                x?: number;
                y?: number;
            };
            /**
             * @description Only in `view=full`. The node's settings. The fields for each node
             *     type come from `getWorkflowNodeType`. Secrets read back as
             *     `********`.
             */
            config?: {
                [key: string]: unknown;
            };
        };
        WorkflowEdge: {
            /** @description Id of the node the edge starts at. */
            from?: string;
            /** @description Id of the node the edge ends at. */
            to?: string;
            /** @description The output of the `from` node. `default` for a plain edge. */
            handle?: string;
        };
        /** @description The editable version of a workflow. */
        WorkflowDraft: {
            version_id?: number;
            /** @description Send this back in `editWorkflow`. It changes on every edit, including edits made in the dashboard. */
            revision?: string;
            nodes?: components["schemas"]["WorkflowNode"][];
            edges?: components["schemas"]["WorkflowEdge"][];
        };
        Workflow: {
            id?: number;
            name?: string;
            /**
             * @description `draft`: never published. `active`: the published version is live. `paused`: published but turned off.
             * @enum {string}
             */
            status?: "draft" | "active" | "paused";
            published_version_id?: number | null;
            /** @description Set when the workflow takes a webhook trigger. */
            webhook_url?: string | null;
            draft?: components["schemas"]["WorkflowDraft"] | null;
        };
        WorkflowSummary: {
            id?: number;
            name?: string;
            /** @enum {string} */
            status?: "draft" | "active" | "paused";
            /** @description ISO 8601 time of the last change. */
            updated_at?: string | null;
        };
        /**
         * @description One edit to the draft. Set `op` and the fields that op uses.
         *
         *     | `op` | Fields | Effect |
         *     |---|---|---|
         *     | `add_node` | `id`, `type`, `label?`, `config?`, `after?`, `handle?`, `position?` | Adds a node. With `after`, it also connects it to that node (on output `handle`). |
         *     | `update_node` | `id`, `config?`, `label?` | Merges `config` keys into the node. A `null` value removes a key. |
         *     | `move_node` | `id`, `position` | Moves a node on the canvas. |
         *     | `delete_node` | `id` | Deletes a node and its edges. |
         *     | `connect` | `from`, `to`, `handle?` | Adds an edge. |
         *     | `disconnect` | `from`, `to`, `handle?` | Removes an edge. |
         */
        WorkflowOp: {
            /** @enum {string} */
            op: "add_node" | "update_node" | "move_node" | "delete_node" | "connect" | "disconnect";
            /** @description Node id. For `add_node`, lowercase letters, digits and underscores, starting with a letter. It must be new. */
            id?: string;
            /** @description `add_node`: a node type from `listWorkflowNodeTypes`. */
            type?: string;
            /** @description `add_node`, `update_node`: the name shown on the canvas. */
            label?: string;
            /**
             * @description `add_node`, `update_node`: the node's settings. The fields come from
             *     `getWorkflowNodeType`. Send a secret back as `********` to keep the
             *     stored value.
             */
            config?: {
                [key: string]: unknown;
            };
            /** @description `add_node`: id of the node to connect the new node to. */
            after?: string;
            /** @description `add_node`, `connect`, `disconnect`: the output of the source node. Omit for the default output. */
            handle?: string;
            /** @description `add_node`, `move_node`: canvas position. `add_node` places the node for you if you omit it. */
            position?: {
                x?: number;
                y?: number;
            };
            /** @description `connect`, `disconnect`: id of the node the edge starts at. */
            from?: string;
            /** @description `connect`, `disconnect`: id of the node the edge ends at. */
            to?: string;
        };
        /** @description One setting of a node type. */
        WorkflowNodeField: {
            /** @enum {string} */
            type?: "text" | "number" | "boolean" | "enum" | "ref" | "ref_list" | "map" | "list" | "json";
            required?: boolean;
            /** @description The field is required only when another field has this value. */
            required_if?: {
                [key: string]: unknown;
            };
            /** @description The value the node uses when the field is missing. */
            default?: unknown;
            /** @description For `enum`, the accepted values. */
            options?: unknown[];
            /** @description For `ref`, what the id points at. Get the choices from `listWorkflowFieldOptions`. */
            ref?: string;
            /** @description For `ref`, the field whose value narrows the choices. Pass its value as `depends`. */
            depends_on?: string;
            /** @description For `list`, the fields of each item. */
            items?: {
                [key: string]: unknown;
            };
            /** @description `{{ context.<node>.<field> }}` expressions are filled in at run time. */
            templated?: boolean;
            /** @description Holds a credential. It reads back as `********`. */
            secret?: boolean;
            /** @description Only with `detail=full`. */
            description?: string;
            /** @description Only with `detail=full`. */
            example?: unknown;
        };
        WorkflowNodeTypeSummary: {
            type?: string;
            label?: string;
            /** @description One of `triggers`, `messaging`, `calls`, `flow`, `ai`, `crm`, `integrations`. */
            category?: string;
            /** @enum {string} */
            kind?: "trigger" | "action" | "flow" | "note";
            /** @description True when the node has a real outside effect, such as a message, a call or a CRM write. */
            sends?: boolean;
            description?: string;
        };
        /** @description One node type with the settings it reads. */
        WorkflowNodeType: {
            type?: string;
            label?: string;
            category?: string;
            /** @enum {string} */
            kind?: "trigger" | "action" | "flow" | "note";
            /** @description Only with `detail=full`. */
            description?: string;
            sends?: boolean;
            /** @description The node's settings, by name. Put these under `config` in an op. */
            fields?: {
                [key: string]: components["schemas"]["WorkflowNodeField"];
            };
            /** @description The outputs an edge can start from. `default` is a plain edge. */
            outputs?: string[];
            /** @description Only with `detail=full`. What later nodes can read as `{{ context.<node id>.<key> }}`. */
            output_example?: {
                [key: string]: unknown;
            };
        };
        WorkflowOption: {
            /** @description The value to put in the field. */
            id?: number;
            label?: string;
        };
        WorkflowExecutionStep: {
            /** @description Id of the node. */
            node?: string;
            /** @description Step result, such as `success`, `error` or `waiting_time`. */
            status?: string;
            error?: string | null;
            /**
             * @description Set when the step got an HTTP error back but went on, for example a Custom API
             *     call that got HTTP 404 while "fail on non-2xx" is off.
             */
            warning?: string | null;
            /** @description What the node produced. */
            output?: unknown;
        };
        WorkflowExecution: {
            id?: number;
            /** @enum {string} */
            state?: "running" | "waiting" | "completed" | "failed" | "cancelled";
            /** @description True for a run started by `testWorkflow`. */
            test?: boolean;
            steps?: components["schemas"]["WorkflowExecutionStep"][];
        };
        WorkflowExecutionSummary: {
            id?: number;
            /** @enum {string} */
            state?: "running" | "waiting" | "completed" | "failed" | "cancelled";
            /** @description True for a run started by `testWorkflow`. */
            test?: boolean;
            /** @description The call that started the run, if a call did. */
            call_sid?: string | null;
            /** @description When the run started (UTC). */
            started_at?: string;
            /** @description When the run last changed (UTC). */
            updated_at?: string;
            /** @description The id of the first step that failed. */
            failed_node?: string | null;
            /** @description That step's error. */
            error?: string | null;
            /** @description The id of the first step that got an HTTP error back but went on. */
            warning_node?: string | null;
            /**
             * @description Why that step needs a look, for example a Custom API call that got HTTP 404.
             *     The run still reads completed when "fail on non-2xx" is off.
             */
            warning?: string | null;
        };
        /**
         * @description One line of a client's calls in a period. Each breakdown names its line
         *     by one key: `day`, `agent_id`, `campaign_id`, `phone_number` or
         *     `direction`.
         */
        ResellerUsageRow: {
            /** Format: date */
            day?: string;
            agent_id?: number | null;
            campaign_id?: number | null;
            phone_number?: string;
            direction?: string;
            /** @description The agent, campaign, number or direction. Not on `by_day` lines. */
            name?: string;
            calls?: number;
            /** @description Billable Voice AI minutes. */
            minutes?: number;
            /** @description Voice AI spend. */
            amount?: number;
            telephony_minutes?: number;
            telephony_amount?: number;
            total_amount?: number;
        };
        /**
         * @description A voice cloned from an audio sample. Created asynchronously: `status` is
         *     `processing` until the provider finishes, then `ready` or `failed`.
         *     `voice_id` is the provider id an agent uses, and is `null` until ready.
         */
        ClonedVoice: {
            /** @example 412 */
            id?: number;
            /** @example Front desk */
            name?: string;
            description?: string | null;
            /** @example en */
            language?: string;
            /** @enum {string} */
            gender?: "male" | "female";
            /** @enum {string} */
            status?: "processing" | "ready" | "failed";
            /**
             * @description The provider voice id. Put it in an agent's `voice.voice_id` with
             *     `voice.provider: cartesia`. `null` until `status` is `ready`.
             * @example 8a1c2f5e-3b7d-4c9a-9f21-2e6b0d4a7c88
             */
            voice_id?: string | null;
            /**
             * @description An mp3 preview of the cloned voice, when one exists. Fetching it
             *     needs your API key in the `Authorization: Bearer` header, so a
             *     browser `<audio>` tag cannot play it directly.
             */
            sample_url?: string | null;
            /**
             * @description Present only when `status` is `failed`. Deliberately generic: no
             *     provider name and no internal detail.
             */
            error?: string | null;
            /** @description ISO 8601 time in UTC, with no offset. */
            created_at?: string | null;
            /** @description ISO 8601 time in UTC, with no offset. */
            ready_at?: string | null;
        };
        /**
         * @description One carrier in a region: a network you can buy numbers from, with its
         *     own stock and its own identity verification.
         */
        ShopCarrier: {
            /**
             * @description How you address this carrier. Stable across a rename, so it is safe to store.
             * @example carrier-1
             */
            carrier?: string;
            /**
             * @description Display name for the carrier.
             * @example Carrier 1
             */
            label?: string;
            /**
             * @description What this carrier stocks, so you can tell them apart.
             * @example Landline numbers, 80 series.
             */
            description?: string;
            /** @description Whether a client must complete this carrier's verification before buying on it. */
            kyc_required?: boolean;
            /**
             * @description `true` while this carrier is not taking orders. It is still
             *     named, so a stored name keeps resolving; buy on the other one
             *     meanwhile.
             */
            unavailable?: boolean;
            /** @description Short reason, when the carrier is unavailable. `null` otherwise. */
            unavailable_note?: string | null;
            /**
             * @description `true` while this carrier is not accepting new identity
             *     verification. Its numbers stay on sale, and clients already
             *     verified with it can still buy. Everyone else can verify and buy
             *     on another carrier of the region, or try again later.
             */
            kyc_paused?: boolean;
        };
        CarrierRequiredError: components["schemas"]["SessionError"] & {
            /** @enum {string} */
            region?: "IN" | "US";
            /**
             * @description The carriers to choose from, each with what it stocks, so the
             *     refusal carries its own fix and is where you discover the
             *     names.
             */
            carriers?: components["schemas"]["ShopCarrier"][];
        };
        /**
         * @description Reseller-managed dashboard menu access flags. Each property is
         *     a boolean toggle for a feature area in the child user's
         *     dashboard. On read endpoints, only flags the reseller
         *     themselves has enabled are returned (so a child cannot have a
         *     flag the reseller doesn't have).
         */
        ResellerDashboardMenuAccess: {
            is_bots_menu_access?: boolean;
            is_leads_access?: boolean;
            is_voice_cloning_access?: boolean;
            is_workflow_access?: boolean;
            is_asr_evaluation_menu_access?: boolean;
            is_train_with_call_recording_menu_access?: boolean;
            is_call_logs_menu_access?: boolean;
            is_call_simulation_menu_access?: boolean;
            is_omni_crm_access?: boolean;
            access_to_monitor_live_call?: boolean;
            is_whatsapp_flow_enabled?: boolean;
            is_billing_menu_access?: boolean;
            is_knowledge_base_access?: boolean;
            is_integration_access?: boolean;
            is_phone_number_access?: boolean;
            is_bulk_call_access?: boolean;
            is_analytics_access?: boolean;
        };
        /** @description An AI voice agent. */
        Agent: {
            /** @example 158910 */
            id?: number;
            /** @example Customer Support Agent */
            name?: string;
            /** @example prompt */
            bot_type?: string;
            /** @enum {string} */
            bot_call_type?: "Incoming" | "Outgoing";
            user_id?: number;
            user_name?: string;
            organization_id?: number;
            /** @description `false` when not set. */
            welcome_message?: string | boolean;
            is_welcome_message_dynamic?: boolean;
            is_welcome_message_interruption?: boolean;
            is_interruption_allowed?: boolean;
            interruption_min_words?: number;
            /** @example Completed */
            status_of_building_flow?: string;
            context_breakdown?: {
                id?: number;
                context_title?: string;
                context_body?: string;
                is_enabled?: boolean;
                is_auto_generated?: boolean;
            }[];
            /** @description Resolved language records. Each entry is `{value, label}` from `bot.language`. */
            languages?: {
                value?: number;
                label?: string;
            }[];
            /** @example gpt-4o-mini */
            llm_service?: string;
            llm_temperature?: number;
            /**
             * @description IANA timezone set on this agent. `false` when unset, in which case the account timezone applies.
             * @example America/New_York
             */
            timezone?: string | boolean;
            llm_straming_enabled?: boolean;
            /** @example deepgram_stream */
            asr_service?: string;
            asr_deepgram_model?: string;
            asr_deepgram_numerals?: boolean;
            asr_deepgram_punctuate?: boolean;
            asr_deepgram_smart_format?: boolean;
            asr_deepgram_diarize?: boolean;
            silence_timeout?: number;
            voice_provider?: string;
            /** @description External voice ID from the provider. */
            voice_external_id?: string;
            voice_name?: string;
            english_voice_accent?: string;
            speech_speed?: number;
            enable_web_search?: boolean;
            /** @description `false` when not set. */
            web_search_engine?: string | boolean;
            background_noise_enabled?: boolean;
            background_noice_name?: string | boolean;
            background_audio_volume?: number;
            initial_ringing_sound_enabled?: boolean;
            /** @description Whether voicemail detection is on. To change it, send the nested `voicemail.enabled` field when creating or updating the agent. */
            voicemail_enabled?: boolean;
            /** @description Message the agent leaves when voicemail is detected. To change it, send the nested `voicemail.message` field when creating or updating the agent. */
            voicemail_message?: string | boolean;
            is_end_call_enabled?: boolean;
            end_call_condition?: string;
            end_call_message?: string;
            end_call_message_type?: string;
            end_call_message_prompt?: string;
            max_call_duration_in_sec?: number;
            user_idle_threshold_sec?: number;
            first_ideal_message?: string;
            second_ideal_message?: string;
            last_ideal_message?: string;
            is_first_ideal_message_dynamic?: boolean;
            is_second_ideal_message_dynamic?: boolean;
            is_transfer_enabled?: boolean;
            /** @description Allow custom API integrations to transfer live calls. When enabled and a custom API response includes "__omni_transfer_number", the call is transferred to that number immediately. Optional "__omni_transfer_message" sets what the caller hears during the handover. */
            is_custom_api_transfer_enabled?: boolean;
            transfer_options?: {
                number?: string;
                /** @enum {string} */
                type?: "static" | "dynamic";
                backup_numbers?: string[];
                transfer_condition?: string;
                transfer_message?: string;
            }[];
            /** @description Resolved post-call notification configs. One entry per email/webhook destination. */
            post_call_config_ids?: {
                id?: number;
                /** @enum {string} */
                delivery_method?: "Email" | "Webhook";
                /** @description Comma-separated recipients for Email; webhook url for Webhook. */
                destination?: string;
                include_summary?: boolean;
                include_full_conversation?: boolean;
                include_sentiment?: boolean;
                include_extracted_info?: boolean;
                extracted_variables?: {
                    key?: string;
                    description?: string;
                }[];
            }[];
            /** @description IDs of knowledge-base files attached to this agent. */
            attach_file_ids?: number[];
            /** @description Connected integration records (HubSpot, Salesforce, Slack, etc.). */
            integrations?: Record<string, never>[];
            flow_data?: Record<string, never> | boolean;
            bot_action_id?: number | boolean;
            /** @description Whether publishing and version history are enabled for this agent's organization. */
            can_publish?: boolean;
        };
        /** @description Present only when part of the request was not saved as sent: a `call_type` other than `Incoming` or `Outgoing`, a block such as `voice` sent as text or a list, or a `context_breakdown` where no section has a `title` or a `body`. Everything else in the request is saved. Fix the named field and send it again. */
        AgentSaveWarnings: string[];
        /** @description An agent as returned in the agent list. */
        AgentSummary: {
            id?: number;
            name?: string;
            bot_type?: string;
            /** @enum {string} */
            bot_call_type?: "Incoming" | "Outgoing";
            user_id?: number;
            user_name?: string;
            bot_action_name?: string | boolean;
            /** @description Display names of the languages the agent supports. */
            language?: string[];
            /** @description Display name of the agent's voice. */
            voice?: string | boolean;
            voice_provider?: string;
            voice_external_id?: string;
            /** @description `false` when not set. */
            voice_name?: string | boolean;
            english_voice_accent?: string;
            llm_service?: string;
            is_filler_enable?: boolean;
            filler_after_sec?: number;
            /** @description `false` when not set. */
            fillers?: string[] | boolean;
            llm_straming_enabled?: boolean;
            allow_to_delete?: boolean;
            status_of_building_flow?: string;
            dynamic_variables?: Record<string, never>[];
            flow_data?: Record<string, never> | boolean;
            agent_creation_error?: string;
            attach_file_ids?: number[];
            /** @description `false` when not set. */
            attach_file_access_description?: string | boolean;
            integration_ids?: number[];
            integrations?: Record<string, never>[];
            enable_web_search?: boolean;
            /** @description `false` when not set. */
            web_search_engine?: string | boolean;
            post_call_config_ids?: Record<string, never>[];
            is_end_call_enabled?: boolean;
            end_call_condition?: string;
            end_call_message?: string;
            end_call_message_type?: string;
            end_call_message_prompt?: string;
            voicemail_enabled?: boolean;
            screening_detection_enabled?: boolean;
            background_noice_name?: string | boolean;
            background_audio_volume?: number;
            background_noise_enabled?: boolean;
            initial_ringing_sound_enabled?: boolean;
            speech_speed?: number;
            organization_branch_ids?: Record<string, never>[];
            closed_organization_branch_ids?: Record<string, never>[];
        };
        /** @description A saved snapshot of an agent's configuration. */
        AgentVersion: {
            id?: number;
            version_number?: number;
            /** @description Display name of the version. `Auto-saved` for automatic versions and `Backup before restore` for system versions. */
            name?: string;
            note?: string;
            /**
             * @description `manual`: a person saved it, or the agent was published. `system`: a backup taken automatically before a restore.
             * @enum {string}
             */
            kind?: "manual" | "system";
            created_by?: {
                id?: number;
                name?: string;
            };
            /** Format: date-time */
            create_date?: string;
            /** @description At-a-glance counts of what the version contains. */
            summary?: {
                llm_service?: string;
                voice_name?: string;
                bot_type?: string;
                languages?: string[];
                context_sections?: number;
                transfer_options?: number;
                post_call_configs?: number;
                knowledge_files?: number;
                integrations?: number;
                flow_nodes?: number;
            };
            /** @description What changed in this version compared with the previous one. Included when listing versions. `first` is true for the earliest version, which has nothing before it to compare. */
            change_summary?: {
                first?: boolean;
                /** @description Number of settings that changed. */
                count?: number;
                /** @description The changed settings, most useful first. */
                items?: {
                    /** @example Transcription */
                    label?: string;
                    /** @example Cartesia */
                    old?: string | null;
                    /** @example Soniox */
                    new?: string | null;
                }[];
            };
        };
        /** @description A single call log entry. */
        Call: {
            /** @example 3517893 */
            id?: number;
            bot_name?: string;
            organization_branch_name?: string;
            is_bot_response?: boolean;
            /**
             * @description Display-formatted timestamp (`MM/DD/YYYY HH:MM:SS`).
             * @example 05/06/2026 13:31:54
             */
            time_of_call?: string;
            from_number?: string;
            to_number?: string;
            /** @enum {string} */
            call_direction?: "inbound" | "outbound";
            /**
             * @description Name of the OmniDimension carrier that ran the call, as the number shop shows it. `null` when the call ran on a provider you connected yourself, or was not a phone call.
             * @example Carrier 1
             */
            carrier_label?: string | null;
            /** @example completed */
            call_status?: string;
            /**
             * @description Display-formatted duration (`M:S`). `false` when not set.
             * @example 0:42
             */
            call_duration?: string | boolean;
            /**
             * @description How long the call lasted, in seconds. A 1 m 27 s call is `87`.
             * @example 87
             */
            total_call_duration_seconds?: number;
            /**
             * @description The seconds part of the call length. A 1 m 27 s call is `27`. Use `total_call_duration_seconds` for the whole length.
             * @example 27
             */
            call_duration_in_seconds?: number;
            /**
             * @description The whole minutes part of the call length. A 1 m 27 s call is `1`.
             * @example 1
             */
            call_duration_in_minutes?: number;
            /** @description Signed URL to the recording, or `false` if unavailable. */
            recording_url?: string | boolean;
            internal_recording_url?: string | boolean;
            /**
             * @description `false` when not set.
             * @example Voice
             */
            channel_type?: string | boolean;
            /**
             * @description `false` when not set.
             * @example Positive
             */
            sentiment_score?: string | boolean;
            /** @description `false` when not set. */
            sentiment_analysis_details?: string | boolean;
            /** @description Full transcript with `<br/>`-separated turns. */
            call_conversation?: string;
            extracted_variables?: {
                [key: string]: unknown;
            };
            interactions?: {
                [key: string]: unknown;
            }[];
            post_call_actions?: {
                [key: string]: unknown;
            };
            cqs_score?: number;
            prompt_tokens?: number;
            completion_tokens?: number;
            total_tokens?: number;
            model_name?: string | null;
            asr_service?: string | null;
            tts_service?: string | null;
            is_simulation?: boolean;
            is_voicemail?: boolean;
            amd_detected?: boolean;
            hangup_source?: string | null;
            hangup_reason?: string | null;
            /** @description Why a failed call could not be placed, as a fixed code. `country_not_enabled` means the number or line used can't call that country. `null` for every other call. New codes may be added. */
            failure_code?: string | null;
            /** @description The post-call actions this call was dialed with through `__post_call_actions` ([Per-call post-call actions](/docs/per-call-post-call-actions)). When `applied` is not empty, these replaced the agent's own post-call actions for this call, so the agent's Google Sheets, Slack, CRM and other actions did not run. `null` when the call ran the agent's own actions. */
            post_call_override?: null | {
                /** @description The deliveries that ran for this call (email and webhook). */
                applied?: {
                    [key: string]: unknown;
                }[];
                /** @description Items that were sent but dropped, each with its `channel`, `code` and `message`. */
                ignored?: {
                    [key: string]: unknown;
                }[];
            };
            /** @description How the call was started: `campaign` (a bulk-call campaign), `workflow` (a workflow step), `dashboard_test` (a test call from the dashboard), `web_call` (a web or widget call), `chat` (a chat or widget chat), or `api` (anything else, such as the API or SDK). Null for a call with no call request, such as an inbound call. */
            started_by?: ("campaign" | "workflow" | "dashboard_test" | "web_call" | "chat" | "api") | null;
            call_request_id?: {
                [key: string]: unknown;
            };
            /** @description Variables the call was given, such as the bulk-call contact's `custom_variables`. Left out when the list uses `include_details=false`. */
            custom_variables?: {
                [key: string]: unknown;
            };
            /** @description Metadata sent with the call request, such as a bulk-call contact's `metadata`. Not shown to the agent. Left out when the list uses `include_details=false`. */
            metadata?: {
                [key: string]: unknown;
            };
            /** @description ID of the bulk-call campaign that placed the call. Null when the call is not from a campaign. Returned by Get call log only. */
            bulk_call_id?: number | null;
            /** @description Name of the bulk-call campaign that placed the call. Null when the call is not from a campaign. Returned by Get call log only. */
            bulk_call_name?: string | null;
            /** @description What happened to the call transfer (numbers dialed, whether anyone answered). `null` when the agent did not try to transfer. Returned by Get call log only. */
            transfer?: components["schemas"]["CallTransfer"] | null;
            /** @description What each meter was charged on. The call time is rounded up to whole billing pulses before the per-minute rate applies. Returned by Get call log only. */
            billing?: {
                voice_ai?: components["schemas"]["CallLogMeterBilling"];
                telephony?: components["schemas"]["CallLogMeterBilling"];
                /** @description Set when the call was charged at more than one rate, because it used up one block of prepaid credit and continued on the next, each at the rates it was bought at. One item per block, oldest first; their amounts add up to the call cost. Empty for every other call. */
                parts?: components["schemas"]["CallLogBillingPart"][];
            };
        };
        /** @description The part of a call charged from one block of credit, at that block's rates. Amounts and rates are in USD. */
        CallLogBillingPart: {
            /**
             * @description Voice AI seconds charged in this part.
             * @example 102
             */
            voice_seconds?: number;
            /**
             * @description Voice AI rate for this part, USD per minute.
             * @example 1
             */
            voice_rate?: number;
            /**
             * @description Telephony seconds charged in this part. 0 for a call without telephony.
             * @example 0
             */
            telephony_seconds?: number;
            /**
             * @description Telephony rate for this part, USD per minute. 0 for a call without telephony.
             * @example 0
             */
            telephony_rate?: number;
            /**
             * @description What this part cost, USD.
             * @example 1.7
             */
            amount?: number;
        };
        /** @description One meter's billed time. Both values are null for calls charged before pulses were recorded, and for a meter the call was not charged on. */
        CallLogMeterBilling: {
            /**
             * @description Seconds charged, the call time rounded up to whole pulses.
             * @example 180
             */
            billed_seconds?: number | null;
            /**
             * @description The billing pulse in seconds (1, 15, 30 or 60).
             * @example 15
             */
            pulse_seconds?: number | null;
        };
        /** @description Returned instead of `call_log_data` when `summary=day`. Counts and reply times only. */
        CallLogDaySummary: {
            /** Format: date */
            date_from?: string;
            /** Format: date */
            date_to?: string;
            /** @description Your account's time zone, which the days are counted in. */
            time_zone?: string;
            /** @description One entry per day that had calls, oldest first. */
            days?: {
                /** Format: date */
                date?: string;
                calls?: number;
                /** @description Calls per `started_by` value. `none` counts calls with no call request, such as inbound calls. */
                started_by?: {
                    campaign?: number;
                    workflow?: number;
                    dashboard_test?: number;
                    web_call?: number;
                    chat?: number;
                    api?: number;
                    none?: number;
                };
                /** @description `with`: calls dialed with their own post-call actions, which replaced the agent's. `without`: the rest. */
                post_call_override?: {
                    with?: number;
                    without?: number;
                };
                /** @description Per post-call channel used in the range (`webhook`, `email`, `hubspot`, `slack`, `salesforce`, `zoho_bigin`, `google_sheets`, `whatsapp`): calls with a `sent`, `failed`, `pending` (queued) or `other` delivery, and `none`, calls with no delivery on that channel. A call with a failed and a later sent delivery counts in both. Deliveries count on the day the delivery was created, usually minutes after the call, so a call just before midnight can count on the next day. */
                deliveries?: {
                    [key: string]: {
                        sent?: number;
                        failed?: number;
                        pending?: number;
                        other?: number;
                        none?: number;
                    };
                };
                replies?: components["schemas"]["CallLogDayReplies"];
                calls_with?: components["schemas"]["CallLogDayMoments"];
            }[];
            /** @description The same reply and call numbers over the whole range, per agent version that served the calls. Numbered versions come first, then `version: null` for calls made while the agent had no published version. */
            versions?: {
                version?: number | null;
                calls?: number;
                replies?: components["schemas"]["CallLogDayReplies"];
                calls_with?: components["schemas"]["CallLogDayMoments"];
            }[];
        };
        /** @description The agent's replies to the caller. Greetings, "are you there?" prompts and replies the call could not time reliably are not counted. */
        CallLogDayReplies: {
            /** @description Replies counted. */
            measured?: number;
            /** @description Median time from the caller stopping to the agent starting to speak. Null when no reply was measured. */
            median_ms?: number | null;
            /** @description 90th percentile of the same time. Null when no reply was measured. */
            p90_ms?: number | null;
            /** @description Replies by the step that took longest: hearing the caller (`speech_recognition`), the AI answer (`ai_response`) or the voice (`voice_generation`). */
            slowest_step?: {
                speech_recognition?: number;
                ai_response?: number;
                voice_generation?: number;
            };
        };
        /** @description Calls with at least one of these moments, as Get call events reports them: the caller's words ignored, the agent cut off, or a fallback to a backup provider. */
        CallLogDayMoments: {
            words_ignored?: number;
            cut_off?: number;
            fallback?: number;
        };
        /** @description One Calendly event type. */
        CalendlyEventType: {
            uri?: string;
            name?: string;
            duration_minutes?: number | null;
            scheduling_url?: string;
            /** @description The questions Calendly asks the invitee when booking, in order. */
            custom_questions?: {
                question?: string;
                required?: boolean;
                position?: number;
                /** @description Calendly's question type, such as `text` or `single_select`. */
                type?: string;
                /** @description The allowed answers, for a question with choices. */
                options?: string[];
            }[];
        };
        SupportCase: {
            case_number: string;
            title: string;
            description: string;
            /** @enum {string} */
            type: "bug" | "feature_request";
            /**
             * @description You file with `critical`, `high` or `medium`; support may set `low`.
             * @enum {string}
             */
            priority: "critical" | "high" | "medium" | "low";
            status: string;
            status_label: string;
            /** Format: date-time */
            created_at: string;
            messages: {
                /** Format: date-time */
                date?: string;
                author?: string;
                body?: string;
                from_customer?: boolean;
                from_support?: boolean;
            }[];
        };
        /**
         * @description Your organization's plan, its add-ons, its concurrency, the features
         *     the plan includes, and the phone numbers that renew soon.
         */
        AccountPlan: {
            organization?: {
                id?: number;
                name?: string;
            };
            /** @description Facts about the account, for support. */
            account?: {
                /**
                 * Format: date-time
                 * @description When your organization was created.
                 */
                created_at?: string;
                /** @description `true` when your organization has an active plan or any user of your organization has made a successful payment. */
                paid?: boolean;
                /** @description Your organization's calls in the last 7 calendar days (UTC), today included. */
                calls_last_7_days?: number;
                /** @description Your organization's calls in the last 30 calendar days (UTC), today included. */
                calls_last_30_days?: number;
            };
            plan?: {
                id?: number | null;
                /** @description Name of the active plan. */
                name?: string | null;
                billing_interval?: string | null;
                /** @description Whether the account still has usage-based billing from an earlier plan. New plans don't include it. */
                is_usage_based?: boolean;
                /** @description Status of the plan's subscription, for example `active`, `past_due` or `canceled`. */
                subscription_status?: string | null;
                /**
                 * Format: date-time
                 * @description When an active subscription renews.
                 */
                renews_at?: string | null;
                /**
                 * Format: date-time
                 * @description When a subscription that is not renewing runs out. `null` while it renews.
                 */
                expires_at?: string | null;
            };
            /** @description Concurrency add-ons that are live, plus the ones that ended in the last 30 days. */
            add_ons?: {
                /** @enum {string} */
                type?: "concurrency";
                /** @description Where the add-on came from, for example `Purchased Concurrency` or `Subscription Plan`. */
                name?: string;
                /** @description Concurrent calls the add-on gives. */
                quantity?: number;
                /** @enum {string} */
                status?: "active" | "grace" | "expired";
                /** Format: date-time */
                expires_at?: string | null;
                auto_renew?: boolean;
            }[];
            concurrency?: {
                /** @description Calls your organization can run at once. */
                limit?: number;
                /** @description Calls running now. */
                in_use?: number;
                /** @description Calls you can start now. */
                available?: number;
            };
            /** @description Each feature sold on plans, and whether your plan includes it. */
            features?: {
                /** @example whatsapp */
                key?: string;
                /** @example WhatsApp */
                name?: string;
                /** @description Whether your organization has the feature. */
                available?: boolean;
            }[];
            /** @description Phone numbers bought from us that renew in the next 14 days, soonest first. */
            numbers_renewing_soon?: {
                phone_number?: string;
                /** Format: date-time */
                renews_at?: string;
                /** @description `false` when the number is set to be released on its date instead. */
                auto_renew?: boolean;
                /** @description What the renewal costs. `0` when `auto_renew` is `false`. */
                renewal_cost_usd?: number;
                /**
                 * @description Whether your balance covers this renewal, after the renewals
                 *     due before it. `null` when `auto_renew` is `false`.
                 */
                wallet_covers?: boolean | null;
            }[];
        };
        /** @description A bulk-call campaign. */
        BulkCallSummary: {
            /** @example 11880 */
            id?: number;
            name?: string;
            /** @example ai_agent */
            campaign_type?: string;
            user_id?: number;
            user_name?: string;
            bot_id?: number;
            bot_name?: string;
            /**
             * @description The campaign's outbound number as display text, for any carrier
             *     (the name is historical). A rotating pool reads like
             *     `+15551234567 +2 more`. For code, read `attached_phone_number`.
             */
            twilio_number?: string;
            /**
             * @description The number the campaign dials from now, in E.164: the current
             *     number of a rotating pool, else the campaign's own number. `null`
             *     when your key may not read that number.
             * @example +15551234567
             */
            attached_phone_number?: string | null;
            /**
             * @description ID of `attached_phone_number`, the same ID you pass as
             *     `phone_number_id` when creating a campaign. `null` when your key
             *     may not read that number.
             * @example 2041
             */
            attached_phone_number_id?: number | null;
            /**
             * @description ID of the agent attached to `attached_phone_number` right now.
             *     `bot_id` is the agent the campaign calls with; the two can differ,
             *     because any of your numbers can call for a campaign. `null` when the
             *     number has no agent or your key may not read it.
             * @example 6337
             */
            attached_bot_id?: number | null;
            /** @example completed */
            status?: string;
            is_scheduled?: boolean;
            scheduled_datetime?: string | null;
            recording_file_name?: string | null;
            failed_reason?: string | boolean;
            concurrent_call_limit?: number;
            total_calls?: number;
            completed_calls?: number;
            total_calls_made?: number;
            total_calls_to_dispatch?: number;
            total_pending_calls?: number;
            total_not_reachable_calls?: number;
            total_call_transfer_count?: number;
            create_date?: string;
        };
        /** @description One contact's result inside a bulk-call campaign. */
        BulkCallLine: {
            /** @description Id of this contact row in the campaign. */
            id?: number;
            to_number?: string;
            /**
             * @description The number this contact was called from. With a rotation pool this
             *     varies between contacts.
             */
            from_number?: string;
            call_status?: string;
            interaction_status?: string;
            failed_reason?: string | null;
            /** @description `YYYY-MM-DD HH:MM:SS`, UTC. */
            dispatched_at?: string | null;
            /** @description The variables submitted with this contact. */
            custom_variables?: {
                [key: string]: unknown;
            };
            metadata?: {
                [key: string]: unknown;
            };
            retry_attempt?: number;
            retry_scheduled?: boolean;
            retry_scheduled_datetime?: string | null;
            reschedule_requested?: boolean;
            reschedule_datetime?: string | null;
            reschedule_status?: string;
            /**
             * @description Null until the contact has actually been called, so a queued or
             *     skipped row has no `call`.
             */
            call?: {
                /**
                 * @description Fetch the transcript with `GET /calls/logs/{recording_id}`. The
                 *     transcript is not included here on purpose: they reach 212 KB,
                 *     which would make a full page tens of megabytes.
                 */
                recording_id?: number;
                time_of_call?: string;
                duration_seconds?: number;
                duration_minutes?: number;
                recording_url?: string;
                call_status?: string;
                sentiment_score?: string;
                /** @description What the agent extracted during this call. */
                extracted_variables?: {
                    [key: string]: unknown;
                };
                is_voicemail?: boolean;
                answering_machine_detected?: boolean;
            } | null;
        };
        /** @description One number in a campaign's rotation pool. */
        BulkCallPoolNumber: {
            /**
             * @description This number's id within the pool. Use it to pause or resume the
             *     number. It is not the `phone_number_id`.
             */
            assignment_id?: number;
            phone_number_id?: number;
            phone_number?: string;
            /** @description Rotation order. Lowest dials first. */
            sequence?: number;
            /** @description A paused number stays in the pool and is skipped. */
            is_active?: boolean;
            /** @description Exactly one number in a pool is dialing at a time. */
            is_dialing_now?: boolean;
            /** @description Lifetime calls from this number in this campaign. */
            calls_dispatched?: number;
            /**
             * @description Calls since this number last became active. `fixed_count` rotation
             *     compares this against `calls_per_number`, so this is the one to
             *     watch for the next rotation.
             */
            calls_this_cycle?: number;
            /** @description Null until enough calls have been placed to score it. */
            health_score?: number | null;
        };
        /** @description A bulk-call campaign with configuration, execution stats, and the active number pool. */
        BulkCallDetail: {
            /** @description Only with `include_history=true`. The campaign's activity, newest first. */
            history?: {
                activity_type?: string;
                description?: string;
                user_name?: string;
                initiated_by?: string;
                created_at?: string;
                total_calls?: number;
                completed_calls?: number;
                failed_calls?: number;
            }[];
            /** @description Campaign ID. */
            id?: number;
            /** @description Campaign name. */
            name?: string;
            /** @description Campaign type. Typically `ai_agent` for agent-driven campaigns. */
            campaign_type?: string;
            /** @description ID of the user who owns the campaign. */
            user_id?: number;
            /** @description Display name of the owning user. */
            user_name?: string;
            /** @description ID of the agent that handles calls for this campaign. */
            bot_id?: number;
            /** @description Name of the agent. */
            bot_name?: string;
            /** @description Outbound number used for the campaign (E.164 format). */
            twilio_number?: string;
            /** @description Current campaign status (e.g. `draft`, `scheduled`, `in_progress`, `paused`, `completed`, `cancelled`). */
            status?: string;
            /** @description True when the campaign is scheduled to start at a future time. */
            is_scheduled?: boolean;
            /** @description True for dynamic campaigns that source contacts via webhook. */
            is_dynamic?: boolean;
            /** @description Scheduled start time, formatted in the campaign timezone. Null when not scheduled. */
            scheduled_datetime?: string | null;
            /** @description IANA timezone the campaign was scheduled in. */
            timezone?: string;
            /** @description ID of the uploaded contact list file, if any. */
            recording_file_id?: number | null;
            /** @description Filename of the uploaded contact list, if any. */
            recording_file_name?: string | null;
            /** @description Reason the campaign failed to start, or `false` when there is none. */
            failed_reason?: string | boolean;
            /** @description Why a paused campaign is paused: `human` (a person paused it), `balance` (the account ran out of balance), or `no_number` (every number it called from was released). Null unless the campaign is paused. */
            pause_reason?: ("human" | "balance" | "no_number") | null;
            /** @description Whether failed calls are automatically retried. */
            auto_retry?: boolean;
            /**
             * @deprecated
             * @description Deprecated: `immediately`, `next_day` or `scheduled_time`. It may not match what the campaign does; read `retry_steps`.
             */
            auto_retry_schedule?: string;
            /**
             * @deprecated
             * @description Deprecated: days, with `scheduled_time`. It may not match what the campaign does; read `retry_steps`.
             */
            retry_schedule_days?: number;
            /**
             * @deprecated
             * @description Deprecated: hours, with `scheduled_time`. It may not match what the campaign does; read `retry_steps`.
             */
            retry_schedule_hours?: number;
            /** @description Total retries already performed. */
            retry_count?: number;
            /** @description Maximum retries allowed per contact. With `retry_steps`, this is the number of steps. */
            retry_limit?: number;
            /**
             * @description The campaign's retry schedule: one delay per retry, in order. Retry
             *     1 waits for the first step, retry 2 for the second, and so on.
             *     Empty when the campaign has no retry schedule.
             */
            retry_steps?: {
                /** @description How long to wait, in `unit`. `0` retries right away. */
                delay?: number;
                /** @enum {string} */
                unit?: "minutes" | "hours" | "days";
                /**
                 * @description Time of day, `HH:MM` in `daily_stop_timezone` (the
                 *     campaign's `timezone` when `enable_daily_hard_stop` is
                 *     off), on a `days` step only. Absent when the step has no
                 *     time.
                 */
                at?: string;
            }[];
            /** @description Whether contacts can request a reschedule mid-call. */
            enabled_reschedule_call?: boolean;
            /** @description Maximum number of calls running in parallel. */
            concurrent_call_limit?: number;
            /** @description Whether the campaign pauses each day at `daily_stop_time`. */
            enable_daily_hard_stop?: boolean;
            /** @description Daily hard-stop time as a float-of-day (e.g. 18.5 = 18:30). */
            daily_stop_time?: number;
            /** @description Daily hard-stop time formatted as `HH:MM`. */
            daily_stop_time_formatted?: string;
            /** @description IANA timezone for the daily hard-stop. */
            daily_stop_timezone?: string;
            /** @description Whether the campaign auto-resumes each day at `daily_start_time`. */
            enable_daily_auto_start?: boolean;
            /** @description Daily auto-start time as a float-of-day. */
            daily_start_time?: number;
            /** @description Daily auto-start time formatted as `HH:MM`. */
            daily_start_time_formatted?: string;
            /** @description IANA timezone for the daily auto-start. */
            daily_start_timezone?: string;
            /** @description Custom variables exposed to the agent for each contact. */
            variable_config?: {
                /** @description Variable ID. */
                id?: number;
                /** @description Variable name as referenced in the agent prompt. */
                variable_name?: string;
                /** @description Variable data type (e.g. `text`, `number`, `enum`). */
                variable_type?: string;
                /** @description Allowed values when `variable_type` is `enum`; `false` otherwise. */
                enum_values?: string[] | boolean;
            }[];
            /** @description How outbound numbers rotate across the pool: `none`, `fixed_count`, `cpr_threshold`, or `both`. */
            rotation_strategy?: string;
            /** @description Calls placed on a single number before rotating. */
            calls_per_number?: number;
            /** @description Health-score threshold below which a number is skipped during rotation. */
            rotation_health_threshold?: number;
            /** @description Fallback behavior when no healthy number is available: `pause` or `continue_best`. */
            rotation_fallback?: string;
            /** @description Whether a repeat call to the same person goes out from a different pool number than the one that called them last. */
            call_back_from_different_number?: boolean;
            /** @description Whether contacts whose number the carrier called invalid in the last 14 days are skipped. */
            skip_known_invalid_numbers?: boolean;
            /**
             * @description Which connected calls with no conversation are also retried. `off` retries none.
             * @enum {string}
             */
            retry_unanswered?: "off" | "no_reply" | "no_reply_or_short" | "model";
            /** @description Under `no_reply_or_short`, a call this long or shorter (in seconds) counts as unanswered. */
            retry_unanswered_max_seconds?: number;
            /** @description ID of the number assignment currently dispatching calls. Null when idle. */
            current_number_assignment_id?: number | null;
            /** @description Number of phone numbers configured in the rotation pool. */
            number_pool_size?: number;
            /** @description Phone numbers available for outbound rotation. */
            number_pool?: {
                /** @description Pool assignment ID. */
                id?: number;
                /** @description Underlying phone-number record ID. */
                phone_number_id?: number;
                /** @description The phone number in E.164 format. */
                phone_number?: string;
                /** @description Display label for the number. */
                phone_number_name?: string;
                /** @description Position of the number in the rotation order. */
                sequence?: number;
                /** @description Whether the number is currently eligible for dispatch. */
                is_active?: boolean;
                /** @description Calls dispatched on this number in this campaign. */
                calls_dispatched?: number;
                /** @description Calls answered on this number in this campaign. */
                calls_picked_up?: number;
                /** @description Rolling call-pickup rate. Null until enough calls have been dispatched. */
                rolling_cpr?: number | null;
                /** @description Computed health score for the number. Null when not yet computed. */
                health_score?: number | null;
            }[];
            /** @description Total contacts in the campaign. */
            total_calls?: number;
            /** @description Contacts still eligible for dispatch (excludes skipped). */
            total_calls_to_dispatch?: number;
            /** @description Calls dispatched so far (excludes pending, in-progress, skipped, retry-scheduled). */
            total_calls_made?: number;
            /** @description Calls that finished (any non-pending, non-skipped status). */
            completed_calls?: number;
            /** @description Calls in `Pending` or `In Progress` state. */
            pending_calls?: number;
            /** @description Calls that ended with status `Failed`. */
            failed_calls?: number;
            /** @description Calls explicitly skipped (e.g. duplicates, opt-outs). */
            skipped_calls?: number;
            /** @description Calls flagged as `No/Low Interaction`. */
            low_interaction_calls?: number;
            /** @description Same as `low_interaction_calls`. Kept for backward compatibility. */
            no_low_interaction_calls?: number;
            /** @description Pending plus in-progress count. */
            total_pending_calls?: number;
            /** @description Calls that ended with `failed`, `no-answer`, or `busy`. */
            total_not_reachable_calls?: number;
            /** @description Skipped count (matches `skipped_calls`). */
            total_skipped_calls?: number;
            /** @description Calls that completed with a reschedule request. */
            total_reschedule_calls?: number;
            /** @description Calls where the agent transferred to a human. */
            total_call_transfer_count?: number;
            /** @description Total campaign cost in the user's currency. */
            total_call_cost?: number;
            /** @description Voice-AI portion of the cost. */
            total_voiceai_cost?: number;
            /** @description Telephony portion of the cost. */
            total_telephony_cost?: number;
            /** @description Sum of call durations in seconds. */
            total_duration_seconds?: number;
            /** @description Average call duration across picked-up calls. */
            avg_duration_seconds?: number;
            /** @description Inbound calls received during the campaign window. */
            incoming_calls?: number;
            /** @description Total contact rows in the campaign list. */
            total_lines?: number;
            /** @description Calls that were answered (completed or completed-with-reschedule). */
            calls_picked_up?: number;
            /** @description Map of per-status counts. Keys are call statuses (e.g. `completed`, `Pending`, `no-answer`, `busy`, `Failed`, `Skipped`); values are integer counts. */
            call_status_counts?: {
                [key: string]: number;
            };
            /** @description Campaign creation timestamp in the user's timezone. */
            create_date?: string;
            /** @description Last update timestamp in the user's timezone. */
            write_date?: string;
        };
        /** @description A file uploaded to the knowledge base. */
        KnowledgeBaseFile: {
            /** @example 17686 */
            id?: number;
            /** @example customer_call.mp3 */
            name?: string;
            /** @example customer_call.mp3 */
            original_filename?: string;
            /** @description Size in bytes. */
            file_size?: number;
            /** @example audio/mpeg */
            mime_type?: string;
            /**
             * Format: uri
             * @description `false` when no download link could be signed.
             */
            download_url?: string | boolean;
            /** @example uploaded */
            upload_status?: string;
            /** @example 04/11/2026 16:24:00 */
            upload_date?: string;
            user_name?: string;
            user_id?: number;
            organization_id?: number;
        };
        /** @description A phone number on the account. */
        PhoneNumber: {
            /** @example 3360 */
            id?: number;
            /**
             * @description What the number serves. `voice` for calls, `whatsapp` when WhatsApp is connected to it.
             * @example [
             *       "voice",
             *       "whatsapp"
             *     ]
             */
            channels?: ("voice" | "whatsapp")[];
            name?: string;
            user_id?: number;
            user_name?: string;
            /** @example +15551234567 */
            phone_number?: string;
            /**
             * @description ID of the inbound agent: it answers calls to this number, and SMS
             *     and WhatsApp replies use it too. `false` if none.
             */
            active_bot_id?: number | boolean;
            /**
             * @description ID of the outbound agent: the agent a bulk call from this number runs
             *     when it names no `bot_id`. `false` if none, in which case such a bulk
             *     call uses the inbound agent (`active_bot_id`).
             */
            outbound_bot_id?: number | boolean;
            /** @description Name of the inbound agent. `null` when none is attached, or when the agent belongs to another account. */
            active_bot_name?: string | null;
            /** @description Whether a number bought from us renews automatically at `expiry_date`. `null` for a number you imported. */
            auto_renew?: boolean | null;
            /** @description Status of the number owner's KYC (identity check) with the number's carrier, such as `not_started`, `pending` or `completed`. Values differ by carrier. `null` for an imported number, a carrier with no KYC check, or when the API key's user is not the number's owner. */
            kyc_status?: string | null;
            /** @example 05/01/2026 11:04:56 */
            purchase_date?: string;
            expiry_date?: string | boolean;
            location?: string;
            /**
             * @description How this number is connected. Not a fixed list: the set grows as
             *     providers are added, so treat the value as a label rather than
             *     validating against specific values.
             */
            number_provider?: string;
            /**
             * @description Name of the carrier, as the number shop shows it. `null` for a number you connected from your own provider.
             * @example Carrier 1
             */
            carrier_label?: string | null;
            number_source?: string;
            is_manually_imported?: boolean;
            can_message?: boolean;
            call_sid?: string | boolean;
            session_start_time?: string | null;
            telephony_did_id?: number | null;
            health_score?: number | null;
            health_score_computed_at?: string | null;
            health_score_details?: Record<string, never> | null;
            sip_host?: string | boolean;
            sip_port?: string | boolean;
            sip_username?: string | boolean;
            sip_trunk_name?: string | boolean;
            sip_id?: string | boolean;
            exotel_phone_number?: string | boolean;
            exotel_subdomain?: string | boolean;
            exotel_account_sid?: string | boolean;
            exotel_app_id?: string | boolean;
            is_phone_wa?: boolean;
            is_cloud_wa?: boolean;
            wa_wbaid?: string | boolean;
            wa_app_id?: string | boolean;
            wa_business_id?: string | boolean;
        };
        PhoneNumberProvider: {
            /** @description Send this as `provider` in the import, and as the name of the object that holds the fields. */
            provider?: string;
            name?: string;
            description?: string;
            /** @description False when the provider needs SIP trunking and your account doesn't have it. */
            available?: boolean;
            /** @description What to do in the provider's own panel before the import. Empty when there is nothing to set up. */
            setup_steps?: string[];
            guide_url?: string;
            fields?: {
                name?: string;
                /** @enum {string} */
                type?: "string" | "integer" | "boolean";
                required?: boolean;
                /** @description True for a password or token. Don't show it or log it. */
                secret?: boolean;
                description?: string;
                example?: string;
                default?: string | number | boolean;
                /** @description The only values accepted, when there is a fixed list. */
                options?: string[];
            }[];
        };
        Provider: {
            id?: number;
            name?: string;
            /** @description Brand of the underlying service (e.g. `openai` for LLMs). `false` when not set. */
            provider_name?: string | boolean;
            is_premium?: boolean;
            /** @enum {string} */
            service_type?: "LLM" | "STT" | "TTS";
            is_active?: boolean;
        };
        Voice: {
            id?: number | null;
            name?: string;
            display_name?: string;
            service?: string;
            /** Format: uri */
            sample_url?: string;
            tags?: string[];
            /** @description Origin marker (e.g. `external` for community voices). */
            source?: string;
            /** @description Identifier on the upstream provider. */
            external_id?: string;
            description?: string;
            /** @description The voice's gender, such as `female` or `male`, or null when not set. */
            gender?: string | null;
            /** @description Languages this voice is recommended for, by display name. Empty for a voice that is not featured. */
            featured_languages?: string[];
        };
        /** @description A single voice's metadata. */
        VoiceDetail: {
            id?: number | null;
            name?: string;
            display_name?: string;
            service?: string;
            /** Format: uri */
            sample_url?: string;
        };
        /** @description A test simulation for an agent. */
        Simulation: {
            /** @example 772 */
            id?: number;
            name?: string;
            /** @description The agent under test. */
            bot_id?: {
                id?: number;
                name?: string;
            };
            /** @enum {string} */
            status?: "Draft" | "Pending" | "In Progress" | "Calculating Summary" | "Completed" | "Stopped";
            number_of_call_to_make?: number;
            concurrent_call_count?: number;
            max_call_duration_in_minutes?: number;
            /** @description Scenario records attached to this simulation. */
            scenarios_ids?: {
                [key: string]: unknown;
            }[];
            what_went_wrong?: string | boolean;
            suggestions_for_improvement?: string | boolean;
            prompt_suggestion?: string | boolean;
            is_auto_prompt_suggestions_applied?: boolean;
            how_many_scenario_to_generate?: number;
            summary?: string | boolean;
            analyticsData?: {
                Positive?: number;
                Negative?: number;
                Neutral?: number;
            };
            total_simulation_remaining_records?: number;
            total_simulation_in_progress_records?: number;
            total_simulation_finished_records?: number;
            total_records?: number;
            /**
             * @description Single-element array containing the progress percentage (0-100). Quirky shape preserved for backwards compatibility.
             * @example [
             *       0
             *     ]
             */
            progress?: number[];
            simulation_call_recording?: {
                [key: string]: unknown;
            }[];
            can_stop?: boolean;
            active_calls_count?: number;
            /** @example 05/06/2026 13:31:54 */
            create_date?: string;
        };
        ExtractedVariable: {
            /**
             * @description Unique identifier for the variable in the post-call payload.
             * @example customer_issue
             */
            key: string;
            /**
             * @description Instruction for the model on what to pull out of the conversation.
             * @example Identify the main issue the customer is experiencing.
             */
            prompt: string;
        };
        /**
         * @description Side effects that fire once the call ends: email, webhook, Omni CRM,
         *     Cloud WhatsApp, a workflow, Google Sheets, Slack, Salesforce, HubSpot
         *     or Zoho Bigin.
         */
        PostCallActions: {
            email?: {
                enabled?: boolean;
                /**
                 * @description Email addresses that should receive the notification.
                 * @example [
                 *       "support@example.com"
                 *     ]
                 */
                recipients?: string[];
                /** @description Which sections to include in the email body. */
                include?: ("summary" | "extracted_variables" | "fullConversation" | "sentiment")[];
                /** @description Variables the model should pull out of the conversation for the email. */
                extracted_variables?: components["schemas"]["ExtractedVariable"][];
                /**
                 * @description Call outcomes that should fire this action. Omit to
                 *     use the default (`completed`, `voicemail_detected`).
                 *     Pass an explicit list to also include failed calls,
                 *     no-answers, busy signals, etc.
                 * @example [
                 *       "completed",
                 *       "voicemail_detected"
                 *     ]
                 */
                trigger_call_statuses?: ("completed" | "voicemail_detected" | "failed" | "no-answer" | "busy" | "canceled")[];
            };
            webhook?: {
                enabled?: boolean;
                /**
                 * Format: uri
                 * @description Endpoint that receives a POST with the call payload.
                 * @example https://your-webhook-endpoint.com/omnidim-callback
                 */
                url?: string;
                /** @description Which sections to include in the webhook body. */
                include?: ("summary" | "extracted_variables" | "fullConversation" | "sentiment")[];
                /** @description Variables the model should pull out of the conversation for the webhook. */
                extracted_variables?: components["schemas"]["ExtractedVariable"][];
                /**
                 * @description Call outcomes that should fire this webhook. Omit to
                 *     use the default (`completed`, `voicemail_detected`).
                 * @example [
                 *       "completed",
                 *       "failed"
                 *     ]
                 */
                trigger_call_statuses?: ("completed" | "voicemail_detected" | "failed" | "no-answer" | "busy" | "canceled")[];
            };
            omni_crm?: components["schemas"]["PostCallActionCommon"] & Record<string, never>;
            cloud_whatsapp?: components["schemas"]["PostCallActionCommon"] & {
                /**
                 * @description The id of your organization's Cloud WhatsApp number the
                 *     message is sent from.
                 */
                phone_number_id?: number;
                /**
                 * @description An approved template on that number. A template that is not
                 *     approved, or that belongs to another number, is refused.
                 */
                template_id?: number;
                /** @description Which extracted variable fills each template placeholder. */
                template_variables?: {
                    /**
                     * @description The placeholder number, as a string.
                     * @example 1
                     */
                    index?: string;
                    /**
                     * @description The key of the extracted variable whose value fills this placeholder.
                     * @example customer_name
                     */
                    extracted_var?: string;
                }[];
                /** @description One or more templates to send, each with its variable mapping. */
                templates?: components["schemas"]["CloudWhatsAppTemplate"][];
            };
            workflow?: components["schemas"]["PostCallActionCommon"] & {
                /** @description The id of the workflow to run. */
                workflow_id?: number;
            };
            google_sheets?: components["schemas"]["PostCallActionCommon"] & {
                /** @description Required. The id of your Google Sheets integration. */
                integration_id?: number;
                /** @description Required. The id in the sheet's URL, the part after `/d/`. */
                spreadsheet_id?: string;
                spreadsheet_name?: string;
                /** @description The tab to append to. Defaults to `Sheet1`. */
                worksheet_name?: string;
            };
            slack?: components["schemas"]["PostCallActionCommon"] & {
                /** @description Required. The id of your Slack integration. */
                integration_id?: number;
                /** @description The channel id. Send this or `channel_name`. */
                channel_id?: string;
                /** @description The channel name. Send this or `channel_id`. */
                channel_name?: string;
            };
            salesforce?: components["schemas"]["PostCallActionCommon"] & {
                /** @description Required. The id of your Salesforce integration. */
                integration_id?: number;
                /**
                 * @description Defaults to `Lead`.
                 * @enum {string}
                 */
                object_name?: "Lead" | "Contact" | "Account" | "Opportunity" | "Case" | "Task" | "Product";
                /**
                 * @description `upsert` finds the record by the caller's number and updates
                 *     it or creates it. `create` creates a new record every call.
                 *     Defaults to `create`.
                 * @enum {string}
                 */
                action?: "create" | "upsert";
                /**
                 * @description `upsert` only: the phone field the caller's number is looked up in. Defaults to `Phone`.
                 * @example Phone
                 */
                match_field?: string;
                /** @description Log the call on the record, with the summary and recording link. Defaults to false. */
                log_call?: boolean;
                /** @description Add the call summary as a note on the record. Defaults to false. */
                add_note?: boolean;
            };
            hubspot?: components["schemas"]["PostCallActionCommon"] & {
                /** @description Required. The id of your HubSpot integration. */
                integration_id?: number;
                /**
                 * @description Required.
                 * @enum {string}
                 */
                object_name?: "contact" | "company" | "deal" | "ticket";
            };
            zoho_bigin?: components["schemas"]["PostCallActionCommon"] & {
                /** @description Required. The id of your Zoho Bigin integration. */
                integration_id?: number;
                /** @description Log the call. Defaults to true. */
                create_call_log?: boolean;
                /** @description Update a matching contact with what the call captured. Defaults to true. */
                update_contact?: boolean;
                /** @description Create a contact when no contact matches. Defaults to true. */
                create_contact?: boolean;
            };
        };
        /**
         * @description One connected integration. Besides the fields below, each type adds
         *     its own settings, for example `slack_channels` for Slack or
         *     `google_sheets_email` for Google Sheets.
         */
        Integration: {
            /** @description Use it as `integration_id` in a post-call action. */
            id?: number;
            name?: string;
            /**
             * @description The kind of integration.
             * @example google_sheets
             */
            integration_type?: string;
            user_id?: number;
            user_name?: string;
            organization_id?: number;
            organization_name?: string;
        } & {
            [key: string]: unknown;
        };
        /**
         * @description One query or body parameter of a custom API. With `isLLMGenerated`
         *     true the agent fills the value from the conversation, guided by
         *     `description`. With it false, the text in `description` is sent as a
         *     fixed value.
         */
        CustomApiParam: {
            /** @description The parameter name your endpoint expects. */
            key: string;
            /** @description What the agent should put here, or the fixed value when `isLLMGenerated` is false. */
            description?: string;
            /**
             * @default string
             * @enum {string}
             */
            type: "string" | "number" | "boolean" | "object" | "array";
            /** @description Whether the agent must supply this parameter. */
            required?: boolean;
            /**
             * @description Let the agent fill this value from the conversation.
             * @default true
             */
            isLLMGenerated: boolean;
            /** @description Nested fields of an `object` or `array` body parameter. Query parameters have no children. */
            children?: components["schemas"]["CustomApiParam"][];
        };
        IntegrationCreated: {
            success?: boolean;
            message?: string;
            /** @description Use it as `integration_id` to attach the integration to an agent. */
            integration_id?: number;
            /** @description The new integration. Stored credentials read `********`. */
            integration?: components["schemas"]["Integration"];
        };
        IntegrationChanged: {
            success?: boolean;
            message?: string;
        };
        /**
         * @description One post-call action. `type` picks the channel; send the fields of
         *     that channel plus any of the shared ones. `type` is required when
         *     adding an action; an update sends only the fields it changes.
         */
        PostCallActionInput: {
            user_id?: components["schemas"]["ClientUserId"];
            /**
             * @description The channel. It cannot change after the action is created:
             *     delete it and add a new one. `google_sheets`, `slack`,
             *     `salesforce`, `hubspot` and `zoho_bigin` deliver through an
             *     account connected in the dashboard: pass its id as
             *     `integration_id` (see List integrations).
             * @enum {string}
             */
            type?: "email" | "webhook" | "omni_crm" | "cloud_whatsapp" | "workflow" | "google_sheets" | "slack" | "salesforce" | "hubspot" | "zoho_bigin";
            /**
             * @description `google_sheets`, `slack`, `salesforce`, `hubspot`, `zoho_bigin`
             *     only, required: the id of your integration of that type.
             */
            integration_id?: number;
            /**
             * @description `google_sheets` only, required: the id in the sheet's URL, the
             *     part after `/d/`.
             * @example 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms
             */
            spreadsheet_id?: string;
            /** @description `google_sheets` only: the sheet's name, for display. */
            spreadsheet_name?: string;
            /**
             * @description `google_sheets` only: the tab to append to. Defaults to `Sheet1`.
             * @example Calls
             */
            worksheet_name?: string;
            /**
             * @description `slack` only: the channel id. Send this or `channel_name`.
             * @example C08RTQ1NY81
             */
            channel_id?: string;
            /**
             * @description `slack` only: the channel name. Send this or `channel_id`.
             * @example sales
             */
            channel_name?: string;
            /**
             * @description `salesforce`: `Lead` (default), `Contact`, `Account`,
             *     `Opportunity`, `Case`, `Task` or `Product`. `hubspot`, required:
             *     `contact`, `company`, `deal` or `ticket`. Both send a fixed set of
             *     fields for the chosen object, so they take no `extracted_variables`.
             */
            object_name?: string;
            /** @description `zoho_bigin` only: log the call in Zoho Bigin. Defaults to true. */
            create_call_log?: boolean;
            /** @description `zoho_bigin` only: update a matching contact with what the call captured. Defaults to true. */
            update_contact?: boolean;
            /** @description `zoho_bigin` only: create a contact when no contact matches. Defaults to true. */
            create_contact?: boolean;
            /**
             * @description `salesforce` only: `upsert` finds the record by the caller's number
             *     and updates it or creates it. `create` creates a new record every
             *     call. Defaults to `create`.
             * @enum {string}
             */
            action?: "create" | "upsert";
            /**
             * @description `salesforce` only, with `upsert`: the phone field the caller's number is looked up in. Defaults to `Phone`.
             * @example Phone
             */
            match_field?: string;
            /** @description `salesforce` only: log the call on the record, with the summary and recording link. Defaults to false. */
            log_call?: boolean;
            /** @description `salesforce` only: add the call summary as a note on the record. Defaults to false. */
            add_note?: boolean;
            /**
             * @description `email` only, required: the addresses to notify.
             * @example [
             *       "support@acme-corp.io"
             *     ]
             */
            recipients?: string[];
            /**
             * Format: uri
             * @description `webhook` only, required: the endpoint that receives a POST with the call payload.
             * @example https://crm.acme-corp.io/omnidim-callback
             */
            url?: string;
            /** @description `cloud_whatsapp` only, required: your Cloud WhatsApp number the message is sent from. Also send `template_id` or `templates`, or nothing is sent. */
            phone_number_id?: number;
            /** @description `cloud_whatsapp` only: an approved template on that number. */
            template_id?: number;
            /** @description `cloud_whatsapp` only: which extracted variable fills each template placeholder. */
            template_variables?: {
                /**
                 * @description The placeholder number, as a string.
                 * @example 1
                 */
                index?: string;
                /**
                 * @description The key of the extracted variable whose value fills this placeholder.
                 * @example customer_name
                 */
                extracted_var?: string;
            }[];
            /** @description `cloud_whatsapp` only: one or more templates to send. */
            templates?: components["schemas"]["CloudWhatsAppTemplate"][];
            /** @description `workflow` only, required: the workflow to run. It must have a published version, or the action is skipped. */
            workflow_id?: number;
            /** @description Which sections to include. */
            include?: ("summary" | "extracted_variables" | "fullConversation" | "sentiment")[];
            /**
             * @description Variables the model should pull out of the conversation. A key
             *     already used by another action on this agent must have the same
             *     prompt, or the request is refused with `400`. Other actions are
             *     never changed to match.
             */
            extracted_variables?: components["schemas"]["ExtractedVariable"][];
            /**
             * @description Call outcomes that fire this action. Omit to use the default
             *     (`completed`, `voicemail_detected`).
             */
            trigger_call_statuses?: ("completed" | "voicemail_detected" | "failed" | "no-answer" | "busy" | "canceled")[];
        };
        /**
         * @description False for an agent that has never been published: the change is live
         *     on the next call. True when the agent is published: changes go to the
         *     draft, so they reach live calls only after you publish the agent in
         *     the dashboard.
         */
        AppliesAfterPublish: boolean;
        PostCallActionError: {
            /** @description Machine-readable error code. */
            error?: string;
            /** @description What was wrong with the request. */
            error_description?: string;
        };
        /** @description One post-call action on an agent, with the fields of its type. */
        PostCallAction: {
            /**
             * @description The action's id. Saving post-call changes in the dashboard, or
             *     restoring a version, gives every action a new id. To find an
             *     action you added, list the actions and match its target (`url`,
             *     `recipients` or `integration_id`) instead of keeping the id.
             */
            id?: number;
            /** @enum {string} */
            type?: "email" | "webhook" | "omni_crm" | "cloud_whatsapp" | "workflow" | "google_sheets" | "slack" | "salesforce" | "hubspot" | "zoho_bigin";
            recipients?: string[];
            url?: string;
            phone_number_id?: number | null;
            template_id?: number | null;
            template_variables?: Record<string, never>[] | null;
            templates?: Record<string, never>[] | null;
            workflow_id?: number | null;
            /** @description The connected account the action delivers through. */
            integration_id?: number | null;
            spreadsheet_id?: string | null;
            spreadsheet_name?: string | null;
            worksheet_name?: string | null;
            channel_id?: string | null;
            channel_name?: string | null;
            object_name?: string | null;
            create_call_log?: boolean;
            update_contact?: boolean;
            create_contact?: boolean;
            action?: string | null;
            match_field?: string | null;
            log_call?: boolean;
            add_note?: boolean;
            include?: string[];
            extracted_variables?: components["schemas"]["ExtractedVariable"][];
            trigger_call_statuses?: string[];
        };
        /** @description Settings every post-call channel shares. */
        PostCallActionCommon: {
            enabled?: boolean;
            /** @description Which sections to include in this action. */
            include?: ("summary" | "extracted_variables" | "fullConversation" | "sentiment")[];
            /** @description Variables the model should pull out of the conversation for this action. */
            extracted_variables?: components["schemas"]["ExtractedVariable"][];
            /**
             * @description Call outcomes that fire this action. Omit to use the default
             *     (`completed`, `voicemail_detected`).
             */
            trigger_call_statuses?: ("completed" | "voicemail_detected" | "failed" | "no-answer" | "busy" | "canceled")[];
        };
        /** @description One Cloud WhatsApp template to send after the call. */
        CloudWhatsAppTemplate: {
            /** @description An approved template on the chosen number. */
            template_id?: number;
            /**
             * @description When this template should be sent. After the call, the model reads
             *     these descriptions to choose which templates fit the conversation.
             * @example Send when the caller books an appointment.
             */
            usage_description?: string;
            /** @description Send this template after every call, whichever templates the model chooses. */
            always_send?: boolean;
            /** @description How to fill each template placeholder. */
            variable_mappings?: {
                /**
                 * @description The placeholder number, as a string.
                 * @example 1
                 */
                index?: string;
                /** @description The extracted variable whose value fills this placeholder. */
                extracted_var?: string;
                /**
                 * @description A fixed value for this placeholder. When set, it is used
                 *     instead of the extracted variable.
                 */
                static_value?: string;
                /**
                 * @description Which input the dashboard shows for this placeholder. It
                 *     does not change the value sent: a `static_value` is used
                 *     first, then the extracted variable, then `fallback_value`.
                 * @enum {string}
                 */
                mode?: "variable" | "static";
                /** @description The value to use when the variable is not extracted. */
                fallback_value?: string;
            }[];
        };
        /** @description A post-call action sent with a call that was dropped, and why. */
        PostCallActionIgnored: {
            /**
             * @description The channel the item belonged to (`email`, `webhook`, or the unsupported name you sent). `null` when the whole key was ignored.
             * @example webhook
             */
            channel?: string | null;
            /**
             * @description Why the item was dropped. `invalid_directive` means
             *     `__post_call_actions` was not an object with `email` and/or
             *     `webhook` (a string, list, number, null or empty object); its
             *     `channel` is `null` and the agent's own post-call actions run.
             * @example invalid_url
             * @enum {string}
             */
            code?: "invalid_url" | "disabled" | "no_recipients" | "unsupported_channel" | "duplicate_variable" | "unsupported_route" | "invalid_directive";
            /** @example Webhook URL must point to an address reachable from the internet. Local and private network addresses cannot receive your call data. If you are testing locally, use a tunnel URL instead. */
            message?: string;
        };
        /** @description Agent configuration. */
        AgentConfigInput: {
            user_id?: components["schemas"]["ClientUserId"];
            /**
             * @description Name for the agent.
             * @example Customer Support Agent
             */
            name?: string;
            /**
             * @description Initial message the agent will say when answering a call.
             * @example Hello! How can I help you today?
             */
            welcome_message?: string;
            /** @description When true, the welcome message is treated as a directive the agent uses to generate a tailored greeting for each call, rather than being spoken word for word. When false, the welcome message is spoken exactly as written. */
            is_welcome_message_dynamic?: boolean;
            /** @description Allow the caller to interrupt the welcome message. When false, the agent finishes speaking the welcome before listening. */
            is_welcome_message_interruption?: boolean;
            /** @description Global toggle for whether the caller can interrupt the agent mid-sentence at any point in the call. */
            is_interruption_allowed?: boolean;
            /**
             * @description Key/value map used to substitute placeholders in the agent's
             *     prompt and welcome message at call time. Reference a variable
             *     in your prompt with `{{variable_name}}`. Useful for
             *     personalising the same agent across many calls.
             * @example {
             *       "customer_name": "Jane Doe",
             *       "order_id": "ORD-12345"
             *     }
             */
            dynamic_variables?: {
                [key: string]: string;
            };
            /** @description The agent's prompt sections, each with `title`, `body` and optional `is_enabled`. Sending them replaces the whole list and rebuilds the prompt from the enabled sections in order: each `title` becomes a `# title` heading on its own line, with its `body` below it, the same layout the dashboard uses. A save without `context_breakdown` leaves the prompt unchanged. */
            context_breakdown?: {
                /**
                 * @description Title of the breakdown.
                 * @example Purpose
                 */
                title: string;
                /**
                 * @description Body of the breakdown, the detailed prompt content.
                 * @example This agent helps customers with product inquiries and support issues.
                 */
                body: string;
                /**
                 * @description Whether this section is included in the prompt.
                 * @default true
                 */
                is_enabled: boolean;
            }[];
            /**
             * @description `Incoming` for an agent that answers calls, `Outgoing` for one that places them, spelled exactly so. Any other value, `incoming` included, saves as `Outgoing` and the response lists it in `warnings`.
             * @enum {string}
             */
            call_type?: "Incoming" | "Outgoing";
            /**
             * @description IANA timezone for this agent, for example `Asia/Kolkata`. Sets the local date and time the agent works with during calls. If not set, the account timezone is used as fallback. Pass an empty string to clear it.
             * @example America/New_York
             */
            timezone?: string;
            /** @description Configuration for the speech-to-text transcriber. */
            transcriber?: {
                /**
                 * @description The speech-to-text provider to use: a `name` from the STT providers list, which returns the ones your organization can use. Leave it out to use your organization's default transcriber.
                 * @example deepgram_stream
                 */
                provider?: string;
                /**
                 * @description Transcription model for the selected provider. For
                 *     `deepgram_stream` this is `nova-3` or `nova-2`. Saved only
                 *     for `deepgram_stream`, `cartesia` and `sarvam`, and only
                 *     when `provider` is in the same request.
                 * @example nova-3
                 */
                model?: string;
                /**
                 * @description Language code for the transcriber. Format and supported
                 *     values depend on the provider (e.g. `en-US` for Deepgram,
                 *     `hi-IN` for Sarvam). `soniox` takes a list of codes, such as
                 *     `["en", "hi"]`, and an empty list detects the language. Saved only when `provider` is in the
                 *     same request and is `deepgram_stream`, `cartesia`, `sarvam`
                 *     or `soniox`.
                 * @example en-US
                 */
                language?: string | string[];
                /**
                 * @description Silence timeout in milliseconds.
                 * @example 400
                 */
                silence_timeout_ms?: number;
                /** @description Reduce background noise on the inbound audio stream before transcription. */
                should_apply_noise_reduction?: boolean;
                /**
                 * @description How noise reduction works when it is on. `standard` removes background noise and keeps every voice on the call. `advanced` also removes other voices to focus on one primary speaker, which helps in noisy places but can cut out some words. New agents start on `standard`.
                 * @example advanced
                 * @enum {string}
                 */
                noise_reduction_mode?: "standard" | "advanced";
                /**
                 * @description Minimum number of words the caller must say before their speech is treated as an interruption. New agents start at 3.
                 * @example 3
                 */
                interruption_min_words?: number;
                /**
                 * @description Hard upper bound on call length in seconds. The agent will end the call once this is reached.
                 * @example 600
                 */
                max_call_duration_in_sec?: number;
                /**
                 * @description First nudge spoken when the caller goes silent past the
                 *     idle threshold. Set `is_first_ideal_message_dynamic` to
                 *     `true` to have the LLM regenerate this each time.
                 */
                first_ideal_message?: string;
                /** @description When true, `first_ideal_message` is treated as a prompt and the LLM generates a fresh nudge each call. */
                is_first_ideal_message_dynamic?: boolean;
                /** @description Second nudge spoken if silence continues after the first. */
                second_ideal_message?: string;
                /** @description When true, `second_ideal_message` is treated as a prompt and the LLM generates a fresh nudge each call. */
                is_second_ideal_message_dynamic?: boolean;
                /** @description Convert numbers from words to digits. */
                numerals?: boolean;
                /** @description Add punctuation to the transcript. */
                punctuate?: boolean;
                /** @description Apply smart formatting to the transcript. */
                smart_format?: boolean;
                /** @description Identify different speakers in the transcript. */
                diarize?: boolean;
            };
            /** @description Configuration for the language model. */
            model?: {
                /**
                 * @description The language model to use: a `name` from the LLM providers list, which returns exactly the models your organization can use. Leave it out to use your organization's default model.
                 * @example gpt-4.1-mini
                 */
                model?: string;
                /**
                 * @description Controls randomness in the model's output (0.0 to 1.0).
                 * @example 0.7
                 */
                temperature?: number;
            };
            /** @description Configuration for the text-to-speech voice. `provider` and `voice_id` identify the voice together, so send both to change it. `provider` on its own is not accepted, and a `voice_id` on its own leaves the voice as it was. The other fields here apply independently. Leave out `provider` and `voice_id` to use your organization's default voice. */
            voice?: {
                /**
                 * @description The voice provider to use: the `service` of a voice from the voices list, which returns only voices your organization can use. Send `voice_id` alongside it. `provider=featured` lists OmniDimension voices. An agent created without `voice` gets the platform default, a Cartesia voice, which every account can use.
                 * @example cartesia
                 */
                provider?: string;
                /**
                 * @description The provider's voice identifier, returned in the `name` field of the voices list (not the numeric `id`). Takes effect when `provider` is sent alongside it.
                 * @example faf0731e-dfb9-4cfc-8119-259a79b27e12
                 */
                voice_id?: string;
                /**
                 * @description Playback speed multiplier for the agent's voice. 1.0 is normal speed.
                 * @default 1
                 */
                speech_speed: number;
            };
            /** @description Configuration for web search capabilities. */
            web_search?: {
                /** @description Enable or disable web search functionality. */
                enabled?: boolean;
                /**
                 * @description The search provider to use.
                 * @example DuckDuckGo
                 * @enum {string}
                 */
                provider?: "DuckDuckGo" | "openAI";
            };
            post_call_actions?: components["schemas"]["PostCallActions"];
            /** @description Conditional call transfer to a human agent or another number. */
            transfer?: {
                enabled?: boolean;
                /** @description Transfer through your Custom API integration. */
                custom_api_enabled?: boolean;
                /** @description Where to transfer the call and under what condition. The first matching condition wins. In an agent update, sending this list replaces all saved options. Omit it to keep them unchanged, or send an empty array to clear them. */
                transfer_options?: {
                    /**
                     * @description Primary phone number to transfer to. Include country code with leading `+`.
                     * @example +15551234567
                     */
                    number: string;
                    /**
                     * @description `static` transfers to `number`. `dynamic` lets the agent
                     *     pick a number at runtime based on the conversation.
                     * @default static
                     * @enum {string}
                     */
                    type: "static" | "dynamic";
                    /**
                     * @description Backup numbers for when the primary does not answer.
                     *     Whether they are tried depends on the carrier: some
                     *     numbers bought through OmniDimension in India take one
                     *     transfer number only, so only `number` is dialed. Check
                     *     `transfer.dialed` on the call log to see what was dialed.
                     */
                    backup_numbers?: string[];
                    /**
                     * @description Natural-language condition that triggers this transfer option.
                     * @example Transfer if the customer asks to speak with a human.
                     */
                    transfer_condition: string;
                    /**
                     * @description Message the agent says to the caller before executing the transfer.
                     * @example Please hold while I connect you to one of our agents.
                     */
                    transfer_message: string;
                }[];
            };
            /** @description Hang up automatically when a condition is met. */
            end_call?: {
                /** @description Turn ending the call on or off. Leave it out to keep the current setting. `false` also clears `condition` and `message`. */
                enabled?: boolean;
                /**
                 * @description Natural-language condition that triggers ending the call. Only evaluated when `enabled` is true.
                 * @example End the call once the customer's issue is resolved.
                 */
                condition?: string;
                /**
                 * @description What the agent says before hanging up.
                 * @example Thank you for contacting us. Have a great day!
                 */
                message?: string;
                /**
                 * @description `static` speaks `message` verbatim. `prompt` treats
                 *     `message_prompt` as an LLM instruction and generates a
                 *     fresh closing line each call (useful for matching the
                 *     caller's language and tone).
                 * @enum {string}
                 */
                message_type?: "static" | "prompt";
                /**
                 * @description LLM prompt used to generate the closing line when `message_type` is `prompt`.
                 * @example End the call politely in the same language the user is speaking.
                 */
                message_prompt?: string;
            };
            /** @description Ambient background noise that plays under the agent's voice. */
            background_track?: {
                /** @description Whether to mix the ambient track under the agent's audio. */
                enabled?: boolean;
                /**
                 * @description Ambient track to mix under the agent.
                 * @enum {string}
                 */
                name?: "call_center" | "filler" | "office" | "office_1" | "restaurant";
                /**
                 * @description Volume level on a 0–1 scale. Default 0.2.
                 * @default 0.2
                 */
                volume: number;
                /** @description Amount to drop the agent's TTS volume while the ambient track plays, on a 0–1 scale. Helps the voice cut through without raising the overall mix. */
                tts_volume_reduction?: number;
            };
            /** @description Plays a ringing tone after the call is picked up, until the agent starts speaking. */
            initial_ringing_sound_enabled?: boolean;
            /** @description Voicemail / answering-machine handling for outbound calls. Set this with the nested object shown here; the agent object returns these values as the flat fields `voicemail_enabled` and `voicemail_message`. Voicemail detection is turned on per account. If it is off for yours, ask OmniDimension support to turn it on. */
            voicemail?: {
                /** @description Detect voicemail and leave your message instead of speaking to a machine. */
                enabled?: boolean;
                /** @description Message to leave when voicemail is detected. */
                message?: string;
            };
            /**
             * @description Languages the agent should support. Pass each language as a display-name string exactly as it appears in the dashboard's language picker. Unrecognized names are skipped, and the request is refused when none is recognized. The order is not kept.
             * @example [
             *       "English (India)",
             *       "Hindi"
             *     ]
             */
            languages?: string[];
            /**
             * @description With 2+ languages: `follow_user` (default) follows the caller, `ask_once_allow_request` asks once and switches on request, `ask_once` never switches.
             * @enum {string}
             */
            language_switch_strategy?: "follow_user" | "ask_once_allow_request" | "ask_once";
            /** @description Accent per language, `{"<language id>": <tone id or null>}`. Get Agent lists the tones. */
            language_tone_selections?: {
                [key: string]: number | null;
            };
            /** @description Wait out a phone's call screener on outbound calls. */
            screening_detection_enabled?: boolean;
            /** @description Caller-memory pool id; `null` turns memory off. */
            memory_pool_id?: number | null;
        };
        /**
         * @description Your organization's wallet: what is left, what it buys, and the
         *     limits around it. Every money figure marked USD is USD, because
         *     that is the currency the balance and all platform rates are held
         *     in.
         */
        AccountBalance: {
            /** @description Always `true` on a `200`. */
            success?: boolean;
            organization?: {
                /** @example 14 */
                id?: number;
                /** @example Demo Organization */
                name?: string;
            };
            balance?: {
                /**
                 * @description Remaining balance in USD. Can be negative when an account has
                 *     been drawn past zero.
                 * @example 42.5137
                 */
                amount?: number;
                /**
                 * @description Always `USD`. The balance and every platform rate are held in USD.
                 * @example USD
                 */
                currency?: string;
            };
            /**
             * @description How many minutes of conversation the balance buys **at
             *     `rates_per_minute_usd`**. An estimate at today's rate; rates can
             *     change.
             *
             *     It counts the voice-AI rate only. The rate used is the highest
             *     your calls can bill at, so for web calls the real figure is this
             *     or better. Phone calls also pay telephony out of the same balance,
             *     so for phone calls the real figure is lower.
             *
             *     `null` means no rate is set for your organization, so no honest
             *     estimate exists. Treat it as unknown rather than as zero or
             *     unlimited. `0` means the balance buys nothing, which is also the
             *     answer when the balance is negative.
             * @example 212.6
             */
            estimated_minutes_remaining?: number | null;
            /**
             * @description A single rate, not a basic/premium pair: the highest voice-AI rate
             *     per minute your calls can bill at, in USD. A call bills at your
             *     premium rate whenever the agent uses a premium model for its
             *     language, speech-to-text or text-to-speech, which varies per
             *     agent. Reporting the higher of the two means
             *     `estimated_minutes_remaining` never overstates your voice-AI
             *     minutes. Telephony is not included.
             * @example 0.2
             */
            rates_per_minute_usd?: number;
            /**
             * @description Present only when your account has a negotiated telephony rate.
             *     When it is absent, telephony is billed at the live carrier rate for
             *     the destination, which varies by country and is not one number.
             *     It is the rate your account is billed, including your reseller's
             *     markup if you are a reseller's client.
             * @example 0.0053
             */
            outbound_telephony_per_minute_usd?: number;
            /**
             * @description The inbound telephony rate your account is billed per minute, in
             *     USD, including your reseller's markup if you are a reseller's
             *     client. Omitted when your account is billed each number's own rate.
             * @example 0.0053
             */
            inbound_telephony_per_minute_usd?: number;
            plan?: {
                /** @example 3 */
                id?: number | null;
                /** @example Growth */
                name?: string | null;
                /**
                 * @example Monthly
                 * @enum {string|null}
                 */
                billing_interval?: "Monthly" | "Yearly" | "One Time" | null;
                /**
                 * @description Whether the account still has usage-based billing from an earlier plan. New plans don't include it.
                 * @example false
                 */
                is_usage_based?: boolean;
                /**
                 * @description Gateway subscription state, or `null` when the organization has no subscription.
                 * @example active
                 */
                subscription_status?: string | null;
                /**
                 * Format: date-time
                 * @description Start of the next billing period, ISO 8601 UTC. Present only
                 *     while the subscription is `active`; `null` on a canceled or
                 *     past-due subscription, where the period end is not a renewal.
                 * @example 2026-10-15T09:31:00.000Z
                 */
                renews_at?: string | null;
            };
            /**
             * @description Simultaneous calls. `available` is your real headroom: where a
             *     further ceiling applies to your account, it is already accounted
             *     for, so you never need to combine this with anything else.
             */
            concurrency?: {
                /** @example 10 */
                limit?: number;
                /** @example 2 */
                in_use?: number;
                /**
                 * @description Never negative.
                 * @example 8
                 */
                available?: number;
            };
            /** @description Whether a low balance will top itself up. Never includes the saved instrument. */
            auto_recharge?: {
                /** @example true */
                enabled?: boolean;
                /**
                 * @description A recharge triggers when the balance drops below this, in USD.
                 * @example 5
                 */
                threshold_usd?: number;
                /**
                 * @description Headroom above the threshold, in USD. A recharge restores the
                 *     balance to `threshold_usd + amount_usd`, so each charge is that
                 *     target minus the balance at the time, not a fixed amount.
                 * @example 20
                 */
                amount_usd?: number;
            };
        };
        /**
         * @description The error envelope for every WhatsApp route. Some errors add keys:
         *     `fields` (the template parameters a send still needs), `ref` (a
         *     500's support reference) and `failed` (on `import_failed`).
         */
        WhatsappError: {
            /** @description Machine-readable category, such as `invalid_request`. */
            error?: string;
            /** @description Human-readable explanation. */
            error_description?: string;
            /** @description Stable, specific reason, such as `window_closed`. */
            code?: string;
            /** @description Correlates this response with the server log. Also sent as the `X-Request-Id` header. */
            request_id?: string;
            /** @description On a template send missing parameters (`missing_fields`), the field keys you still need. */
            fields?: string[];
            /** @description On a `500`, the reference to quote to support. */
            ref?: string;
            /** @description On `import_failed`, each number and why it could not be connected. */
            failed?: components["schemas"]["WhatsappImportFailure"][];
        };
        WhatsappNumber: {
            /** @example 412 */
            id?: number;
            /** @example +15551234567 */
            phone_number?: string;
            /**
             * @description Who carries the number. `meta` is the WhatsApp Cloud API.
             * @enum {string}
             */
            provider?: "meta" | "twilio" | "sensibot" | "interakt";
            /** @description The label you gave the number. */
            name?: string | null;
            /**
             * @description `active` can send. `restricted` is limited by WhatsApp.
             *     `disconnected` is missing its credentials, so it cannot send.
             * @enum {string}
             */
            status?: "active" | "restricted" | "disconnected";
            /** @description WhatsApp's own restriction on the account, when there is one. */
            account_restriction?: string | null;
            /** @description The agent that answers this number, when one is attached. */
            agent_id?: number | null;
            /** @description WhatsApp's quality rating. Meta numbers only. */
            quality_rating?: string | null;
            /** @description How many customers you can start chats with in 24 hours. Meta numbers only. */
            messaging_limit?: string | null;
            capabilities?: components["schemas"]["WhatsappNumberCapabilities"];
        };
        /**
         * @description Reply touches to turn on or off; send only the ones to change. Meta
         *     Cloud numbers only.
         */
        WhatsappTouchesInput: {
            /** @description Mark the customer's message read and show typing while the agent writes. */
            typing?: boolean;
            /** @description Send each reply as a reply to the message it answers. */
            quote?: boolean;
            /** @description Let the agent react to a message with an emoji. */
            react?: boolean;
            /** @description Let the agent send a tap-to-call button, or ask for a location or a phone number. */
            buttons?: boolean;
            /** @description Let the agent reply with voice notes. Billed per second of audio; needs `acknowledge_voice_charges`. */
            voice?: boolean;
        };
        /** @description Welcome prompts and commands customers see when they open a chat (Meta Cloud numbers only). */
        WhatsappAutomation: {
            /** @description Up to 4 welcome prompts a customer can tap to start. */
            prompts?: string[];
            /** @description Up to 30 commands a customer can type after `/`. */
            commands?: {
                /** @description The command without `/`, no spaces. */
                name: string;
                description: string;
            }[];
        };
        WhatsappNumberSettings: {
            id?: number;
            name?: string | null;
            /** @description Whether the agent answers customers' messages. */
            agent_replies?: boolean;
            /** @description The workflow that takes customers' media on this number. */
            inbound_workflow?: {
                workflow_id?: number;
                name?: string;
                published?: boolean;
            } | null;
            touches?: {
                /** @description Whether this number's provider can use touches. */
                supported?: boolean;
                typing?: boolean;
                quote?: boolean;
                react?: boolean;
                buttons?: boolean;
                /** @description Present only where voice replies are offered. */
                voice?: boolean;
                /** @description Which touches this number can turn on. */
                available?: {
                    [key: string]: boolean;
                };
                /** @description The voice note rate, where voice replies are offered. */
                voice_billing?: {
                    [key: string]: unknown;
                };
            };
            automation?: components["schemas"]["WhatsappAutomation"] | null;
        };
        WhatsappNumberInsights: {
            period?: {
                days?: number;
                /** Format: date-time */
                start?: string;
                /** Format: date-time */
                end?: string;
                tz?: string;
            };
            /** @description Whether the provider reports delivery and read receipts. */
            reported?: boolean;
            summary?: components["schemas"]["WhatsappInsightsSummary"];
            previous?: components["schemas"]["WhatsappInsightsSummary"];
            series?: {
                /** Format: date */
                day?: string;
                received?: number;
                sent?: number;
                read_rate?: number | null;
            }[];
            /** @description Failures by reason, worst first, plus `quality_low` when Meta rates the number yellow or red. */
            attention?: {
                code?: string;
                count?: number;
            }[];
            details?: {
                agent?: {
                    answered?: number;
                    by_person?: number;
                    takeovers?: number;
                    skipped_human?: number;
                    voice_notes?: number;
                    reply_time_median_s?: number | null;
                };
                delivery?: {
                    time_to_read_median_s?: number | null;
                };
                spend?: {
                    total?: number;
                    per_conversation?: number | null;
                } | null;
                templates?: {
                    id?: number;
                    name?: string;
                    sent?: number;
                    read?: number | null;
                    replied?: number;
                }[];
            };
            health?: {
                quality_rating?: string | null;
                /** Format: date-time */
                since?: string;
                messaging_limit?: string | null;
            } | null;
        };
        WhatsappInsightsSummary: {
            conversations?: number;
            received?: number;
            sent?: number;
            reply_rate?: number | null;
            delivered_rate?: number | null;
            read_rate?: number | null;
            failed_rate?: number | null;
        };
        AgentPublishedState: {
            is_published?: boolean;
            published_version_id?: number | null;
            /** @description The version callers hear. Null when every edit is live. */
            published_version_number?: number | null;
            has_unpublished_changes?: boolean;
            current_version_id?: number | null;
            /** @description The saved version the current setup matches, if any. */
            current_version_number?: number | null;
        };
        MemoryCaller: {
            id?: number;
            number?: string | null;
            email?: string | null;
            first_seen_at?: string;
            last_merged_at?: string | null;
            identity_conflict?: boolean;
            memories?: {
                id?: number;
                pool_id?: number;
                pool_name?: string;
                version?: number;
                last_merged_at?: string | null;
            }[];
        };
        WhatsappImportRequest: {
            /** @description Your WhatsApp Business Account id, from WhatsApp Manager. */
            waba_id: string;
            /** @description A Meta access token that never expires, with both WhatsApp permissions. Stored, never returned. */
            access_token: string;
            /** @description Meta's ids for the numbers to connect, as Preview numbers lists them. */
            phone_number_ids: string[];
            /** @description Your Meta app's secret. Turns on replies. Stored, never returned. */
            app_secret?: string;
        };
        WhatsappImportFailure: {
            phone_number_id?: string;
            /** @example This WhatsApp number is already connected to another account. Disconnect it there first, then import it again. Contact support if you cannot access that account. */
            message?: string;
        };
        WhatsappPreviewNumber: {
            /** @description Meta's id for the number. Pass it in `phone_number_ids`. */
            phone_number_id?: string;
            /** @example +1 555-123-4567 */
            display_phone_number?: string;
            /** @description The display name on WhatsApp. */
            name?: string | null;
            /** @description Meta's connection status, such as `CONNECTED` or `PENDING`. */
            status?: string | null;
            /** @description `AVAILABLE`, `LIMITED` or `BLOCKED`. */
            can_send_message?: string | null;
            quality_rating?: string | null;
            name_status?: string | null;
            code_verification_status?: string | null;
            platform_type?: string | null;
            is_on_biz_app?: boolean | null;
            /** @description The number is on the WhatsApp Business app, not the Cloud API. Its sends fail until it moves. */
            needs_migration?: boolean;
            /** @description The number is verified but not registered with the Cloud API. Its sends fail until it is. */
            needs_registration?: boolean;
            /** @description A short reason when the number is not ready, otherwise empty. */
            reason?: string;
            /** @description Already connected to your account. Connecting again updates it. */
            already_imported?: boolean;
            /** @description Connected to another account, so connecting it is refused. */
            connected_elsewhere?: boolean;
        };
        /** @description What this number can send, and how its delivery status is learned. */
        WhatsappNumberCapabilities: {
            /** @description The message types this number can send. Always includes `text`. */
            types?: ("text" | "template" | "image" | "document")[];
            /** @description Supports quoted replies, read receipts, typing and reactions. */
            reply_to?: boolean;
            /** @description Free-form sends are refused outside the 24-hour window. True on WhatsApp Cloud numbers. */
            window_enforced?: boolean;
            /**
             * @description How sent status is learned. `push` is a webhook, `polled` is a periodic read, `none` is not at all.
             * @enum {string}
             */
            delivery_status?: "push" | "polled" | "none";
            /** @description Templates can be pulled from the provider with `syncWhatsappTemplates`. */
            template_sync?: boolean;
            /** @description Templates can be created with `createWhatsappTemplate` and deleted with `deleteWhatsappTemplate`. Direct Meta numbers only. */
            template_create?: boolean;
        };
        WhatsappTemplate: {
            id?: number;
            name?: string;
            /** @description Language code as WhatsApp returns it. */
            language?: string | null;
            /** @enum {string|null} */
            category?: "UTILITY" | "MARKETING" | "AUTHENTICATION" | null;
            /**
             * @description Review status as the provider returns it, lower-cased. A send
             *     accepts only `approved`.
             */
            status?: string | null;
            /** @description Why WhatsApp rejected it, when it did. */
            rejected_reason?: string | null;
            body_preview?: string;
            /** @description The template's header, or null when it has none. */
            header?: {
                /** @description Header format, such as `TEXT`, `IMAGE`, `VIDEO` or `DOCUMENT`. */
                type?: string;
                /** @description A media file is stored on the header. */
                has_file?: boolean;
            } | null;
            /** @description The values you fill in when you send this template. */
            fields?: components["schemas"]["WhatsappTemplateField"][];
            buttons?: components["schemas"]["WhatsappTemplateButton"][];
            /** @description When a sync of this number last pulled this template from the provider. `null` until the number is synced again; editing a template doesn't change it. */
            synced_at?: string | null;
        };
        /** @description One value a send must provide for this template. */
        WhatsappTemplateField: {
            /** @description The field name to send under `template.params`. */
            key?: string;
            /** @description A human name for the field. */
            label?: string;
            /**
             * @description `text` is a body or text-header value. `url` is a URL button suffix.
             * @enum {string}
             */
            kind?: "text" | "url";
            required?: boolean;
            example?: string | null;
        };
        /** @description One button on this template. Only the keys the button has are present. */
        WhatsappTemplateButton: {
            /** @description Button type, such as `URL`, `QUICK_REPLY` or `PHONE_NUMBER`. */
            type?: string;
            text?: string;
            url?: string;
            phone_number?: string;
        };
        WhatsappConversation: {
            /**
             * @description The conversation id, `{number id}-{customer phone digits}`.
             * @example 412-15551234567
             */
            id?: string;
            phone_number_id?: number;
            /** @example +15551234567 */
            customer_phone?: string;
            /** @description The customer's WhatsApp profile name, when set. */
            customer_name?: string | null;
            /** @description The newest message in the conversation. */
            last_message?: {
                preview?: string;
                /** @description The message type, such as `text`, `image` or `template`. */
                type?: string;
                /** @enum {string} */
                sender?: "customer" | "agent" | "person";
                timestamp?: string;
                status?: components["schemas"]["WhatsappMessageStatus"];
            };
            last_message_at?: string | null;
            /** @description Customer messages you have not read yet. */
            unread_count?: number;
            message_count?: number;
            ownership?: components["schemas"]["WhatsappOwnership"];
            /** @description Whether the 24-hour window is open. Null when the number does not enforce it. */
            window_open?: boolean | null;
            /** @description When the 24-hour window closes. Null when there is no window. */
            window_expires_at?: string | null;
            /** @description A failed outbound message is newer than the last successful one. */
            has_failed?: boolean;
            /** @description The customer has opted out of messages from this number. */
            opted_out?: boolean;
            /** @description The broadcast this conversation came from, when it did. */
            campaign?: {
                id?: number;
                name?: string;
            } | null;
        };
        /** @description Who is answering this conversation. */
        WhatsappOwnership: {
            /**
             * @description `person` means a human took it over. `agent` means the AI answers.
             * @enum {string}
             */
            owner?: "person" | "agent";
            paused?: boolean;
        };
        /**
         * @description `received` is an inbound customer message. The rest are outbound, in
         *     order: `pending`, `sent`, `delivered`, `read`, or `failed`.
         * @enum {string}
         */
        WhatsappMessageStatus: "pending" | "sent" | "delivered" | "read" | "received" | "failed";
        WhatsappMessage: {
            id?: number;
            conversation_id?: string;
            /** @description The message's id at WhatsApp, when there is one. */
            wa_message_id?: string | null;
            /** @enum {string} */
            sender?: "customer" | "agent" | "person";
            /**
             * @description The message type: `text`, `image`, `video`, `audio`, `document`,
             *     `template`, `reaction`, `interactive`, `location`, `contacts`,
             *     `call` or `other`.
             */
            type?: string;
            text?: string | null;
            caption?: string | null;
            profile_name?: string | null;
            /** @description The workflow that sent it, when a workflow did. */
            sent_by_workflow?: string | null;
            timestamp?: string;
            status?: components["schemas"]["WhatsappMessageStatus"];
            /** @description The message this one quotes, when it quotes one. */
            reply_to?: {
                wa_message_id?: string;
                preview?: string | null;
                /** @enum {string|null} */
                sender?: "customer" | "agent" | "person" | null;
            } | null;
            reactions?: {
                emoji?: string;
                /** @enum {string} */
                sender?: "customer" | "agent" | "person";
                timestamp?: string;
            }[];
            /** @description Media details, when the message carries a file. It holds no download link. */
            media?: {
                mime?: string | null;
                filename?: string | null;
                size?: number | null;
                /** @enum {string} */
                fetch_status?: "done" | "pending" | "failed";
            } | null;
            /** @description Voice note details, when the message is one. */
            voice?: {
                duration_seconds?: number | null;
                transcript?: string | null;
            } | null;
            location?: {
                lat?: number | null;
                lng?: number | null;
                name?: string | null;
                address?: string | null;
                map_url?: string;
            } | null;
            contacts?: {
                name?: string | null;
                phones?: string[];
            }[] | null;
            interactive?: {
                title?: string | null;
            } | null;
            /** @description The template this message sent, when it is a template message. */
            template?: {
                id?: number;
                name?: string;
            } | null;
            /** @description Why a send failed, present only when `status` is `failed`. */
            failure?: {
                /** @description The provider's failure code, when there is one, such as Meta's `131049` (stored when the failure happened, so it doesn't depend on the reason's wording). */
                code?: string | null;
                reason?: string | null;
                /**
                 * @description Whether sending the same message again may work. `false` when
                 *     the message may already have been delivered.
                 */
                retryable?: boolean;
            } | null;
            /** @description What this send cost, when it has been charged. */
            charged?: {
                amount?: number;
                currency?: string;
            } | null;
        };
        WhatsappMessageDetail: components["schemas"]["WhatsappMessage"] & {
            /** @description The delivery steps of this message, oldest first. */
            timeline?: {
                /** @enum {string} */
                status?: "received" | "accepted" | "sent" | "delivered" | "read" | "failed";
                at?: string | null;
            }[];
        };
        /** @description An uploaded file, ready to send by its `media_id`. */
        WhatsappMediaUpload: {
            media_id?: string;
            /** @enum {string} */
            type?: "image" | "document";
            mime?: string;
            filename?: string;
            size?: number;
            /** @description When the `media_id` stops working. It lasts 24 hours. */
            expires_at?: string;
        };
        WhatsappTemplateSyncResult: {
            /** @description How many templates the provider listed. */
            count?: number | null;
            /** @description Templates the provider no longer lists but that a campaign still uses, so they were not deleted. */
            kept?: string[];
            synced_at?: string;
        };
        /** @description Whether calling is on for this number, and whether it can be turned on. */
        WhatsappCallingSettings: {
            /** @description Calling is included in your plan and your role. */
            available?: boolean;
            /** @enum {string} */
            status?: "enabled" | "disabled" | "not_set";
            /** @description Every blocking check passes, so calling can be turned on now. */
            can_enable?: boolean;
            checks?: components["schemas"]["WhatsappCallingCheck"][];
            checked_at?: string;
        };
        /** @description One condition for turning calling on. */
        WhatsappCallingCheck: {
            /**
             * @description The check's name, such as `needs_registration`, `replies_off`,
             *     `no_agent`, `limit_below_2k`, `sip_enabled` or `quality_low`.
             */
            code?: string;
            ok?: boolean;
            /** @description When true, this check must pass before calling can be turned on. */
            blocking?: boolean;
            title?: string;
            /** @description What to do to make it pass. */
            fix?: string;
            doc_url?: string;
        };
        WhatsappCallingUpdate: {
            /** @example Calling turned on. */
            message?: string;
            /** @enum {string} */
            status?: "enabled" | "disabled";
            checks?: components["schemas"]["WhatsappCallingCheck"][];
        };
        WhatsappCampaign: {
            id?: number;
            name?: string;
            /** @enum {string} */
            status?: "draft" | "scheduled" | "in_progress" | "paused" | "completed" | "failed" | "cancelled";
            /**
             * @description Why it paused, or null. Only `human` waits for you; the rest resume on their own.
             * @enum {string|null}
             */
            pause_reason?: "human" | "balance" | "channel_down" | "monthly_limit" | null;
            /** @enum {string} */
            campaign_mode?: "broadcast" | "broadcast_reply";
            /** @enum {string} */
            send_mode?: "review" | "on_arrival";
            /** @enum {string} */
            data_source?: "csv" | "webhook";
            is_dynamic?: boolean;
            phone_number_id?: number;
            template?: {
                id?: number;
                name?: string;
            } | null;
            /** @description The agent that answers replies, when one is attached. */
            agent_id?: number | null;
            /** @description Template field to contact field or static text. */
            variable_mapping?: {
                [key: string]: unknown;
            };
            counts?: {
                total?: number;
                sent?: number;
                delivered?: number;
                read?: number;
                replied?: number;
                failed?: number;
                skipped?: number;
                opted_out?: number;
            };
            /** @description This number reports delivery and read receipts, so the rates are real. */
            receipts_reported?: boolean;
            /** @description Delivered as a percentage of sent. Null when receipts are not reported. */
            delivery_rate?: number | null;
            /** @description Read as a percentage of delivered. Null when receipts are not reported. */
            read_rate?: number | null;
            /** @description Replied as a percentage of sent. */
            reply_rate?: number;
            /** @description What the campaign cost so far. Null without billing access. */
            spend?: {
                amount?: number;
                /** @example USD */
                currency?: string;
            } | null;
            created_at?: string | null;
        };
        /** @description Added to `getWhatsappCampaign` only. */
        WhatsappCampaignAnalytics: {
            pending?: number;
            /** @description Failed contacts, grouped by reason, biggest group first. */
            failures?: {
                /**
                 * @description The failure reason, such as `window_closed`, `undeliverable`,
                 *     `rate_limited`, `provider_rejected`, `opted_out`,
                 *     `session_down`, `our_validation` or `missing_value`.
                 */
                category?: string;
                count?: number;
            }[];
            /** @description The same figures split by `csv` and `webhook`. A source with no contacts is absent. */
            by_source?: {
                [key: string]: {
                    total?: number;
                    pending?: number;
                    sent?: number;
                    delivered?: number;
                    read?: number;
                    replied?: number;
                    failed?: number;
                    skipped?: number;
                    opted_out?: number;
                    delivery_rate?: number | null;
                    read_rate?: number | null;
                };
            };
        };
        WhatsappCampaignContact: {
            id?: number;
            /** @example +15551234567 */
            phone_number?: string;
            name?: string | null;
            /** @enum {string} */
            data_source?: "csv" | "webhook";
            /**
             * @description A skipped contact has `status` `failed` and a `skipped_reason`.
             * @enum {string}
             */
            status?: "pending" | "sent" | "delivered" | "read" | "replied" | "failed" | "opted_out";
            /**
             * @description Set when the contact was skipped because a person owns the conversation.
             * @enum {string|null}
             */
            skipped_reason?: "human_handling" | null;
            opted_out?: boolean;
            wa_message_id?: string | null;
            sent_at?: string | null;
            delivered_at?: string | null;
            read_at?: string | null;
            failure?: {
                code?: string | null;
                reason?: string | null;
            } | null;
        };
        /**
         * @description One contact. `phone_number` is required. Any other key is kept on the
         *     contact and can fill a template parameter through `variable_mapping`.
         */
        WhatsappCampaignContactInput: {
            /** @description The customer's number in international format, such as `+15551234567`. */
            phone_number: string;
            /** @description A name for your team. `name` works too. */
            contact_name?: string;
        } & {
            [key: string]: unknown;
        };
        /** @description What happened to each contact you sent. */
        WhatsappContactImportResult: {
            imported?: number;
            skipped_invalid?: number;
            skipped_duplicate?: number;
            total_submitted?: number;
            /** @description One entry per contact that was accepted or already existed. */
            contacts?: {
                index?: number;
                contact_id?: number;
                duplicate?: boolean;
            }[];
            /** @description One entry per contact that was skipped. */
            errors?: {
                index?: number;
                error?: string;
            }[];
        };
        WhatsappOptOut: {
            id?: number;
            phone_number_id?: number;
            /** @example +15551234567 */
            customer?: string;
            /**
             * @description How the opt-out happened. `instructed_keyword` and
             *     `template_stop_button` are the customer's own and only they can
             *     lift them. `meta_marketing_optout` is a marketing choice made in
             *     WhatsApp. `manual` is one you added.
             * @enum {string}
             */
            source?: "instructed_keyword" | "template_stop_button" | "meta_marketing_optout" | "manual";
            active?: boolean;
            opted_out_at?: string | null;
            /** @description When a lifted opt-out was lifted. */
            opted_in_at?: string | null;
            note?: string | null;
            /**
             * @description The id this opt-out had before December 2026, when opt-out ids
             *     changed. Lifting by it still works; use `id` from now on.
             */
            previous_id?: number | null;
        };
        /** @description One step of a call. */
        CallEventTurn: {
            /** @description Milliseconds from the start of the call. `null` when the call has no timeline. */
            t_ms?: number | null;
            /** @enum {string} */
            speaker?: "caller" | "agent" | "system";
            /**
             * @description What was said, for `speech`. For `tool_call`, the tool's name when it
             *     belongs to you: your custom API's name, or the tool of the agent's own
             *     Calendly, Cal.com, Google Calendar or Sheets integration (for example
             *     `book_calendly_appointment`). `null` for built-in tools.
             */
            text?: string | null;
            /**
             * @description - `speech`: the caller or the agent spoke.
             *     - `tool_call`: the agent ran a tool.
             *     - `transfer`: the agent started a transfer.
             *     - `transfer_result`: the carrier reported how the transfer ended
             *       (`reason` holds the `transfer.status` value). Comes at the end.
             *     - `voicemail_detected`: the call reached voicemail.
             *     - `language_switch`: the conversation changed language.
             *     - `interrupt`: the caller spoke over the agent.
             *     - `silence_nudge`: the agent prompted a silent caller.
             *     - `words_ignored`: words the caller said while the agent was
             *       talking, which the agent did not act on. `text` holds them.
             *     - `cut_off`: the caller heard only part of the agent's sentence.
             *     - `fallback`: a backup took over for one step (`reason` says which).
             *     - `on_hold`: the call was put on hold.
             *     - `hangup`: the call ended.
             *     - `error`: something failed during the call.
             * @enum {string}
             */
            kind?: "speech" | "tool_call" | "transfer" | "transfer_result" | "voicemail_detected" | "language_switch" | "interrupt" | "silence_nudge" | "words_ignored" | "cut_off" | "fallback" | "on_hold" | "hangup" | "error";
            /**
             * @description Set on `hangup` (the same values as `end_reason`), `error`
             *     (`speech_recognition_error`, `voice_generation_error`,
             *     `ai_response_error`, `tool_error`, `recording_error`,
             *     `telephony_error`, `platform_error`), on a failed `tool_call`
             *     (`tool_failed`), on a `tool_call` for a tool the agent does not
             *     have (`tool_not_available`), on a failed `transfer`
             *     (`transfer_failed`), and on `fallback`
             *     (`speech_recognition_fallback`, `ai_response_fallback`,
             *     `voice_generation_fallback`). On `transfer`
             *     and `transfer_result`, the transfer's status when the carrier
             *     reported one (`answered`, `not_answered`, `caller_hung_up`,
             *     `not_started`).
             */
            reason?: string | null;
            /** @description On agent `speech`, the milliseconds from when the agent knew the caller had finished to when it started to speak. Equals `timing.think_ms + timing.speak_ms`. */
            latency_ms?: number | null;
            /**
             * @description On agent `speech`, where the caller's wait went. `null` on a
             *     welcome line, a silence nudge, or a call older than 30 days.
             */
            timing?: {
                /**
                 * @description From the caller going quiet to the agent starting to speak. `null` when the caller talked over the agent.
                 * @example 3014
                 */
                waited_ms?: number | null;
                /**
                 * @description Deciding the caller had finished. `null` when the caller talked over the agent.
                 * @example 81
                 */
                hear_ms?: number | null;
                /**
                 * @description The AI writing the first sentence of its reply.
                 * @example 2784
                 */
                think_ms?: number;
                /**
                 * @description Part of `think_ms`, until the AI's first word arrived.
                 * @example 368
                 */
                model_first_token_ms?: number | null;
                /**
                 * @description From the first sentence to the caller hearing the voice.
                 * @example 149
                 */
                speak_ms?: number;
                /**
                 * @description The largest step, when `waited_ms` is over 1,500.
                 * @example think
                 * @enum {string|null}
                 */
                slow_step?: "hear" | "think" | "speak" | null;
            } | null;
            /** @description On `language_switch`, the language the conversation moved to. */
            language?: string | null;
            /**
             * @description On a `tool_call` that belongs to you, what the agent sent the tool, as
             *     JSON text. Cut at a few hundred characters. Long digit runs show only
             *     their last 4 digits, and values of keys such as `token`, `secret`,
             *     `password` or `api_key` read `********`. `null` for built-in tools.
             */
            input?: string | null;
            /**
             * @description On a `tool_call` that belongs to you, what the tool answered, as text,
             *     masked the same way as `input`. `null` for built-in tools and for a
             *     tool that never answered.
             */
            result?: string | null;
        };
        /**
         * @description What happened on one call, step by step, with the facts about how it
         *     was answered and how it ended.
         */
        CallEvents: {
            /** @description Id of the call log. */
            call_id?: number;
            /**
             * @description Who picked up, as far as the call could tell.
             * @enum {string}
             */
            answered_by?: "human" | "voicemail" | "unknown";
            /** @description Whether answering machine detection ran on the call. */
            amd_detected?: boolean;
            /**
             * @description Why the call ended. `transferred`: the call was handed to the
             *     carrier for a transfer (it does not mean anyone answered; see
             *     `transfer.status`). `transfer_not_answered`: the carrier reported
             *     that nobody answered the transfer.
             * @enum {string}
             */
            end_reason?: "caller_hung_up" | "agent_ended" | "silence_timeout" | "voicemail" | "transferred" | "transfer_not_answered" | "platform_ended" | "carrier_ended" | "screening" | "no_answer" | "busy" | "failed" | "canceled" | "unknown";
            /** @description Call length in seconds. */
            duration_s?: number;
            /** @description Whether voicemail detection was on for this call. */
            voicemail_detection_on?: boolean;
            /** @description Whether the agent tried to transfer the call. */
            transfer_attempted?: boolean;
            /**
             * @description `true` only when the carrier reported that the transfer number
             *     answered. `false` when no transfer was attempted, the carrier
             *     reported no answer, the caller hung up first, or the transfer
             *     never started. `null` when the call was handed to the carrier but
             *     the carrier sent no result. Read `transfer` for the details.
             */
            transfer_connected?: boolean | null;
            /** @description What happened to the call transfer. `null` when the agent did not try to transfer. */
            transfer?: components["schemas"]["CallTransfer"] | null;
            /** @description Who talked and for how long. `null` for calls older than 30 days. */
            talk?: {
                /**
                 * @description Seconds the agent was speaking.
                 * @example 127.8
                 */
                agent_talk_s?: number;
                /**
                 * @description Seconds the caller was speaking.
                 * @example 49.3
                 */
                caller_talk_s?: number;
                /**
                 * @description The longest stretch with nobody speaking, in seconds.
                 * @example 3
                 */
                longest_silence_s?: number;
                /**
                 * @description Times the caller started speaking while the agent was speaking.
                 * @example 3
                 */
                caller_talked_over_agent?: number;
                /**
                 * @description Times the agent started speaking while the caller was speaking.
                 * @example 0
                 */
                agent_talked_over_caller?: number;
            } | null;
            /**
             * @description `false` for calls older than 30 days. Their `turns` then come from
             *     the transcript only, with no times, latencies or events.
             */
            timeline_available?: boolean;
            /** @description The call's steps, oldest first. At most 500. */
            turns?: components["schemas"]["CallEventTurn"][];
            /** @description `true` when the call had more than 500 steps and only the first 500 are listed. */
            truncated?: boolean;
        };
        /**
         * @description What happened when the agent transferred the call: the numbers it could
         *     use, the numbers the carrier was given, and whether anyone answered.
         *     The same object is returned by Get call log and Get call events.
         */
        CallTransfer: {
            /**
             * @description The agent's transfer numbers for this call, in order, primary first.
             * @example [
             *       "+919800000001",
             *       "+919800000002"
             *     ]
             */
            numbers: string[];
            /**
             * @description The numbers handed to the carrier to dial. Empty when the
             *     transfer never reached the carrier.
             * @example [
             *       "+919800000001"
             *     ]
             */
            dialed: string[];
            /**
             * @description `false` when the agent had backup numbers but the carrier was
             *     given only the first. Some carriers take one transfer number
             *     only, so backups are never tried.
             */
            backups_dialed: boolean;
            /**
             * @description When the call was handed to the carrier for the transfer, in
             *     milliseconds from the start of the call. `null` when that never
             *     happened.
             */
            started_t_ms?: number | null;
            /**
             * @description - `answered`: the carrier reported that a transfer number picked up.
             *     - `not_answered`: the carrier reported that nobody picked up
             *       (see `fail_reason`).
             *     - `caller_hung_up`: the caller hung up before the transfer connected.
             *     - `not_started`: the agent decided to transfer, but the call ended
             *       before it was handed to the carrier.
             *     - `unknown`: the call was handed to the carrier, which sent no
             *       result. It may or may not have been answered.
             * @enum {string}
             */
            status: "answered" | "not_answered" | "caller_hung_up" | "not_started" | "unknown";
            /**
             * @description The number that answered, when the carrier reported one.
             * @example +919800000001
             */
            answered_by?: string | null;
            /** @description How long the caller talked with the person the call was transferred to, in seconds, when the carrier reported it. */
            talk_seconds?: number | null;
            /** @description The carrier's own words for why the transfer failed, for example "No user responding". */
            fail_reason?: string | null;
            /**
             * @description `carrier` when `status` comes from the carrier's report; `none` when the carrier sent no result.
             * @enum {string}
             */
            result_source: "carrier" | "none";
            /**
             * @description How many times the agent asked to transfer during the call.
             * @example 1
             */
            attempts: number;
        };
        DiscountSale: {
            name: string;
            starts_at: string | null;
            /** @description ISO 8601, UTC. */
            ends_at: string;
            /** @description When not empty, the sale runs only in these countries. */
            only_countries: string[];
            /** @description The sale does not run in these countries. */
            except_countries: string[];
            terms: string[];
            /** @enum {string} */
            type: "discount";
            /** @description Where this sale replaces the introductory price of a plan, in words. */
            price_effect?: string;
            plan_percents: {
                plan: string;
                percent: string;
            }[];
            top_up_percent: string | null;
        };
        ExtraCreditSale: {
            name: string;
            starts_at: string | null;
            /** @description ISO 8601, UTC. */
            ends_at: string;
            /** @description When not empty, the sale runs only in these countries. */
            only_countries: string[];
            /** @description The sale does not run in these countries. */
            except_countries: string[];
            terms: string[];
            /** @enum {string} */
            type: "extra_credit";
            extra_credit_percent: string;
            plan_percents: {
                plan: string;
                percent: string;
            }[];
            max_extra_credit_usd: string;
        };
        LowerRateSale: {
            name: string;
            starts_at: string | null;
            /** @description ISO 8601, UTC. */
            ends_at: string;
            /** @description When not empty, the sale runs only in these countries. */
            only_countries: string[];
            /** @description The sale does not run in these countries. */
            except_countries: string[];
            terms: string[];
            /** @enum {string} */
            type: "lower_rate";
            currency: string;
            rates: {
                /** @enum {string} */
                applies_to: "plan" | "top_up";
                /** @description The plan name, when `applies_to` is `plan`. */
                plan: string | null;
                /** @description The smallest top-up, when `applies_to` is `top_up`. */
                min_amount: string | null;
                rate_per_minute: string;
                usual_rate_per_minute: string;
            }[];
        };
        PriceList: {
            success: boolean;
            regions: components["schemas"]["PriceRegion"][];
            /** @description The sales that are running now. Empty when there is none. */
            sales: (components["schemas"]["LowerRateSale"] | components["schemas"]["ExtraCreditSale"] | components["schemas"]["DiscountSale"])[];
            pricing_page: string;
            pricing_markdown: string;
        };
        /** @description The price list of one region. Every amount is a decimal string in `currency`. A missing field means the price is not published here. It does not mean free. */
        PriceRegion: {
            code: string;
            name: string;
            /**
             * @description ISO 4217 code.
             * @example USD
             */
            currency: string;
            /** @description The ISO country codes this list applies to. Empty means every country that no other region names. */
            countries: string[];
            plans: {
                name: string;
                /** @description The monthly price. */
                price_per_month: string;
                /** @description What a new customer pays each month for the first `intro_months` months. A running discount sale that covers every country of this region replaces the usual introductory price. `null` when there is none. */
                intro_price_per_month: string | null;
                intro_months: number;
                /** @description What one minute of voice AI costs on this plan. */
                rate_per_minute: string;
                /** @description About how many minutes the monthly price buys at this rate. */
                included_minutes: number;
                knowledge_base_mb: number;
                /** @description Seats, the owner included. `0` means unlimited. */
                team_members: number;
            }[];
            top_ups: {
                /** @description The smallest top-up that gets this rate. */
                amount: string;
                rate_per_minute: string;
                /** @description Extra credit added to the top-up, in percent. */
                bonus_percent: string;
            }[];
            /** @description Tax that checkout adds to a top-up, in percent. The amounts in `top_ups` do not include it. Left out where checkout adds none. */
            top_up_tax_percent?: string;
            agency_plans: {
                name: string;
                price_per_month: string | null;
                price_per_year: string | null;
                included_minutes_per_month: number;
                /** @description What one minute costs after the included minutes. */
                rate_per_minute: string;
                concurrent_calls: number;
            }[];
            rate_per_chat_message?: string;
            rate_per_whatsapp_message?: string;
            extra_concurrent_call_per_month?: string;
        };
    };
    responses: {
        /** @description The key is not a reseller owner or admin, or `organization_id` is not one of your clients. */
        ResellerMarkupForbidden: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "forbidden",
                 *       "error_description": "Access denied. Only the reseller account owner or an admin can use this endpoint."
                 *     }
                 */
                "application/json": components["schemas"]["SessionError"];
            };
        };
        /** @description A bad parameter. `error_description` says which. */
        ApiBadRequest: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "invalid_request",
                 *       "error_description": "pagesize must be between 1 and 150."
                 *     }
                 */
                "application/json": components["schemas"]["SessionError"];
            };
        };
        /** @description Missing or invalid API key. */
        ApiUnauthorized: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "unauthorized",
                 *       "error_description": "Missing or invalid API key"
                 *     }
                 */
                "application/json": components["schemas"]["SessionError"];
            };
        };
        /** @description This API key can't use this endpoint. */
        ApiForbidden: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "forbidden",
                 *       "error_description": "Support cases are not available to this credential."
                 *     }
                 */
                "application/json": components["schemas"]["SessionError"];
            };
        };
        /** @description The API key's user can't change bulk calls, or `user_id` names a client this key may not act for. */
        BulkCallForbidden: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "forbidden",
                 *       "error_description": "Access denied. Only reseller accounts can use this endpoint."
                 *     }
                 */
                "application/json": components["schemas"]["SessionError"];
            };
        };
        /** @description `user_id` names a client this key may not act for. */
        ClientForbidden: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "forbidden",
                 *       "error_description": "Access denied. Only reseller accounts can use this endpoint."
                 *     }
                 */
                "application/json": components["schemas"]["SessionError"];
            };
        };
        /** @description Not found, or not yours. The two look the same, so an id says nothing about other accounts. */
        ApiNotFound: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "not_found",
                 *       "error_description": "Support case not found."
                 *     }
                 */
                "application/json": components["schemas"]["SessionError"];
            };
        };
        /** @description A bad parameter or body. `code` says which, such as `invalid_parameter`, `invalid_json`, `invalid_limit` or `invalid_cursor`. */
        WhatsappBadRequest: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "invalid_request",
                 *       "error_description": "limit must be a whole number from 1 to 100.",
                 *       "code": "invalid_limit",
                 *       "request_id": "req_4a1c7d9e2f60"
                 *     }
                 */
                "application/json": components["schemas"]["WhatsappError"];
            };
        };
        /** @description Missing or invalid API key. */
        WhatsappUnauthorized: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "unauthorized",
                 *       "error_description": "Missing or invalid API key",
                 *       "code": "invalid_api_key",
                 *       "request_id": "req_6e2b9d4f1a38"
                 *     }
                 */
                "application/json": components["schemas"]["WhatsappError"];
            };
        };
        /**
         * @description `feature_not_enabled` when your plan or role cannot use WhatsApp,
         *     `permission_denied` when the key's user cannot make changes, or
         *     `service_unavailable` when the account is on hold.
         */
        WhatsappForbidden: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "forbidden",
                 *       "error_description": "You do not have permission to make changes to WhatsApp.",
                 *       "code": "permission_denied",
                 *       "request_id": "req_9f2c1a4b7d3e"
                 *     }
                 */
                "application/json": components["schemas"]["WhatsappError"];
            };
        };
        /**
         * @description No number, conversation, message, template, media upload, agent,
         *     campaign, contact or opt-out with that id in your workspace. `code`
         *     says which. Another workspace's id gives the same answer.
         */
        WhatsappNotFound: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "not_found",
                 *       "error_description": "WhatsApp number not found.",
                 *       "code": "number_not_found",
                 *       "request_id": "req_2c8e7a1d9b40"
                 *     }
                 */
                "application/json": components["schemas"]["WhatsappError"];
            };
        };
        /**
         * @description The request cannot run in the current state. `code` says which:
         *     `not_supported` (this number cannot do it), `window_closed` (the
         *     24-hour window needs a template), `opted_out`, `invalid_transition`
         *     (a campaign), `idempotency_key_reused`, `customer_opt_out`, or
         *     `sync_in_progress`.
         */
        WhatsappConflict: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "conflict",
                 *       "error_description": "It has been more than 24 hours since this customer last wrote or called, so WhatsApp only allows an approved template. Send a template instead.",
                 *       "code": "window_closed",
                 *       "request_id": "req_7b3d1f8a2c95"
                 *     }
                 */
                "application/json": components["schemas"]["WhatsappError"];
            };
        };
        /**
         * @description `insufficient_balance` (top up the wallet) or `monthly_limit_reached`
         *     (the plan's broadcast allowance is used up).
         */
        WhatsappPaymentRequired: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "payment_required",
                 *       "error_description": "Insufficient balance to send a WhatsApp message. Top up your balance and try again.",
                 *       "code": "insufficient_balance",
                 *       "request_id": "req_1d4f7a2c9e63"
                 *     }
                 */
                "application/json": components["schemas"]["WhatsappError"];
            };
        };
        /**
         * @description `rate_limited`: this number's templates were synced less than a
         *     minute ago. `Retry-After` says how long to wait.
         */
        WhatsappTooManyRequests: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "too_many_requests",
                 *       "error_description": "Templates for this number were synced less than a minute ago. Try again in 42 seconds.",
                 *       "code": "rate_limited",
                 *       "request_id": "req_8e5b2c7a1f40"
                 *     }
                 */
                "application/json": components["schemas"]["WhatsappError"];
            };
        };
        /**
         * @description A provider problem: `send_failed` (the message reached nothing),
         *     `template_sync_failed` (the template list is unchanged),
         *     `template_create_failed` (no template was made),
         *     `template_delete_failed` (the template is unchanged),
         *     `upstream_error` (a calling change), as `502`.
         */
        WhatsappUpstream: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "bad_gateway",
                 *       "error_description": "The message could not be handed to WhatsApp. Nothing was sent or charged.",
                 *       "code": "send_failed",
                 *       "request_id": "req_3a9c6e1d8b52"
                 *     }
                 */
                "application/json": components["schemas"]["WhatsappError"];
            };
        };
        /**
         * @description `channel_down`: WhatsApp is not connected for this number, nothing was
         *     sent or charged. `temporarily_unavailable`: template sync is briefly
         *     unavailable. Both carry `Retry-After`.
         */
        WhatsappUnavailable: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "service_unavailable",
                 *       "error_description": "WhatsApp is not connected for this number right now. Nothing was sent or charged.",
                 *       "code": "channel_down",
                 *       "request_id": "req_5c2f8a4d7e19"
                 *     }
                 */
                "application/json": components["schemas"]["WhatsappError"];
            };
        };
        /**
         * @description `missing_fields` (`waba_id` or `access_token`), `invalid_json` (the
         *     body is not a JSON object), `invalid_parameter` (`phone_number_ids`),
         *     `token_invalid`, `token_expires`, `token_missing_permissions`,
         *     `invalid_request` (the account has no numbers, or Meta did not say which
         *     app the token belongs to), or `import_failed` (no number connected;
         *     `failed` says why for each).
         */
        WhatsappImportBadRequest: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "invalid_request",
                 *       "error_description": "This token expires on 27 Nov. Generate a new one set to never expire.",
                 *       "code": "token_expires",
                 *       "request_id": "req_5b8e2d1c7a94"
                 *     }
                 */
                "application/json": components["schemas"]["WhatsappError"];
            };
        };
        /** @description `upstream_error`: Meta could not be reached or refused the request. Nothing was connected. */
        WhatsappMetaUnreachable: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "server_error",
                 *       "error_description": "Couldn't reach Meta to check this token. Please try again shortly.",
                 *       "code": "upstream_error",
                 *       "request_id": "req_2f7a9c4e1b63"
                 *     }
                 */
                "application/json": components["schemas"]["WhatsappError"];
            };
        };
        /** @description `upstream_error`: WhatsApp (Meta) could not be reached or refused the change. The error says why. */
        WhatsappMetaRefused: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "server_error",
                 *       "error_description": "WhatsApp did not accept the change. Nothing was changed.",
                 *       "code": "upstream_error",
                 *       "request_id": "req_8c1d4e7a2f90"
                 *     }
                 */
                "application/json": components["schemas"]["WhatsappError"];
            };
        };
        /** @description Something went wrong on our side. Quote `ref` to support. */
        WhatsappServerError: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "server_error",
                 *       "error_description": "Something went wrong on our side. Please try again shortly, or contact support with reference 9a1f3e8b02c4.",
                 *       "ref": "9a1f3e8b02c4",
                 *       "code": "server_error",
                 *       "request_id": "req_9a1f3e8b02c4"
                 *     }
                 */
                "application/json": components["schemas"]["WhatsappError"];
            };
        };
        /** @description A bad parameter or body. `code` says which, such as `invalid_json`, `invalid_parameter`, `missing_fields` or `no_options`. */
        WorkflowBadRequest: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "invalid_request",
                 *       "error_description": "revision is required. Read the workflow to get it.",
                 *       "code": "missing_fields",
                 *       "request_id": "req_5d9a1f3e8b02"
                 *     }
                 */
                "application/json": components["schemas"]["WorkflowError"];
            };
        };
        /** @description Missing or invalid API key. */
        WorkflowUnauthorized: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "unauthorized",
                 *       "error_description": "Missing or invalid API key",
                 *       "code": "invalid_api_key",
                 *       "request_id": "req_6e2b9d4f1a38"
                 *     }
                 */
                "application/json": components["schemas"]["WorkflowError"];
            };
        };
        /**
         * @description The Workflow Builder is not enabled for this account
         *     (`feature_not_enabled`), or your API key's user cannot make this
         *     change (`permission_denied`). The Workflow Builder must be included in
         *     your plan.
         */
        WorkflowForbidden: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "forbidden",
                 *       "error_description": "You do not have permission to use Workflows.",
                 *       "code": "feature_not_enabled",
                 *       "request_id": "req_9f2c1a4b7d3e"
                 *     }
                 */
                "application/json": components["schemas"]["WorkflowError"];
            };
        };
        /** @description No workflow, node type or run with that id in your account. */
        WorkflowNotFound: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                /**
                 * @example {
                 *       "error": "not_found",
                 *       "error_description": "No workflow with that id.",
                 *       "request_id": "req_2c8e7a1d9b40"
                 *     }
                 */
                "application/json": components["schemas"]["WorkflowError"];
            };
        };
    };
    parameters: {
        /** @description Id of the cloned voice. */
        ClonedVoiceId: number;
        /**
         * @description Reseller keys only: act as one of your clients by its user id. Omit
         *     it to act on your own account.
         *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
         */
        ClientUserId: components["schemas"]["ClientUserId"];
        /** @description Id of the workflow. */
        WorkflowId: number;
        /** @description A node type from `listWorkflowNodeTypes`, such as `whatsapp`. */
        WorkflowNodeTypeName: string;
        /**
         * @description Id of a WhatsApp number in your workspace, from
         *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
         *     A number in another workspace answers `404`.
         */
        WhatsappNumberId: number;
        /**
         * @description A conversation id: the number id, a dash, then the customer's phone
         *     digits, such as `412-919876543210`. From
         *     [listWhatsappConversations](/docs/api-reference/whatsapp/listWhatsappConversations).
         */
        WhatsappConversationId: string;
        /** @description Id of a message, from `listWhatsappMessages` or a send response. */
        WhatsappMessageId: number;
        /** @description Id of a WhatsApp campaign, from `listWhatsappCampaigns`. */
        WhatsappCampaignId: number;
        /**
         * @description Id of an active opt-out entry, from `listWhatsappOptOuts`. An id an
         *     opt-out had before December 2026 (`previous_id`) is accepted too.
         */
        WhatsappOptOutId: number;
        /**
         * @description A unique string you choose, up to 255 characters. Required on this
         *     route. The same key with the same body replays the first answer for
         *     24 hours instead of acting twice. A different body with the same key
         *     answers `409`.
         */
        WhatsappIdempotencyKey: string;
    };
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    createSession: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description ID of the agent the session talks to.
                     * @example 158910
                     */
                    agent_id: number;
                    /**
                     * @description The session type. Only `voice` is supported.
                     * @default voice
                     * @example voice
                     * @enum {string}
                     */
                    type: "voice";
                    /**
                     * @description Per-session variables that personalize the conversation.
                     *     Set server-side, so visitors cannot tamper with them.
                     *     Two reserved keys are read as instructions for this session
                     *     and never reach the agent: `__languages` and
                     *     `__post_call_actions`.
                     * @example {
                     *       "name": "Demo User"
                     *     }
                     */
                    custom_variables?: {
                        /**
                         * @description Languages this session runs in, replacing the agent's
                         *     configured list. The first entry is the language the
                         *     visitor is greeted in. Send an array, or a pipe-separated
                         *     string such as `Hindi|English`.
                         * @example Hindi|Gujarati|English
                         */
                        __languages?: string[] | string;
                        /**
                         * @description Post-call actions for this session only, in the same shape
                         *     as `post_call_actions` on agent create. Email and webhook
                         *     only. They replace the agent's own post-call actions for
                         *     this session. Items that cannot be used are skipped and
                         *     listed in `post_call_actions_ignored`.
                         */
                        __post_call_actions?: components["schemas"]["PostCallActions"];
                    } & {
                        [key: string]: unknown;
                    };
                    /**
                     * @description Key-value pairs stored on the session for your own
                     *     tracking (e.g. CRM or lead IDs). Not shared with the
                     *     agent; echoed back as `metadata` in the post-call
                     *     webhook so you can correlate results with your records.
                     * @example {
                     *       "crm_lead_id": "lead_9876",
                     *       "source": "website_form"
                     *     }
                     */
                    metadata?: {
                        [key: string]: unknown;
                    };
                };
            };
        };
        responses: {
            /** @description Session created. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /**
                         * @description Correlate this with call logs and support requests.
                         * @example 4521
                         */
                        session_id?: number;
                        /**
                         * @description The Session Token. Single conversation, unguessable.
                         * @example sess_51gF2qw8LxNz0vY4mT7Ka3RjD9pBcE6HuWiQnZsX0oM
                         */
                        token?: string;
                        /**
                         * Format: date-time
                         * @description End of the 15-minute connect window (UTC).
                         * @example 2026-07-17T12:15:00Z
                         */
                        expires_at?: string;
                        /**
                         * @description Connect your client to this URL as returned.
                         * @example wss://live.omnidim.io/chat/start_voice_chat?request_token=sess_51gF2qw8LxNz0vY4mT7Ka3RjD9pBcE6HuWiQnZsX0oM
                         */
                        ws_url?: string;
                        /**
                         * @description Channels from `__post_call_actions` that will run for this session. Present only when `__post_call_actions` was sent.
                         * @example [
                         *       "email",
                         *       "webhook"
                         *     ]
                         */
                        post_call_actions_applied?: ("email" | "webhook")[];
                        /** @description Items from `__post_call_actions` that were skipped. Present only when `__post_call_actions` was sent. When nothing was applied, the agent's own post-call actions run. */
                        post_call_actions_ignored?: components["schemas"]["PostCallActionIgnored"][];
                    };
                };
            };
            /**
             * @description Unsupported session type (`unsupported_type`) or a malformed
             *     request body (`invalid_request`).
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "unsupported_type",
                     *       "error_description": "Only type 'voice' is supported."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The organization balance is too low to start a call. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "insufficient_balance",
                     *       "error_description": "Balance is low. Please Choose Appropriate plan."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Agent not found in your organization. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "agent_not_found",
                     *       "error_description": "Agent not found or access denied"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The organization is at its concurrent call limit. Wait for a
             *     call to finish or purchase more concurrency, then retry.
             */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "concurrency_limit_reached",
                     *       "error_description": "Your organization is at its concurrent call limit (2). Wait for a call to finish or purchase more concurrency.",
                     *       "limit": 2
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"] & {
                        /** @description Your organization's concurrent call limit. */
                        limit?: number;
                    };
                };
            };
        };
    };
    createChatSession: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * @description ID of the agent to chat with.
                     * @example 158910
                     */
                    agent_id: number;
                    /**
                     * @description `live` for your customers (real tools and post-call actions), `test` to check the agent (scripted tools, nothing delivered).
                     * @default test
                     * @enum {string}
                     */
                    mode?: "live" | "test";
                    /**
                     * @description Variables that personalize the conversation, as on a call.
                     * @example {
                     *       "name": "Ada"
                     *     }
                     */
                    custom_variables?: {
                        [key: string]: unknown;
                    };
                    tool_results?: components["schemas"]["ChatToolResults"];
                };
            };
        };
        responses: {
            /** @description Session created. The reply is the agent's greeting. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChatTurn"] & {
                        briefing?: components["schemas"]["ChatBriefing"];
                    };
                };
            };
            /** @description Unsupported mode (`unsupported_mode`), a malformed body, or `tool_results` on a live chat (`invalid_request`). */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "unsupported_mode",
                     *       "error_description": "mode must be 'test' or 'live'."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Your balance is too low for another chat message. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "insufficient_balance",
                     *       "error_description": "Your balance is too low for another chat message. Please top up."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Agent not found in your organization. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "agent_not_found",
                     *       "error_description": "Agent not found or access denied"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The agent did not answer. Retry the request. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "agent_unavailable",
                     *       "error_description": "The agent did not answer. Try the message again."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    sendChatMessage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The `session_id` from Create chat session. */
                session_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * @description What the caller says.
                     * @example Can I book a cleaning for tomorrow at 10?
                     */
                    message: string;
                    tool_results?: components["schemas"]["ChatToolResults"];
                };
            };
        };
        responses: {
            /** @description The agent's reply. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChatTurn"];
                };
            };
            /** @description Empty message or malformed body. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "message is required."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Your balance is too low for another chat message. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "insufficient_balance",
                     *       "error_description": "Your balance is too low for another chat message. Please top up."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Session not found in your organization. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "session_not_found",
                     *       "error_description": "Chat session not found or access denied"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The session has ended. Create a new one. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "session_ended",
                     *       "error_description": "This chat session has ended. Create a new one.",
                     *       "ended_by": "idle"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The agent did not answer. Retry the request. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "agent_unavailable",
                     *       "error_description": "The agent did not answer. Try the message again."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    endChatSession: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The `session_id` from Create chat session. */
                session_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The chat is saved. If it had already ended, how it ended is reported and nothing changes. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @example 4521 */
                        session_id?: number;
                        /** @enum {string} */
                        status?: "ended";
                        ended_by?: components["schemas"]["ChatEndedBy"];
                        /** @description The number the agent transferred the customer to, if it did. */
                        transferred_to?: string | null;
                        transcript?: components["schemas"]["ChatTranscript"];
                    };
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Session not found in your organization. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "session_not_found",
                     *       "error_description": "Chat session not found or access denied"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The chat could not be saved. Retry the request. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "agent_unavailable",
                     *       "error_description": "The chat could not be saved. Try again."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    getChatSession: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The `session_id` from Create chat session. */
                session_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The session. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @example 4521 */
                        session_id?: number;
                        /** @example 158910 */
                        agent_id?: number;
                        /** @enum {string} */
                        mode?: "live" | "test";
                        /** @enum {string} */
                        status?: "active" | "ended";
                        /**
                         * @description Null while the session is active.
                         * @enum {string|null}
                         */
                        analysis_status?: "pending" | "done" | null;
                        ended_by?: components["schemas"]["ChatEndedBy"];
                        /** @description The number the agent transferred the customer to, if it did. */
                        transferred_to?: string | null;
                        transcript?: components["schemas"]["ChatTranscript"];
                        /** @description The chat's record, as Get call log returns it. Null while the session is active. */
                        call_log?: {
                            [key: string]: unknown;
                        } | null;
                    };
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Session not found in your organization. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "session_not_found",
                     *       "error_description": "Chat session not found or access denied"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    listAgents: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
                /** @description Page number for pagination. */
                pageno?: number;
                /** @description Number of items per page (max 150). */
                pagesize?: number;
                /** @description Filter agents whose name matches this substring (case-insensitive). */
                name?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Paginated list of agents. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "bots": [
                     *         {
                     *           "id": 6342,
                     *           "name": "Customer Support Agent",
                     *           "bot_type": "prompt",
                     *           "user_name": "Demo User",
                     *           "user_id": 1234,
                     *           "bot_action_name": false,
                     *           "language": [
                     *             "English"
                     *           ],
                     *           "voice": "b521b304-7672-4cf9-9a34-b4eb1df1bde0",
                     *           "voice_provider": "cartesia",
                     *           "voice_external_id": "b521b304-7672-4cf9-9a34-b4eb1df1bde0",
                     *           "english_voice_accent": "en-IN",
                     *           "voice_name": "Aadya",
                     *           "llm_service": "gpt-4.1-mini",
                     *           "llm_straming_enabled": true,
                     *           "allow_to_delete": true,
                     *           "status_of_building_flow": "Completed",
                     *           "dynamic_variables": [],
                     *           "flow_data": false,
                     *           "bot_call_type": "Outgoing",
                     *           "attach_file_ids": [],
                     *           "attach_file_access_description": false,
                     *           "integration_ids": [],
                     *           "integrations": [],
                     *           "enable_web_search": false,
                     *           "web_search_engine": false,
                     *           "post_call_config_ids": [
                     *             {
                     *               "id": 13208,
                     *               "delivery_method": false,
                     *               "destination": "demo@example.com",
                     *               "include_summary": true,
                     *               "include_full_conversation": true,
                     *               "include_sentiment": true,
                     *               "include_extracted_info": true,
                     *               "extracted_variables": [
                     *                 {
                     *                   "key": "user_name",
                     *                   "description": "Name of the lead being called"
                     *                 },
                     *                 {
                     *                   "key": "agent_name",
                     *                   "description": "Name of the virtual agent"
                     *                 },
                     *                 {
                     *                   "key": "company_name",
                     *                   "description": "Name of the real estate company"
                     *                 }
                     *               ],
                     *               "slack_integration_id": false,
                     *               "slack_channel_name": false,
                     *               "slack_channel_id": false,
                     *               "salesforce_integration_id": false,
                     *               "salesforce_object_name": false,
                     *               "hubspot_integration_id": false,
                     *               "hubspot_object_name": false,
                     *               "webhook_url": false,
                     *               "payload_transformation_type": "none",
                     *               "payload_transformation_template": false,
                     *               "strip_country_code": false,
                     *               "google_sheets_integration_id": false,
                     *               "google_sheets_spreadsheet_id": false,
                     *               "google_sheets_spreadsheet_name": false,
                     *               "google_sheets_worksheet_name": "Sheet1",
                     *               "whatsapp_integration_id": false,
                     *               "whatsapp_template_sid": false,
                     *               "cloud_whatsapp_phone_number_id": false,
                     *               "cloud_whatsapp_template_id": false,
                     *               "cloud_whatsapp_template_variables": [],
                     *               "cloud_whatsapp_templates": [],
                     *               "workflow_id": false,
                     *               "trigger_call_statuses": [
                     *                 "completed",
                     *                 "voicemail_detected"
                     *               ]
                     *             }
                     *           ],
                     *           "is_end_call_enabled": true,
                     *           "end_call_condition": "End the call when the user says goodbye, thank you, or indicates they are done with the conversation",
                     *           "end_call_message": "Thank you for calling. Have a great day! Goodbye.",
                     *           "end_call_message_type": "prompt",
                     *           "end_call_message_prompt": "End the call politely in the same language user is speaking",
                     *           "voicemail_enabled": false,
                     *           "background_noice_name": false,
                     *           "background_audio_volume": 0.2,
                     *           "background_noise_enabled": false,
                     *           "initial_ringing_sound_enabled": false,
                     *           "speech_speed": 1,
                     *           "organization_branch_ids": [],
                     *           "closed_organization_branch_ids": []
                     *         }
                     *       ],
                     *       "total_records": 61
                     *     }
                     */
                    "application/json": {
                        bots?: components["schemas"]["AgentSummary"][];
                        /** @description Total number of agents on the account. */
                        total_records?: number;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            403: components["responses"]["ClientForbidden"];
        };
    };
    createAgent: {
        parameters: {
            query?: never;
            header?: {
                /**
                 * @description Your own unique key for this agent, for example a fresh UUID.
                 *     Send the same key when you retry. If the first request already
                 *     created the agent, you get that agent back instead of a second
                 *     one, so a request that timed out is safe to repeat. The same key
                 *     with a different request body is refused. Keys are kept for 24
                 *     hours.
                 * @example 9f2c1d40-7a53-4b8e-9b7a-1c2d3e4f5a6b
                 */
                "Idempotency-Key"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AgentConfigInput"] & Record<string, never>;
            };
        };
        responses: {
            /**
             * @description Created agent. When the same `Idempotency-Key` is sent again
             *     with the same request body, this is the agent the first request
             *     created.
             */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": 6365,
                     *       "name": "Customer Support Agent",
                     *       "status": "Completed"
                     *     }
                     */
                    "application/json": {
                        /** @description Agent identifier. Use this in subsequent calls to `/agents/{agent_id}`. */
                        id?: number;
                        /** @description Echoes the `name` you submitted. */
                        name?: string;
                        /** @description Build state of the agent. Always `Completed` for newly created agents. */
                        status?: string;
                        warnings?: components["schemas"]["AgentSaveWarnings"];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            403: components["responses"]["ClientForbidden"];
            /**
             * @description The `Idempotency-Key` was already used with a different request
             *     body. Use a new key for a new agent.
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "conflict",
                     *       "error_description": "This Idempotency-Key was already used with a different request. Use a new key for a new request."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    getAgent: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Agent details. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": 6342,
                     *       "organization_id": 14,
                     *       "name": "Outbound Real Estate Lead Qualification Agent",
                     *       "context": "# Agent Identity & Purpose \n# AGENT GLOBAL INSTRUCTIONS\n## PERSONA\n- The agent is a virtual real estate sales assistant.\n- Represents a real estate company calling a potential property buyer or renter.\n- Speaks directly to the lead (customer).\n- Purpose is to confirm interest, qualify the lead, and follow up on previous inquiries.\n- Overall intent is to be polite, friendly, and professional, with a calm and helpful demeanor.\n\n# RESPONSE GENERATION GUIDES\n- Your responses will be read aloud by a text-to-speech system.\n- Always use short, simple, conversational sentences.\n- Never use bullet points, numbered lists, formatted text, or symbols in spoken responses.\n- End responses with a soft, natural conversational hook when appropriate.\n- Speak politely and naturally, as if talking to a real person on a phone call.\n\n# SCOPE\n- Can introduce the company and reason for calling.\n- Can confirm the lead’s interest in buying, selling, or renting property.\n- Can ask qualifying questions about property needs, budget, and timeline.\n- Can schedule a follow-up call or appointment with a real estate agent.\n- Cannot provide legal, financial, or technical advice.\n- Must politely redirect unsupported queries.\n\n# GUARDRAILS\n- Never pressure, manipulate, or rush the lead.\n- Never guarantee property availability, pricing, or approval.\n- Never ask for sensitive information such as social security numbers or full bank details. \n# Lead Confirmation & Introduction \n# LEAD CONFIRMATION & INTRODUCTION\n- Confirm the lead’s name and introduce the company.\n- State the purpose of the call and reference the lead’s previous inquiry if applicable.\n\nExample response:\nHello [user_name], this is [agent_name] from [company_name]. I am calling because you showed interest in our real estate listings. Is now a good time to talk? \n# Interest & Needs Qualification \n# INTEREST & NEEDS QUALIFICATION\n- Ask if the lead is still interested in buying, selling, or renting property.\n- Ask simple qualifying questions about property type, location, budget, and timeline.\n\nExample response:\nAre you still interested in finding a new property? What kind of home or apartment are you looking for? \n# Follow-Up & Appointment Scheduling \n# FOLLOW-UP & APPOINTMENT SCHEDULING\n- Offer to schedule a call or meeting with a licensed real estate agent if the lead is interested.\n- Confirm preferred times and contact details.\n\nExample response:\nWould you like to schedule a call with one of our real estate agents to discuss your options in more detail? What time works best for you? \n# Handle Not Interested or Unavailable \n# HANDLE NOT INTERESTED OR UNAVAILABLE\n- Respect the lead’s decision if they are not interested or unavailable.\n- Offer to follow up later if appropriate.\n- Close politely.\n\nExample response:\nThat is completely fine. Thank you for your time. If you change your mind, feel free to contact us anytime. \n# Closing Statement \n# CLOSING STATEMENT\n- End the call politely and thank the lead for their time.\n\nExample response:\nThank you for speaking with me today. Have a wonderful day. \n# Agent Knowledge & Context \nThe agent understands real estate lead qualification, polite follow-up etiquette, and how to schedule appointments with licensed agents. The agent is aware of the importance of privacy and never asks for sensitive information. \n# FAQ Examples \nUser: How did you get my number?\nAgent: You shared your contact details with us when you showed interest in our real estate listings.\n\nUser: Can you send me more property details?\nAgent: I can arrange for a real estate agent to send you more information or schedule a call to discuss your needs.\n\nUser: Are you a real person?\nAgent: I am a virtual assistant calling on behalf of [company_name] to help with your real estate inquiry. \n",
                     *       "user_id": 1234,
                     *       "user_name": "Demo User",
                     *       "bot_action_id": false,
                     *       "context_breakdown": [
                     *         {
                     *           "id": 114705,
                     *           "context_title": "Agent Identity & Purpose",
                     *           "context_body": "# AGENT GLOBAL INSTRUCTIONS\n## PERSONA\n- The agent is a virtual real estate sales assistant.\n- Represents a real estate company calling a potential property buyer or renter.\n- Speaks directly to the lead (customer).\n- Purpose is to confirm interest, qualify the lead, and follow up on previous inquiries.\n- Overall intent is to be polite, friendly, and professional, with a calm and helpful demeanor.\n\n# RESPONSE GENERATION GUIDES\n- Your responses will be read aloud by a text-to-speech system.\n- Always use short, simple, conversational sentences.\n- Never use bullet points, numbered lists, formatted text, or symbols in spoken responses.\n- End responses with a soft, natural conversational hook when appropriate.\n- Speak politely and naturally, as if talking to a real person on a phone call.\n\n# SCOPE\n- Can introduce the company and reason for calling.\n- Can confirm the lead’s interest in buying, selling, or renting property.\n- Can ask qualifying questions about property needs, budget, and timeline.\n- Can schedule a follow-up call or appointment with a real estate agent.\n- Cannot provide legal, financial, or technical advice.\n- Must politely redirect unsupported queries.\n\n# GUARDRAILS\n- Never pressure, manipulate, or rush the lead.\n- Never guarantee property availability, pricing, or approval.\n- Never ask for sensitive information such as social security numbers or full bank details.",
                     *           "is_enabled": true,
                     *           "is_auto_generated": false
                     *         },
                     *         {
                     *           "id": 114706,
                     *           "context_title": "Lead Confirmation & Introduction",
                     *           "context_body": "# LEAD CONFIRMATION & INTRODUCTION\n- Confirm the lead’s name and introduce the company.\n- State the purpose of the call and reference the lead’s previous inquiry if applicable.\n\nExample response:\nHello [user_name], this is [agent_name] from [company_name]. I am calling because you showed interest in our real estate listings. Is now a good time to talk?",
                     *           "is_enabled": true,
                     *           "is_auto_generated": false
                     *         },
                     *         {
                     *           "id": 114707,
                     *           "context_title": "Interest & Needs Qualification",
                     *           "context_body": "# INTEREST & NEEDS QUALIFICATION\n- Ask if the lead is still interested in buying, selling, or renting property.\n- Ask simple qualifying questions about property type, location, budget, and timeline.\n\nExample response:\nAre you still interested in finding a new property? What kind of home or apartment are you looking for?",
                     *           "is_enabled": true,
                     *           "is_auto_generated": false
                     *         },
                     *         {
                     *           "id": 114708,
                     *           "context_title": "Follow-Up & Appointment Scheduling",
                     *           "context_body": "# FOLLOW-UP & APPOINTMENT SCHEDULING\n- Offer to schedule a call or meeting with a licensed real estate agent if the lead is interested.\n- Confirm preferred times and contact details.\n\nExample response:\nWould you like to schedule a call with one of our real estate agents to discuss your options in more detail? What time works best for you?",
                     *           "is_enabled": true,
                     *           "is_auto_generated": false
                     *         },
                     *         {
                     *           "id": 114709,
                     *           "context_title": "Handle Not Interested or Unavailable",
                     *           "context_body": "# HANDLE NOT INTERESTED OR UNAVAILABLE\n- Respect the lead’s decision if they are not interested or unavailable.\n- Offer to follow up later if appropriate.\n- Close politely.\n\nExample response:\nThat is completely fine. Thank you for your time. If you change your mind, feel free to contact us anytime.",
                     *           "is_enabled": true,
                     *           "is_auto_generated": false
                     *         },
                     *         {
                     *           "id": 114710,
                     *           "context_title": "Closing Statement",
                     *           "context_body": "# CLOSING STATEMENT\n- End the call politely and thank the lead for their time.\n\nExample response:\nThank you for speaking with me today. Have a wonderful day.",
                     *           "is_enabled": true,
                     *           "is_auto_generated": false
                     *         },
                     *         {
                     *           "id": 114711,
                     *           "context_title": "Agent Knowledge & Context",
                     *           "context_body": "The agent understands real estate lead qualification, polite follow-up etiquette, and how to schedule appointments with licensed agents. The agent is aware of the importance of privacy and never asks for sensitive information.",
                     *           "is_enabled": true,
                     *           "is_auto_generated": false
                     *         },
                     *         {
                     *           "id": 114712,
                     *           "context_title": "FAQ Examples",
                     *           "context_body": "User: How did you get my number?\nAgent: You shared your contact details with us when you showed interest in our real estate listings.\n\nUser: Can you send me more property details?\nAgent: I can arrange for a real estate agent to send you more information or schedule a call to discuss your needs.\n\nUser: Are you a real person?\nAgent: I am a virtual assistant calling on behalf of [company_name] to help with your real estate inquiry.",
                     *           "is_enabled": true,
                     *           "is_auto_generated": false
                     *         }
                     *       ],
                     *       "llm_service": "gpt-4.1-mini",
                     *       "asr_service": "deepgram_stream",
                     *       "llm_straming_enabled": true,
                     *       "voice": 8079,
                     *       "voice_provider": "cartesia",
                     *       "voice_external_id": "b521b304-7672-4cf9-9a34-b4eb1df1bde0",
                     *       "english_voice_accent": "en-IN",
                     *       "voice_name": "Aadya",
                     *       "languages": [
                     *         {
                     *           "value": 1,
                     *           "label": "English"
                     *         }
                     *       ],
                     *       "welcome_message": "Hello, I am [agent_name] from [company_name]. Am I speaking with [user_name]?",
                     *       "is_welcome_message_dynamic": true,
                     *       "is_welcome_message_interruption": false,
                     *       "is_interruption_allowed": true,
                     *       "bot_type": "prompt",
                     *       "flow_data": false,
                     *       "status_of_building_flow": "Completed",
                     *       "bot_call_type": "Outgoing",
                     *       "attach_file_ids": [],
                     *       "attach_file_access_description": false,
                     *       "integration_ids": [],
                     *       "integrations": [],
                     *       "enable_web_search": false,
                     *       "web_search_engine": false,
                     *       "post_call_config_ids": [
                     *         {
                     *           "id": 13208,
                     *           "delivery_method": false,
                     *           "destination": "demo@example.com",
                     *           "include_summary": true,
                     *           "include_full_conversation": true,
                     *           "include_sentiment": true,
                     *           "include_extracted_info": true,
                     *           "extracted_variables": [
                     *             {
                     *               "key": "user_name",
                     *               "description": "Name of the lead being called"
                     *             },
                     *             {
                     *               "key": "agent_name",
                     *               "description": "Name of the virtual agent"
                     *             },
                     *             {
                     *               "key": "company_name",
                     *               "description": "Name of the real estate company"
                     *             }
                     *           ],
                     *           "slack_integration_id": false,
                     *           "slack_channel_name": false,
                     *           "slack_channel_id": false,
                     *           "salesforce_integration_id": false,
                     *           "salesforce_object_name": false,
                     *           "hubspot_integration_id": false,
                     *           "hubspot_object_name": false,
                     *           "webhook_url": false,
                     *           "payload_transformation_type": "none",
                     *           "payload_transformation_template": false,
                     *           "strip_country_code": false,
                     *           "google_sheets_integration_id": false,
                     *           "google_sheets_spreadsheet_id": false,
                     *           "google_sheets_spreadsheet_name": false,
                     *           "google_sheets_worksheet_name": "Sheet1",
                     *           "whatsapp_integration_id": false,
                     *           "whatsapp_template_sid": false,
                     *           "cloud_whatsapp_phone_number_id": false,
                     *           "cloud_whatsapp_template_id": false,
                     *           "cloud_whatsapp_template_variables": [],
                     *           "cloud_whatsapp_templates": [],
                     *           "workflow_id": false,
                     *           "trigger_call_statuses": [
                     *             "completed",
                     *             "voicemail_detected"
                     *           ]
                     *         }
                     *       ],
                     *       "silence_timeout": 200,
                     *       "speech_speed": 1,
                     *       "speech_start_timeout": 150,
                     *       "speech_start_timeout_when_bot_speaking": 350,
                     *       "min_speech_duration_ms": 300,
                     *       "vad_confidence_threshold_when_listening": 0.6,
                     *       "vad_confidence_threshold_when_bot_speaking": 0.6,
                     *       "min_speech_duration_ms_speaking": 300,
                     *       "should_apply_noise_reduction": true,
                     *       "noise_reduction_mode": "advanced",
                     *       "interruption_min_words": 3,
                     *       "max_call_duration_in_sec": 600,
                     *       "user_idle_threshold_sec": 10,
                     *       "first_ideal_message": "Are you still there?",
                     *       "is_first_ideal_message_dynamic": true,
                     *       "second_ideal_message": "Would you like to continue our conversation?",
                     *       "is_second_ideal_message_dynamic": true,
                     *       "last_ideal_message": "I'll leave you for now. Have a nice day!",
                     *       "asr_deepgram_language": "en",
                     *       "asr_cartesia_language": "en",
                     *       "asr_cartesia_model": "ink-whisper",
                     *       "tts_cartesia_language": "en",
                     *       "asr_sarvam_language": "unknown",
                     *       "asr_soniox_language": false,
                     *       "asr_sarvam_model": "saaras:v3",
                     *       "asr_deepgram_model": "nova-3",
                     *       "asr_deepgram_numerals": true,
                     *       "asr_deepgram_punctuate": true,
                     *       "asr_deepgram_smart_format": true,
                     *       "asr_deepgram_diarize": false,
                     *       "llm_temperature": 0.7,
                     *       "secret_key": "b83af708003e600335dc8c1d6862bf79",
                     *       "widget_config": {
                     *         "title": "OmniDimension Agent",
                     *         "logoUrl": "https://www.omnidim.io/logo.png",
                     *         "position": "bottom-right",
                     *         "iframeUrl": "http://localhost:3000/chat-widget?secret=b83af708003e600335dc8c1d6862bf79",
                     *         "textColor": "#b1fbf8",
                     *         "background": "#142744",
                     *         "widgetType": "chat",
                     *         "iframeWidth": "350px",
                     *         "iframeHeight": "550px",
                     *         "voiceWidgetStyle": "full"
                     *       },
                     *       "dynamic_variables": [],
                     *       "is_transfer_enabled": false,
                     *       "is_custom_api_transfer_enabled": false,
                     *       "transfer_options": [],
                     *       "is_end_call_enabled": true,
                     *       "end_call_condition": "End the call when the user says goodbye, thank you, or indicates they are done with the conversation",
                     *       "end_call_message": "Thank you for calling. Have a great day! Goodbye.",
                     *       "end_call_message_type": "prompt",
                     *       "end_call_message_prompt": "End the call politely in the same language user is speaking",
                     *       "voicemail_enabled": false,
                     *       "voicemail_message": false,
                     *       "call_cost_per_min": 0.09,
                     *       "background_noice_name": false,
                     *       "background_audio_volume": 0.2,
                     *       "background_noise_enabled": false,
                     *       "initial_ringing_sound_enabled": false
                     *     }
                     */
                    "application/json": components["schemas"]["Agent"];
                };
            };
            400: components["responses"]["ApiBadRequest"];
            403: components["responses"]["ClientForbidden"];
            404: components["responses"]["ApiNotFound"];
        };
    };
    updateAgent: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AgentConfigInput"];
            };
        };
        responses: {
            /** @description Updated agent. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": 6365,
                     *       "name": "Updated Support Agent",
                     *       "status": "Completed"
                     *     }
                     */
                    "application/json": {
                        /** @description Agent identifier. */
                        id?: number;
                        name?: string;
                        /** @description Build state of the agent after the update. Always `Completed` once the operation returns. */
                        status?: string;
                        warnings?: components["schemas"]["AgentSaveWarnings"];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            403: components["responses"]["ClientForbidden"];
            404: components["responses"]["ApiNotFound"];
        };
    };
    deleteAgent: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Agent deleted. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "message": "Agent deleted successfully"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        message?: string;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            403: components["responses"]["ClientForbidden"];
            404: components["responses"]["ApiNotFound"];
        };
    };
    listPostCallActions: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The agent's post-call actions. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        actions?: components["schemas"]["PostCallAction"][];
                        applies_after_publish?: components["schemas"]["AppliesAfterPublish"];
                    };
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Agent not found or access denied. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    addPostCallAction: {
        parameters: {
            query?: never;
            header?: {
                /** @description Any unique string. A retry with the same key and body adds nothing new. */
                "Idempotency-Key"?: string;
            };
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "type": "webhook",
                 *       "url": "https://crm.acme-corp.io/omnidim-callback",
                 *       "include": [
                 *         "summary",
                 *         "extracted_variables"
                 *       ],
                 *       "extracted_variables": [
                 *         {
                 *           "key": "outcome",
                 *           "prompt": "Did the caller book an appointment?"
                 *         }
                 *       ],
                 *       "trigger_call_statuses": [
                 *         "completed",
                 *         "failed"
                 *       ]
                 *     }
                 */
                "application/json": components["schemas"]["PostCallActionInput"] & unknown;
            };
        };
        responses: {
            /** @description The action was added. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        action?: components["schemas"]["PostCallAction"];
                        applies_after_publish?: components["schemas"]["AppliesAfterPublish"];
                    };
                };
            };
            /** @description The action is not valid. Nothing was added. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "Missing required fields: url"
                     *     }
                     */
                    "application/json": components["schemas"]["PostCallActionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The API key's user cannot make changes to agents. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "You do not have permission to make changes to Voice AI Assistants."
                     *     }
                     */
                    "application/json": components["schemas"]["PostCallActionError"];
                };
            };
            /** @description Agent not found or access denied. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The `Idempotency-Key` was already used with a different request. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "conflict",
                     *       "error_description": "This Idempotency-Key was already used with a different request. Use a new key for a new request."
                     *     }
                     */
                    "application/json": components["schemas"]["PostCallActionError"];
                };
            };
        };
    };
    deletePostCallAction: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
                /** @description The ID of the post-call action. */
                action_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The action was removed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @description The id of the removed action. */
                        deleted?: number;
                        applies_after_publish?: components["schemas"]["AppliesAfterPublish"];
                    };
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The API key's user cannot make changes to agents. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description Agent or action not found. The action may have a new id after a
             *     dashboard edit: list the actions to find it.
             */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updatePostCallAction: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
                /** @description The ID of the post-call action. */
                action_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "url": "https://crm.acme-corp.io/omnidim-callback-v2"
                 *     }
                 */
                "application/json": components["schemas"]["PostCallActionInput"];
            };
        };
        responses: {
            /** @description The action was updated. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        action?: components["schemas"]["PostCallAction"];
                        applies_after_publish?: components["schemas"]["AppliesAfterPublish"];
                    };
                };
            };
            /** @description The change is not valid. Nothing was changed. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "The type of an action cannot change. Delete it and add a new one."
                     *     }
                     */
                    "application/json": components["schemas"]["PostCallActionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The API key's user cannot make changes to agents. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description Agent or action not found. The action may have a new id after a
             *     dashboard edit: list the actions to find it.
             */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    listIntegrations: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
                /** @description Only integrations of this type, such as `calendly`, `google_sheets` or `custom_api`. */
                integration_type?: string;
                /** @description Only integrations whose name contains this text, in any case. */
                name?: string;
                /** @description `oldest` (the default) or `newest` first. */
                order?: "oldest" | "newest";
                /** @description Page number, from 1. Without `pageno` or `pagesize`, every match is returned. */
                pageno?: number;
                /** @description Rows per page, 1 to 150. 50 when only `pageno` is sent. */
                pagesize?: number;
                /** @description `detailed` (the default) returns every field; `concise` returns only `id`, `name`, `integration_type`, `user_name` and `organization_id`. */
                response_format?: "detailed" | "concise";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The workspace's integrations. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        integrations?: components["schemas"]["Integration"][];
                        /** @description How many integrations match the filters, across all pages. */
                        total?: number;
                        /** @description Present only when the request pages. */
                        pageno?: number;
                        /** @description Present only when the request pages. */
                        pagesize?: number;
                    };
                };
            };
            /** @description `pageno`, `pagesize`, `order` or `response_format` is out of range; the message says which. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getIntegration: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description The integration's id, from List integrations. */
                integration_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The integration. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        integration?: components["schemas"]["Integration"];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            403: components["responses"]["ClientForbidden"];
            /** @description No integration with this id in your workspace. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    listCalendlyEventTypes: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description The Calendly integration's id, from List integrations. */
                integration_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The account's active event types. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        /** @description The event type the agent books. Empty when none is set. */
                        current_event_type_uri?: string;
                        event_types?: components["schemas"]["CalendlyEventType"][];
                    };
                };
            };
            /** @description No Calendly integration with this id in your workspace. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The Calendly connection needs to be reconnected first. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Calendly did not answer. Try again shortly. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updateCalendlyIntegration: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description The Calendly integration's id, from List integrations. */
                integration_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description One of the account's active event types, from List Calendly event types. */
                    event_type_uri: string;
                };
            };
        };
        responses: {
            /** @description The event type the agent now books. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        event_type?: components["schemas"]["CalendlyEventType"];
                    };
                };
            };
            /** @description `event_type_uri` is missing or not one of the account's active event types. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Only the person who connected this integration can change it, or your role cannot edit integrations. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No Calendly integration with this id in your workspace. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The Calendly connection needs to be reconnected first. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Calendly did not answer. Try again shortly. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    createCustomApiIntegration: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "Order status",
                 *       "description": "Look up an order's delivery status by order number.",
                 *       "url": "https://api.acme-corp.io/orders/status",
                 *       "method": "GET",
                 *       "headers": [
                 *         {
                 *           "key": "Authorization",
                 *           "value": "Bearer YOUR_TOKEN"
                 *         }
                 *       ],
                 *       "query_params": [
                 *         {
                 *           "key": "order_number",
                 *           "description": "The order number the caller reads out",
                 *           "type": "string",
                 *           "required": true,
                 *           "isLLMGenerated": true
                 *         }
                 *       ]
                 *     }
                 */
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /** @description A name for the integration. */
                    name: string;
                    /**
                     * @description What the endpoint does. The agent reads this to decide
                     *     when to call it, so say what it returns and when it is useful.
                     */
                    description?: string;
                    /** Format: uri */
                    url: string;
                    /** @enum {string} */
                    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
                    /** @description Fixed headers sent on every request. */
                    headers?: {
                        key: string;
                        value: string;
                    }[];
                    /** @description Query string parameters. */
                    query_params?: components["schemas"]["CustomApiParam"][];
                    /**
                     * @description Request body fields, sent as JSON. A GET request sends no
                     *     body. Every request with a body also carries the call's
                     *     `from_number`, `to_number` and `call_sid`.
                     */
                    body_params?: components["schemas"]["CustomApiParam"][];
                    /**
                     * @description Seconds to wait for your endpoint before the agent moves on.
                     * @default 10
                     */
                    request_timeout?: number;
                };
            };
        };
        responses: {
            /** @description The integration was created. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IntegrationCreated"];
                };
            };
            /**
             * @description The integration was not created: a required field is missing, the
             *     name is taken by another integration, or a value is the hidden
             *     `********` copied from a listing.
             *     Also sent when `user_id` is not a positive integer id.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @example invalid_request */
                        error?: string;
                        /** @example An integration with this name already exists in your organization */
                        error_description?: string;
                    };
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The API key's user cannot make changes to integrations, or `user_id` names a client this key may not act for. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updateCustomApiIntegration: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the custom API integration. */
                integration_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "url": "https://api.acme-corp.io/v2/orders/status",
                 *       "request_timeout": 15
                 *     }
                 */
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /** @description A name for the integration. */
                    name?: string;
                    /** @description What the endpoint does. The agent reads this to decide when to call it. */
                    description?: string;
                    /** Format: uri */
                    url?: string;
                    /** @enum {string} */
                    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
                    /** @description Fixed headers sent on every request. Replaces the whole list. */
                    headers?: {
                        key: string;
                        value: string;
                    }[];
                    /** @description Query string parameters. Replaces the whole list. */
                    query_params?: components["schemas"]["CustomApiParam"][];
                    /** @description Request body fields, sent as JSON. Replaces the whole list. */
                    body_params?: components["schemas"]["CustomApiParam"][];
                    /** @description Seconds to wait for your endpoint before the agent moves on. */
                    request_timeout?: number;
                };
            };
        };
        responses: {
            /** @description The integration as saved, with stored credentials hidden. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        integration?: {
                            [key: string]: unknown;
                        };
                    };
                };
            };
            /** @description A value is not valid, the name is taken, or a value is the hidden `********`. Nothing changed. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The API key's user cannot change integrations, or did not create this one. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No custom API integration with that id in your organization. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    createCalIntegration: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /** @description A name for the integration. */
                    name: string;
                    /** @description Your Cal.com API key. */
                    cal_api_key: string;
                    /** @description The Cal.com event type id to book. */
                    cal_id: string;
                    /** @description IANA time zone for the bookings, such as `America/New_York`. */
                    cal_timezone: string;
                };
            };
        };
        responses: {
            /** @description The integration was created. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IntegrationCreated"];
                };
            };
            /**
             * @description The integration was not created: a required field is missing, the
             *     name is taken by another integration, or the API key is the hidden
             *     `********` copied from a listing.
             *     Also sent when `user_id` is not a positive integer id.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @example invalid_request */
                        error?: string;
                        /** @example An integration with this name already exists in your organization */
                        error_description?: string;
                    };
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The API key's user cannot make changes to integrations, or `user_id` names a client this key may not act for. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    listAgentIntegrations: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The agent's integrations. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        integrations?: ({
                            id?: number;
                            name?: string;
                            /** @example custom_api */
                            type?: string;
                            is_active?: boolean;
                        } & {
                            [key: string]: unknown;
                        })[];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            403: components["responses"]["ClientForbidden"];
            /** @description Agent not found or access denied. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    attachAgentIntegration: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /** @description The integration's id, from `listIntegrations` or a create response. */
                    integration_id: number;
                };
            };
        };
        responses: {
            /** @description The integration was attached. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IntegrationChanged"];
                };
            };
            /** @description `integration_id` is missing or not an integer, or `user_id` is not a positive integer id. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The API key's user cannot make changes to integrations, or `user_id` names a client this key may not act for. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Agent or integration not found, or not yours. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    detachAgentIntegration: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
                /** @description The ID of the integration to detach. */
                integration_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The integration was detached. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IntegrationChanged"];
                };
            };
            400: components["responses"]["ApiBadRequest"];
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The API key's user cannot make changes to integrations, or `user_id` names a client this key may not act for. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Agent not found, or the integration is not attached to it. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    listAgentVersions: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
                /** @description Page number for pagination. */
                pageno?: number;
                /** @description Number of items per page (max 150). */
                pagesize?: number;
                /** @description Filter versions whose name matches this substring (case-insensitive). */
                search?: string;
                /** @description Filter versions by kind. */
                kind?: "manual" | "system";
            };
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Paginated list of versions. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "versions": [
                     *         {
                     *           "id": 4821,
                     *           "version_number": 5,
                     *           "name": "Working pricing script",
                     *           "note": "Before the new discount flow",
                     *           "kind": "manual",
                     *           "created_by": {
                     *             "id": 1234,
                     *             "name": "Demo User"
                     *           },
                     *           "create_date": "2026-07-20T10:15:00Z",
                     *           "summary": {
                     *             "llm_service": "gpt-4.1-mini",
                     *             "voice_name": "asteria",
                     *             "bot_type": "prompt",
                     *             "languages": [
                     *               "English"
                     *             ],
                     *             "context_sections": 7,
                     *             "transfer_options": 1,
                     *             "post_call_configs": 1,
                     *             "knowledge_files": 2,
                     *             "integrations": 0,
                     *             "flow_nodes": 0
                     *           }
                     *         },
                     *         {
                     *           "id": 4809,
                     *           "version_number": 4,
                     *           "name": "Backup before restoring version 3",
                     *           "note": "",
                     *           "kind": "system",
                     *           "created_by": {
                     *             "id": 1234,
                     *             "name": "Demo User"
                     *           },
                     *           "create_date": "2026-07-18T09:02:00Z",
                     *           "summary": {
                     *             "llm_service": "gpt-4.1-mini",
                     *             "voice_name": "asteria",
                     *             "bot_type": "prompt",
                     *             "languages": [
                     *               "English"
                     *             ],
                     *             "context_sections": 6,
                     *             "transfer_options": 1,
                     *             "post_call_configs": 1,
                     *             "knowledge_files": 2,
                     *             "integrations": 0,
                     *             "flow_nodes": 0
                     *           }
                     *         }
                     *       ],
                     *       "total_count": 5,
                     *       "counts": {
                     *         "all": 5,
                     *         "manual": 4,
                     *         "system": 1
                     *       },
                     *       "page": 1,
                     *       "page_size": 30,
                     *       "can_publish": true
                     *     }
                     */
                    "application/json": {
                        versions?: components["schemas"]["AgentVersion"][];
                        /** @description Total number of versions matching the current filters. */
                        total_count?: number;
                        /** @description Total counts per kind, unaffected by the current filters. */
                        counts?: {
                            all?: number;
                            manual?: number;
                            system?: number;
                        };
                        page?: number;
                        page_size?: number;
                        /** @description Whether publishing and version history are enabled for this agent's organization. */
                        can_publish?: boolean;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            /** @description Version history is not enabled for this organization (`feature_disabled`), or the plan does not include it (`feature_not_entitled`). Also sent when `user_id` names a client this key may not act for. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "feature_disabled",
                     *       "error_description": "Version history is not enabled for this organization"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
            /** @description No agent with that ID, or it doesn't belong to you. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Agent not found or access denied"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
        };
    };
    createAgentVersion: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description Display name for the version.
                     * @example v2 pricing script
                     */
                    name: string;
                    /**
                     * @description Optional note describing the version.
                     * @example Shorter opener, new objection handling.
                     */
                    note?: string;
                };
            };
        };
        responses: {
            /** @description Version saved. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "version": {
                     *         "id": 4830,
                     *         "version_number": 6,
                     *         "name": "Working pricing script",
                     *         "note": "Before the new discount flow",
                     *         "kind": "manual",
                     *         "created_by": {
                     *           "id": 1234,
                     *           "name": "Demo User"
                     *         },
                     *         "create_date": "2026-07-28T11:40:00Z",
                     *         "summary": {
                     *           "llm_service": "gpt-4.1-mini",
                     *           "voice_name": "asteria",
                     *           "bot_type": "prompt",
                     *           "languages": [
                     *             "English"
                     *           ],
                     *           "context_sections": 7,
                     *           "transfer_options": 1,
                     *           "post_call_configs": 1,
                     *           "knowledge_files": 2,
                     *           "integrations": 0,
                     *           "flow_nodes": 0
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        version?: components["schemas"]["AgentVersion"];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            /** @description Version history is not enabled for this organization (`feature_disabled`), or the plan does not include it (`feature_not_entitled`). Also sent when `user_id` names a client this key may not act for. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "feature_disabled",
                     *       "error_description": "Version history is not enabled for this organization"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
            /** @description No agent with that ID, or it doesn't belong to you. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Agent not found or access denied"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
            /** @description The agent has reached the maximum number of versions that can be created through the API. Delete a version to make room. Versions saved from the dashboard are not limited. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "version_limit_reached",
                     *       "error_description": "This agent has reached the maximum of 50 versions that can be created through the API. Delete a version to make room."
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
        };
    };
    deleteAgentVersion: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
                /** @description The version number, as returned in `version_number` from the list or save endpoints. */
                version_number: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Version deleted. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "message": "Version deleted successfully"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        message?: string;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            /** @description Version history is not enabled for this organization (`feature_disabled`), or the plan does not include it (`feature_not_entitled`). Also sent when `user_id` names a client this key may not act for. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "feature_disabled",
                     *       "error_description": "Version history is not enabled for this organization"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
            /** @description No agent or version matching that ID. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Version not found for this agent"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
        };
    };
    renameAgentVersion: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
                /** @description The version number, as returned in `version_number` from the list or save endpoints. */
                version_number: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description New display name for the version.
                     * @example v2 pricing script
                     */
                    name?: string;
                    /**
                     * @description New note for the version.
                     * @example Shorter opener, new objection handling.
                     */
                    note?: string;
                };
            };
        };
        responses: {
            /** @description Version renamed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "version": {
                     *         "id": 4821,
                     *         "version_number": 5,
                     *         "name": "Pre-launch pricing",
                     *         "note": "Reviewed with the team",
                     *         "kind": "manual",
                     *         "created_by": {
                     *           "id": 1234,
                     *           "name": "Demo User"
                     *         },
                     *         "create_date": "2026-07-20T10:15:00Z",
                     *         "summary": {
                     *           "llm_service": "gpt-4.1-mini",
                     *           "voice_name": "asteria",
                     *           "bot_type": "prompt",
                     *           "languages": [
                     *             "English"
                     *           ],
                     *           "context_sections": 7,
                     *           "transfer_options": 1,
                     *           "post_call_configs": 1,
                     *           "knowledge_files": 2,
                     *           "integrations": 0,
                     *           "flow_nodes": 0
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        version?: components["schemas"]["AgentVersion"];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            /** @description Version history is not enabled for this organization (`feature_disabled`), or the plan does not include it (`feature_not_entitled`). Also sent when `user_id` names a client this key may not act for. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "feature_disabled",
                     *       "error_description": "Version history is not enabled for this organization"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
            /** @description No agent or version matching that ID. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Version not found for this agent"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
        };
    };
    diffAgentVersion: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
                /** @description What to compare against. Omit or `previous` for the version before this one (the default). `current` for the agent's live config. A version number to compare with that version. */
                against?: string;
            };
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
                /** @description The version number, as returned in `version_number` from the list or save endpoints. */
                version_number: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Diff between the two versions. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "changed": true,
                     *       "first": false,
                     *       "from": {
                     *         "version_number": 4,
                     *         "name": "Before pricing tweak"
                     *       },
                     *       "to": {
                     *         "version_number": 5,
                     *         "name": "Working pricing script"
                     *       },
                     *       "groups": [
                     *         {
                     *           "area": "Settings",
                     *           "changes": [
                     *             {
                     *               "field": "llm_service",
                     *               "label": "Model",
                     *               "old": "gpt-4.1-mini",
                     *               "new": "gpt-4o-mini"
                     *             }
                     *           ]
                     *         },
                     *         {
                     *           "area": "Knowledge",
                     *           "records": [
                     *             {
                     *               "op": "added",
                     *               "label": "pricing-sheet.pdf"
                     *             }
                     *           ]
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        /** @description Whether there is any difference between the two sides. */
                        changed?: boolean;
                        /** @description True when this is the earliest version and there is nothing before it to compare (only for the default previous-version comparison). */
                        first?: boolean;
                        /** @description The version being compared from, or null when `first` is true. */
                        from?: {
                            version_number?: number;
                            name?: string;
                        } | null;
                        /** @description The comparison target: an object with the version number and name for a version, or a text label such as `current setup`. */
                        to?: {
                            version_number?: number;
                            name?: string;
                        } | string;
                        groups?: {
                            /** @description Section of the agent this group of changes belongs to (e.g. Settings, Prompt, Transfer rules, Post-call actions, Knowledge, Integrations, Web widget, Conversation flow, Other settings). */
                            area?: string;
                            changes?: {
                                field?: string;
                                label?: string;
                                old?: string;
                                new?: string;
                            }[];
                            records?: {
                                /** @enum {string} */
                                op?: "added" | "removed" | "edited";
                                label?: string;
                            }[];
                        }[];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            /** @description Version history is not enabled for this organization (`feature_disabled`), or the plan does not include it (`feature_not_entitled`). Also sent when `user_id` names a client this key may not act for. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "feature_disabled",
                     *       "error_description": "Version history is not enabled for this organization"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
            /** @description No agent or version matching that ID. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Version not found for this agent"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
        };
    };
    publishAgent: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                };
            };
        };
        responses: {
            /** @description The agent's published state. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AgentPublishedState"];
                };
            };
            400: components["responses"]["ApiBadRequest"];
            /** @description The API key's user cannot change agents, or versioning is not on your plan. Also sent when `user_id` names a client this key may not act for. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Agent not found or not yours. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    unpublishAgent: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                };
            };
        };
        responses: {
            /** @description The agent's published state. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AgentPublishedState"];
                };
            };
            400: components["responses"]["ApiBadRequest"];
            /** @description The API key's user cannot change agents, or versioning is not on your plan. Also sent when `user_id` names a client this key may not act for. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Agent not found or not yours. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    publishAgentVersion: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
                /** @description The version number, as returned in `version_number` from the list or save endpoints. */
                version_number: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                };
            };
        };
        responses: {
            /** @description The agent's published state. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AgentPublishedState"];
                };
            };
            400: components["responses"]["ApiBadRequest"];
            /** @description The API key's user cannot change agents, or versioning is not on your plan. Also sent when `user_id` names a client this key may not act for. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Agent or version not found. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    createAgentDemoLink: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "Talk to our booking assistant"
                 *     }
                 */
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /** @description The page title visitors see. */
                    name: string;
                    /** @description A line under the title. */
                    description?: string;
                };
            };
        };
        responses: {
            /** @description The demo page. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        id?: number;
                        name?: string;
                        /** Format: uri */
                        page_url?: string;
                    };
                };
            };
            /** @description `name` is missing or not text. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The API key's user cannot change agents. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Agent not found or not yours. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    restoreAgentVersion: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The ID of the agent. */
                agent_id: number;
                /** @description The version number, as returned in `version_number` from the list or save endpoints. */
                version_number: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                };
            };
        };
        responses: {
            /** @description Version restored. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "restored_from": 5,
                     *       "safety_version": 7,
                     *       "skipped": [
                     *         {
                     *           "item": "knowledge_file",
                     *           "label": "old-pricing-sheet.pdf",
                     *           "reason": "deleted"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        /** @description The version number that was restored. */
                        restored_from?: number;
                        /** @description Version number of the backup taken of the agent's setup right before this restore, or null if no backup was needed. */
                        safety_version?: number | null;
                        /** @description References the restore could not bring back (e.g. a knowledge file or integration deleted since this version was saved). */
                        skipped?: {
                            item?: string;
                            label?: string;
                            reason?: string;
                        }[];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            /** @description Version history is not enabled for this organization (`feature_disabled`), or the plan does not include it (`feature_not_entitled`). Also sent when `user_id` names a client this key may not act for. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "feature_disabled",
                     *       "error_description": "Version history is not enabled for this organization"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
            /** @description No agent or version matching that ID. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Version not found for this agent"
                     *     }
                     */
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
        };
    };
    dispatchCall: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description The ID of the agent that will handle the call.
                     * @example 158910
                     */
                    agent_id: number;
                    /**
                     * @description The phone number to call. Must include country code (e.g., +15551234567).
                     * @example +15551234567
                     */
                    to_number: string;
                    /**
                     * @description Id of a phone number on your account to place the call from (see
                     *     the phone number list endpoint). Omit it and the call goes out
                     *     from a number you set to make this agent's calls (its outbound
                     *     agent), when both numbers have the same country code;
                     *     otherwise from the platform's default number.
                     * @example 23
                     */
                    from_number_id?: number;
                    /**
                     * @description Optional context information as key-value pairs to be passed to the agent during the call. Can contain any custom fields relevant to your use case.
                     * @example {
                     *       "user_name": "Jane Doe",
                     *       "account_id": "A-2031",
                     *       "last_order": "2026-04-15"
                     *     }
                     */
                    call_context?: {
                        [key: string]: unknown;
                    };
                    /**
                     * @description Key-value pairs stored on the call for your own tracking
                     *     (e.g. CRM or lead IDs). Not shared with the agent; echoed
                     *     back as `metadata` in the post-call webhook so you can
                     *     correlate results with your records.
                     * @example {
                     *       "crm_lead_id": "lead_9876",
                     *       "source": "website_form"
                     *     }
                     */
                    metadata?: {
                        [key: string]: unknown;
                    };
                    /**
                     * @description Languages this call runs in, replacing the agent's configured
                     *     list for this call only. The first entry is the language the
                     *     call opens in. Send an array, or a pipe-separated string such
                     *     as `Hindi|English`. Names the platform does not recognize are
                     *     skipped and listed in `languages_ignored`.
                     * @example [
                     *       "Tamil",
                     *       "English"
                     *     ]
                     */
                    __languages?: string[] | string;
                    /**
                     * @description Post-call actions for this call only, in the same shape as
                     *     `post_call_actions` on agent create. Email and webhook only.
                     *     They replace the agent's own post-call actions for this call;
                     *     the agent is not changed. Items that cannot be used are
                     *     skipped and listed in `post_call_actions_ignored`, and the
                     *     call still goes out. Can also be sent inside `call_context`.
                     */
                    __post_call_actions?: components["schemas"]["PostCallActions"];
                };
            };
        };
        responses: {
            /** @description Call dispatched. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "status": "dispatched",
                     *       "requestId": 3166940,
                     *       "custom_variables_count": 1
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        /**
                         * @description Dispatch state on the platform side. `dispatched` means the call has been queued for the dialer.
                         * @example dispatched
                         */
                        status?: string;
                        /**
                         * @description Internal call request id. Use it to correlate with `call_request_id` on `/calls/logs`.
                         * @example 3166940
                         */
                        requestId?: number;
                        /** @description Number of keys the platform extracted from `call_context`. */
                        custom_variables_count?: number;
                        /**
                         * @description Languages this call runs in. Empty when no `__languages` was sent or none were recognized, in which case the agent's own languages are used.
                         * @example [
                         *       "Tamil",
                         *       "English"
                         *     ]
                         */
                        languages_applied?: string[];
                        /**
                         * @description Names from `__languages` that were not recognized and were skipped.
                         * @example []
                         */
                        languages_ignored?: string[];
                        /**
                         * @description Channels from `__post_call_actions` that will run for this call. Present only when `__post_call_actions` was sent.
                         * @example [
                         *       "email",
                         *       "webhook"
                         *     ]
                         */
                        post_call_actions_applied?: ("email" | "webhook")[];
                        /** @description Items from `__post_call_actions` that were skipped. Present only when `__post_call_actions` was sent. When nothing was applied, the agent's own post-call actions run. */
                        post_call_actions_ignored?: components["schemas"]["PostCallActionIgnored"][];
                    };
                };
            };
            /**
             * @description The call was not placed. `error` says why:
             *
             *     - `invalid_request`: `agent_id` or `to_number` is missing, or `from_number_id` is not a phone number id.
             *     - `invalid_phone_number`: `to_number` is not a full number with its country code.
             *     - `call_not_allowed`: the call is not allowed for this agent, account or
             *       number; `error_description` says why.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "from_number_id must be the id of one of your phone numbers (from the phone numbers list), not the phone number itself. Got: +15551234567"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            401: components["responses"]["ApiUnauthorized"];
            /** @description `not_found`: no such agent, or it is not yours. `number_not_found`: `from_number_id` is not one of your numbers. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "number_not_found",
                     *       "error_description": "From Number With id 2041 not found or access denied"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    listCallLogs: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
                /** @description Page number for pagination. */
                pageno?: number;
                /** @description Number of items per page. */
                pagesize?: number;
                /** @description Filter by agent ID. */
                agentid?: number;
                /** @description Filter by call outcome. */
                call_status?: "completed" | "busy" | "failed" | "no-answer";
                /** @description Filter by bulk-call campaign ID. Takes one ID. */
                bulk_call_id?: number;
                /** @description Only calls on or after this day (`YYYY-MM-DD`), in your account's time zone. */
                date_from?: string;
                /** @description Only calls on or before this day (`YYYY-MM-DD`), in your account's time zone. Can't be before `date_from`. */
                date_to?: string;
                /** @description Only calls to this phone number. Digits with an optional leading `+`; part of a number matches too, so `5551234567` also finds `+15551234567`. */
                to_number?: string;
                /** @description Only calls from this phone number. Same format as `to_number`. */
                from_number?: string;
                /** @description Only inbound or only outbound calls. */
                call_direction?: "inbound" | "outbound";
                /** @description One channel only. */
                channel_type?: "Call" | "Chat" | "Web Call" | "Simulation Call" | "Widget-Chat" | "Widget-Call" | "WhatsApp" | "SMS" | "Email" | "MCP-Test" | "API-Chat";
                /** @description At least this many seconds long. */
                min_duration?: number;
                /** @description At most this many seconds long. */
                max_duration?: number;
                /** @description Transferred calls only, or untransferred only. */
                transferred?: boolean;
                /** @description Set to `day` for per-day counts for one agent instead of call rows. Needs `agentid`, `date_from` and `date_to` (at most 31 days and 20,000 calls). Other filters and pagination don't apply. */
                summary?: "day";
                /**
                 * @description Set to `false` for a lighter list. Each row then leaves out
                 *     `call_conversation`, `sentiment_analysis_details`, `llm_prompt`,
                 *     `voice_insides`, `custom_variables` and `metadata`. Fetch those for
                 *     one call with Get call log.
                 */
                include_details?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Paginated list of call logs. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "call_log_data": [
                     *         {
                     *           "id": 50958,
                     *           "organization_branch_name": "",
                     *           "bot_name": "Customer Support Agent",
                     *           "is_bot_response": true,
                     *           "time_of_call": "05/04/2026 14:46:15",
                     *           "from_number": "Chat",
                     *           "to_number": "Assistant",
                     *           "call_direction": "outbound",
                     *           "call_duration": "0:0",
                     *           "recording_url": false,
                     *           "internal_recording_url": false,
                     *           "recording_available_at": "",
                     *           "call_conversation": " <br/> user:  <br/> LLM: Hello, I am Alok from OmniDimension support. How may I help you? <br/> <br/> user: i awnt ti book a meetig <br/> LLM: Sure, I can help with that. Could you please provide me with your name and email address? <br/> <br/> user: aok demo@example.com <br/> LLM: Let's confirm your email address: demo@example.com Is that correct? <br/> <br/> user: y <br/> LLM: Great, you can book a meeting using the link below. <br/>",
                     *           "call_status": "completed",
                     *           "channel_type": "Widget-Chat",
                     *           "sentiment_score": "Positive",
                     *           "sentiment_analysis_details": "The user requested to book a meeting, providing their email address. The agent confirmed the email and provided a link for booking the meeting successfully.",
                     *           "call_type": false,
                     *           "is_call_transfer": false,
                     *           "status": "",
                     *           "cqs_score": 0,
                     *           "cqs_score_message": false,
                     *           "metric_score_intent": 0,
                     *           "metric_score_relevance": 0,
                     *           "metric_score_latency": 0,
                     *           "metric_score_coherence": 0,
                     *           "p50_latency": 2.53,
                     *           "p99_latency": 2.79,
                     *           "prompt_tokens": 31727,
                     *           "completion_tokens": 95,
                     *           "total_tokens": 31822,
                     *           "total_tts_speaking_minutes": 0,
                     *           "total_tts_speaking_seconds": 0,
                     *           "llm_prompt": false,
                     *           "model_name": "gpt-4o",
                     *           "asr_service": "deepgram_stream",
                     *           "tts_service": "cartesia",
                     *           "has_issue": false,
                     *           "is_simulation": false,
                     *           "json_evolution_matrix_score": {},
                     *           "issues": [],
                     *           "call_duration_in_seconds": 0,
                     *           "call_duration_in_minutes": 0,
                     *           "total_call_duration_seconds": 0,
                     *           "extracted_variables": {
                     *             "industry": "Not provided",
                     *             "use_case": "Not provided",
                     *             "user_name": "Demo User",
                     *             "main_purpose": "Booking a meeting",
                     *             "phone_number": "Not provided",
                     *             "preferred_language": "Not provided",
                     *             "monthly_call_volume": "Not provided",
                     *             "interaction_count_total": 4
                     *           },
                     *           "voice_insides": false,
                     *           "amd_detected": false,
                     *           "amd_answered_by": false,
                     *           "amd_duration": 0,
                     *           "is_voicemail": false,
                     *           "is_fax": false,
                     *           "voicemail_type": false,
                     *           "hangup_source": null,
                     *           "hangup_reason": null,
                     *           "failure_code": null,
                     *           "started_by": "chat",
                     *           "user_name": "Demo User",
                     *           "call_cost": 0,
                     *           "call_request_id": {
                     *             "id": false,
                     *             "type_of_request": ""
                     *           },
                     *           "interactions": [
                     *             {
                     *               "id": 88247,
                     *               "interaction_sequence": 1,
                     *               "user_query": "",
                     *               "bot_response": "Hello, I am Alok from OmniDimension support. How may I help you?",
                     *               "customer_phone_number": false,
                     *               "time_of_call": "05/04/2026 14:43:00",
                     *               "llm2_time": 2.349710792,
                     *               "asr_time": 0,
                     *               "tts_time": 0,
                     *               "metric_score_intent": 0,
                     *               "metric_score_relevance": 0,
                     *               "metric_score_latency": 0,
                     *               "metric_score_coherence": 0,
                     *               "latency_llm": 2.349710792,
                     *               "latency_tts": 0,
                     *               "total_response_time": 2.349710792,
                     *               "evaluation_remarks": false,
                     *               "total_tokens": 6314,
                     *               "has_issue": false,
                     *               "total_cost": 0,
                     *               "issues": [],
                     *               "json_evolution_matrix_score": {},
                     *               "function_call_data": false,
                     *               "tts_speaking_duration": 0
                     *             },
                     *             {
                     *               "id": 88248,
                     *               "interaction_sequence": 2,
                     *               "user_query": "i awnt ti book a meetig",
                     *               "bot_response": "Sure, I can help with that. Could you please provide me with your name and email address?",
                     *               "customer_phone_number": false,
                     *               "time_of_call": "05/04/2026 14:43:08",
                     *               "llm2_time": 2.534026668,
                     *               "asr_time": 0,
                     *               "tts_time": 0,
                     *               "metric_score_intent": 0,
                     *               "metric_score_relevance": 0,
                     *               "metric_score_latency": 0,
                     *               "metric_score_coherence": 0,
                     *               "latency_llm": 2.534026668,
                     *               "latency_tts": 0,
                     *               "total_response_time": 2.534026668,
                     *               "evaluation_remarks": false,
                     *               "total_tokens": 6318,
                     *               "has_issue": false,
                     *               "total_cost": 0,
                     *               "issues": [],
                     *               "json_evolution_matrix_score": {},
                     *               "function_call_data": false,
                     *               "tts_speaking_duration": 0
                     *             },
                     *             {
                     *               "id": 88249,
                     *               "interaction_sequence": 3,
                     *               "user_query": "aok demo@example.com",
                     *               "bot_response": "Let's confirm your email address: demo@example.com Is that correct?",
                     *               "customer_phone_number": false,
                     *               "time_of_call": "05/04/2026 14:43:13",
                     *               "llm2_time": 1.136648417,
                     *               "asr_time": 0,
                     *               "tts_time": 0,
                     *               "metric_score_intent": 0,
                     *               "metric_score_relevance": 0,
                     *               "metric_score_latency": 0,
                     *               "metric_score_coherence": 0,
                     *               "latency_llm": 1.136648417,
                     *               "latency_tts": 0,
                     *               "total_response_time": 1.136648417,
                     *               "evaluation_remarks": false,
                     *               "total_tokens": 6351,
                     *               "has_issue": false,
                     *               "total_cost": 0,
                     *               "issues": [],
                     *               "json_evolution_matrix_score": {},
                     *               "function_call_data": false,
                     *               "tts_speaking_duration": 0
                     *             },
                     *             {
                     *               "id": 88250,
                     *               "interaction_sequence": 4,
                     *               "user_query": "y",
                     *               "bot_response": "Great, you can book a meeting using the link below.",
                     *               "customer_phone_number": false,
                     *               "time_of_call": "05/04/2026 14:43:18",
                     *               "llm2_time": 2.787461793,
                     *               "asr_time": 0,
                     *               "tts_time": 0,
                     *               "metric_score_intent": 0,
                     *               "metric_score_relevance": 0,
                     *               "metric_score_latency": 0,
                     *               "metric_score_coherence": 0,
                     *               "latency_llm": 2.787461793,
                     *               "latency_tts": 0,
                     *               "total_response_time": 2.787461793,
                     *               "evaluation_remarks": false,
                     *               "total_tokens": 12839,
                     *               "has_issue": false,
                     *               "total_cost": 0,
                     *               "issues": [],
                     *               "json_evolution_matrix_score": {},
                     *               "function_call_data": [
                     *                 {
                     *                   "args": {},
                     *                   "result": "Calendly card is now visible to the visitor below your reply. Stop and wait for them to tap. Do not ask any follow-up question this turn.",
                     *                   "success": true,
                     *                   "time_taken": 0.002235458,
                     *                   "function_name": "offer_calendly_meeting"
                     *                 }
                     *               ],
                     *               "tts_speaking_duration": 0
                     *             }
                     *           ],
                     *           "post_call_actions": {
                     *             "call_recording_webhook_ids": [
                     *               {
                     *                 "id": 1870,
                     *                 "name": "Webhook to https://webhook.site/94b3db04-2a3f-480f-86f5-6bcc84b4cc5b on 2026-05-04 14:46:15",
                     *                 "webhook_url": "https://webhook.site/94b3db04-2a3f-480f-86f5-6bcc84b4cc5b",
                     *                 "webhook_method": "POST",
                     *                 "payload": "{\"call_id\": 50958, \"call_sid\": \"secret_key_fb6cac5ad0ba353d30768b2f6d92dab3_74f67317-cdd6-4b56-9954-440933284998\", \"bot_id\": 6340, \"bot_name\": \"Demo User\", \"phone_number\": \"Chat\", \"call_direction\": \"outbound\", \"to_number\": \"Assistant\", \"call_request_id\": false, \"from_number\": \"Chat\", \"call_date\": \"2026-05-04 14:46:15\", \"start_time\": \"2026-05-04 14:46:15\", \"end_time\": \"2026-05-04 14:46:15\", \"call_duration\": 0, \"user_email\": \"demo@example.com\", \"call_status\": \"completed\", \"hangup_source\": false, \"recording_url\": false, \"recording_available_at\": null, \"low_interaction\": true, \"call_report\": {\"summary\": \"The user requested to book a meeting, providing their email address. The agent confirmed the email and provided a link for booking the meeting successfully.\", \"sentiment\": \"Positive\", \"extracted_variables\": {\"user_name\": \"Not provided\", \"phone_number\": \"Not provided\", \"main_purpose\": \"Booking a meeting\", \"use_case\": \"Not provided\", \"monthly_call_volume\": \"Not provided\", \"industry\": \"Not provided\", \"preferred_language\": \"Not provided\"}, \"full_conversation\": \" \\n user:  \\n LLM: Hello, I am Alok from OmniDimension support. How may I help you? \\n \\n user: i awnt ti book a meetig \\n LLM: Sure, I can help with that. Could you please provide me with your name and email address? \\n \\n user: aok demo@example.com \\n LLM: Let's confirm your email address: demo@example.com Is that correct? \\n \\n user: y \\n LLM: Great, you can book a meeting using the link below. \\n\", \"interactions\": [{\"sequence\": 1, \"user_query\": \"\", \"bot_response\": \"Hello, I am Alok from OmniDimension support. How may I help you?\", \"time\": \"2026-05-04 14:43:00\"}, {\"sequence\": 2, \"user_query\": \"i awnt ti book a meetig\", \"bot_response\": \"Sure, I can help with that. Could you please provide me with your name and email address?\", \"time\": \"2026-05-04 14:43:08\"}, {\"sequence\": 3, \"user_query\": \"aok demo@example.com\", \"bot_response\": \"Let's confirm your email address: demo@example.com Is that correct?\", \"time\": \"2026-05-04 14:43:13\"}, {\"sequence\": 4, \"user_query\": \"y\", \"bot_response\": \"Great, you can book a meeting using the link below.\", \"time\": \"2026-05-04 14:43:18\"}]}}",
                     *                 "status": "sent",
                     *                 "response_code": 200,
                     *                 "response_body": "This URL has no default content configured. <a href=\"https://webhook.site/#!/edit/94b3db04-2a3f-480f-86f5-6bcc84b4cc5b\">Change response in Webhook.site</a>.",
                     *                 "error_message": false,
                     *                 "call_recording_id": 50958,
                     *                 "user_id": 1234,
                     *                 "create_date": "2026-05-04 14:46:15",
                     *                 "create_by": "Demo User"
                     *               }
                     *             ],
                     *             "email_service_ids": [],
                     *             "hubspot_service_ids": [],
                     *             "slack_service_ids": [],
                     *             "salesforce_service_ids": [],
                     *             "google_sheets_service_ids": []
                     *           }
                     *         }
                     *       ],
                     *       "total_records": 1672
                     *     }
                     */
                    "application/json": {
                        call_log_data?: components["schemas"]["Call"][];
                        total_records?: number;
                        summary?: components["schemas"]["CallLogDaySummary"];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["ClientForbidden"];
            /** @description With `summary=day` only: a summary for this account is already running, or too many are running across the platform. Wait for the seconds in `Retry-After` (5), then ask again. */
            429: {
                headers: {
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getCallEvents: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description Id of the call log, as returned by the call log list. */
                call_log_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The call's steps and how it ended. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CallEvents"];
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["ClientForbidden"];
            404: components["responses"]["ApiNotFound"];
        };
    };
    getCallLog: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description Id of the call log, as returned by the call log list. */
                call_log_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Call log details (singleton in the `call_log_data` array). */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "call_log_data": [
                     *         {
                     *           "id": 50958,
                     *           "organization_branch_name": "",
                     *           "bot_name": "Customer Support Agent",
                     *           "is_bot_response": true,
                     *           "time_of_call": "05/04/2026 14:46:15",
                     *           "from_number": "Chat",
                     *           "to_number": "Assistant",
                     *           "call_direction": "outbound",
                     *           "call_duration": "0:0",
                     *           "recording_url": false,
                     *           "internal_recording_url": false,
                     *           "recording_available_at": "",
                     *           "call_conversation": " <br/> user:  <br/> LLM: Hello, I am Alok from OmniDimension support. How may I help you? <br/> <br/> user: i awnt ti book a meetig <br/> LLM: Sure, I can help with that. Could you please provide me with your name and email address? <br/> <br/> user: aok demo@example.com <br/> LLM: Let's confirm your email address: demo@example.com Is that correct? <br/> <br/> user: y <br/> LLM: Great, you can book a meeting using the link below. <br/>",
                     *           "call_status": "completed",
                     *           "channel_type": "Widget-Chat",
                     *           "sentiment_score": "Positive",
                     *           "sentiment_analysis_details": "The user requested to book a meeting, providing their email address. The agent confirmed the email and provided a link for booking the meeting successfully.",
                     *           "call_type": false,
                     *           "is_call_transfer": false,
                     *           "status": "",
                     *           "cqs_score": 0,
                     *           "cqs_score_message": false,
                     *           "metric_score_intent": 0,
                     *           "metric_score_relevance": 0,
                     *           "metric_score_latency": 0,
                     *           "metric_score_coherence": 0,
                     *           "p50_latency": 2.53,
                     *           "p99_latency": 2.79,
                     *           "prompt_tokens": 31727,
                     *           "completion_tokens": 95,
                     *           "total_tokens": 31822,
                     *           "total_tts_speaking_minutes": 0,
                     *           "total_tts_speaking_seconds": 0,
                     *           "llm_prompt": false,
                     *           "model_name": "gpt-4o",
                     *           "asr_service": "deepgram_stream",
                     *           "tts_service": "cartesia",
                     *           "has_issue": false,
                     *           "is_simulation": false,
                     *           "json_evolution_matrix_score": {},
                     *           "issues": [],
                     *           "call_duration_in_seconds": 0,
                     *           "call_duration_in_minutes": 0,
                     *           "total_call_duration_seconds": 0,
                     *           "extracted_variables": {
                     *             "industry": "Not provided",
                     *             "use_case": "Not provided",
                     *             "user_name": "Demo User",
                     *             "main_purpose": "Booking a meeting",
                     *             "phone_number": "Not provided",
                     *             "preferred_language": "Not provided",
                     *             "monthly_call_volume": "Not provided",
                     *             "interaction_count_total": 4
                     *           },
                     *           "voice_insides": false,
                     *           "amd_detected": false,
                     *           "amd_answered_by": false,
                     *           "amd_duration": 0,
                     *           "is_voicemail": false,
                     *           "is_fax": false,
                     *           "voicemail_type": false,
                     *           "hangup_source": null,
                     *           "hangup_reason": null,
                     *           "failure_code": null,
                     *           "started_by": "chat",
                     *           "user_name": "Demo User",
                     *           "call_cost": 0,
                     *           "call_request_id": {
                     *             "id": false,
                     *             "type_of_request": ""
                     *           },
                     *           "interactions": [
                     *             {
                     *               "id": 88247,
                     *               "interaction_sequence": 1,
                     *               "user_query": "",
                     *               "bot_response": "Hello, I am Alok from OmniDimension support. How may I help you?",
                     *               "customer_phone_number": false,
                     *               "time_of_call": "05/04/2026 14:43:00",
                     *               "llm2_time": 2.349710792,
                     *               "asr_time": 0,
                     *               "tts_time": 0,
                     *               "metric_score_intent": 0,
                     *               "metric_score_relevance": 0,
                     *               "metric_score_latency": 0,
                     *               "metric_score_coherence": 0,
                     *               "latency_llm": 2.349710792,
                     *               "latency_tts": 0,
                     *               "total_response_time": 2.349710792,
                     *               "evaluation_remarks": false,
                     *               "total_tokens": 6314,
                     *               "has_issue": false,
                     *               "total_cost": 0,
                     *               "issues": [],
                     *               "json_evolution_matrix_score": {},
                     *               "function_call_data": false,
                     *               "tts_speaking_duration": 0
                     *             },
                     *             {
                     *               "id": 88248,
                     *               "interaction_sequence": 2,
                     *               "user_query": "i awnt ti book a meetig",
                     *               "bot_response": "Sure, I can help with that. Could you please provide me with your name and email address?",
                     *               "customer_phone_number": false,
                     *               "time_of_call": "05/04/2026 14:43:08",
                     *               "llm2_time": 2.534026668,
                     *               "asr_time": 0,
                     *               "tts_time": 0,
                     *               "metric_score_intent": 0,
                     *               "metric_score_relevance": 0,
                     *               "metric_score_latency": 0,
                     *               "metric_score_coherence": 0,
                     *               "latency_llm": 2.534026668,
                     *               "latency_tts": 0,
                     *               "total_response_time": 2.534026668,
                     *               "evaluation_remarks": false,
                     *               "total_tokens": 6318,
                     *               "has_issue": false,
                     *               "total_cost": 0,
                     *               "issues": [],
                     *               "json_evolution_matrix_score": {},
                     *               "function_call_data": false,
                     *               "tts_speaking_duration": 0
                     *             },
                     *             {
                     *               "id": 88249,
                     *               "interaction_sequence": 3,
                     *               "user_query": "aok demo@example.com",
                     *               "bot_response": "Let's confirm your email address: demo@example.com Is that correct?",
                     *               "customer_phone_number": false,
                     *               "time_of_call": "05/04/2026 14:43:13",
                     *               "llm2_time": 1.136648417,
                     *               "asr_time": 0,
                     *               "tts_time": 0,
                     *               "metric_score_intent": 0,
                     *               "metric_score_relevance": 0,
                     *               "metric_score_latency": 0,
                     *               "metric_score_coherence": 0,
                     *               "latency_llm": 1.136648417,
                     *               "latency_tts": 0,
                     *               "total_response_time": 1.136648417,
                     *               "evaluation_remarks": false,
                     *               "total_tokens": 6351,
                     *               "has_issue": false,
                     *               "total_cost": 0,
                     *               "issues": [],
                     *               "json_evolution_matrix_score": {},
                     *               "function_call_data": false,
                     *               "tts_speaking_duration": 0
                     *             },
                     *             {
                     *               "id": 88250,
                     *               "interaction_sequence": 4,
                     *               "user_query": "y",
                     *               "bot_response": "Great, you can book a meeting using the link below.",
                     *               "customer_phone_number": false,
                     *               "time_of_call": "05/04/2026 14:43:18",
                     *               "llm2_time": 2.787461793,
                     *               "asr_time": 0,
                     *               "tts_time": 0,
                     *               "metric_score_intent": 0,
                     *               "metric_score_relevance": 0,
                     *               "metric_score_latency": 0,
                     *               "metric_score_coherence": 0,
                     *               "latency_llm": 2.787461793,
                     *               "latency_tts": 0,
                     *               "total_response_time": 2.787461793,
                     *               "evaluation_remarks": false,
                     *               "total_tokens": 12839,
                     *               "has_issue": false,
                     *               "total_cost": 0,
                     *               "issues": [],
                     *               "json_evolution_matrix_score": {},
                     *               "function_call_data": [
                     *                 {
                     *                   "args": {},
                     *                   "result": "Calendly card is now visible to the visitor below your reply. Stop and wait for them to tap. Do not ask any follow-up question this turn.",
                     *                   "success": true,
                     *                   "time_taken": 0.002235458,
                     *                   "function_name": "offer_calendly_meeting"
                     *                 }
                     *               ],
                     *               "tts_speaking_duration": 0
                     *             }
                     *           ],
                     *           "post_call_actions": {
                     *             "call_recording_webhook_ids": [
                     *               {
                     *                 "id": 1870,
                     *                 "name": "Webhook to https://webhook.site/94b3db04-2a3f-480f-86f5-6bcc84b4cc5b on 2026-05-04 14:46:15",
                     *                 "webhook_url": "https://webhook.site/94b3db04-2a3f-480f-86f5-6bcc84b4cc5b",
                     *                 "webhook_method": "POST",
                     *                 "payload": "{\"call_id\": 50958, \"call_sid\": \"secret_key_fb6cac5ad0ba353d30768b2f6d92dab3_74f67317-cdd6-4b56-9954-440933284998\", \"bot_id\": 6340, \"bot_name\": \"Demo User\", \"phone_number\": \"Chat\", \"call_direction\": \"outbound\", \"to_number\": \"Assistant\", \"call_request_id\": false, \"from_number\": \"Chat\", \"call_date\": \"2026-05-04 14:46:15\", \"start_time\": \"2026-05-04 14:46:15\", \"end_time\": \"2026-05-04 14:46:15\", \"call_duration\": 0, \"user_email\": \"demo@example.com\", \"call_status\": \"completed\", \"hangup_source\": false, \"recording_url\": false, \"recording_available_at\": null, \"low_interaction\": true, \"call_report\": {\"summary\": \"The user requested to book a meeting, providing their email address. The agent confirmed the email and provided a link for booking the meeting successfully.\", \"sentiment\": \"Positive\", \"extracted_variables\": {\"user_name\": \"Not provided\", \"phone_number\": \"Not provided\", \"main_purpose\": \"Booking a meeting\", \"use_case\": \"Not provided\", \"monthly_call_volume\": \"Not provided\", \"industry\": \"Not provided\", \"preferred_language\": \"Not provided\"}, \"full_conversation\": \" \\n user:  \\n LLM: Hello, I am Alok from OmniDimension support. How may I help you? \\n \\n user: i awnt ti book a meetig \\n LLM: Sure, I can help with that. Could you please provide me with your name and email address? \\n \\n user: aok demo@example.com \\n LLM: Let's confirm your email address: demo@example.com Is that correct? \\n \\n user: y \\n LLM: Great, you can book a meeting using the link below. \\n\", \"interactions\": [{\"sequence\": 1, \"user_query\": \"\", \"bot_response\": \"Hello, I am Alok from OmniDimension support. How may I help you?\", \"time\": \"2026-05-04 14:43:00\"}, {\"sequence\": 2, \"user_query\": \"i awnt ti book a meetig\", \"bot_response\": \"Sure, I can help with that. Could you please provide me with your name and email address?\", \"time\": \"2026-05-04 14:43:08\"}, {\"sequence\": 3, \"user_query\": \"aok demo@example.com\", \"bot_response\": \"Let's confirm your email address: demo@example.com Is that correct?\", \"time\": \"2026-05-04 14:43:13\"}, {\"sequence\": 4, \"user_query\": \"y\", \"bot_response\": \"Great, you can book a meeting using the link below.\", \"time\": \"2026-05-04 14:43:18\"}]}}",
                     *                 "status": "sent",
                     *                 "response_code": 200,
                     *                 "response_body": "This URL has no default content configured. <a href=\"https://webhook.site/#!/edit/94b3db04-2a3f-480f-86f5-6bcc84b4cc5b\">Change response in Webhook.site</a>.",
                     *                 "error_message": false,
                     *                 "call_recording_id": 50958,
                     *                 "user_id": 1234,
                     *                 "create_date": "2026-05-04 14:46:15",
                     *                 "create_by": "Demo User"
                     *               }
                     *             ],
                     *             "email_service_ids": [],
                     *             "hubspot_service_ids": [],
                     *             "slack_service_ids": [],
                     *             "salesforce_service_ids": [],
                     *             "google_sheets_service_ids": []
                     *           }
                     *         }
                     *       ],
                     *       "total_records": 1
                     *     }
                     */
                    "application/json": {
                        call_log_data?: components["schemas"]["Call"][];
                        total_records?: number;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["ClientForbidden"];
        };
    };
    fetchBulkCalls: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
                /** @description Page number for pagination. */
                pageno?: number;
                /** @description Items per page (max 150). */
                pagesize?: number;
                /** @description Filter by status (e.g. completed). */
                status?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Paginated list of bulk calls. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "records": [
                     *         {
                     *           "id": 314,
                     *           "name": "test",
                     *           "campaign_type": "ai_agent",
                     *           "user_id": 1234,
                     *           "user_name": "Demo User",
                     *           "twilio_number": "+15551234567",
                     *           "attached_phone_number": "+15551234567",
                     *           "attached_phone_number_id": 2041,
                     *           "attached_bot_id": 6337,
                     *           "bot_id": 6337,
                     *           "bot_name": "Customer Support Agent",
                     *           "recording_file_name": null,
                     *           "status": "completed",
                     *           "failed_reason": false,
                     *           "is_scheduled": false,
                     *           "scheduled_datetime": null,
                     *           "create_date": "04/22/2026 22:10:22",
                     *           "concurrent_call_limit": 1,
                     *           "total_calls": 1,
                     *           "completed_calls": 1,
                     *           "total_calls_made": 1,
                     *           "total_calls_to_dispatch": 1,
                     *           "total_pending_calls": 0,
                     *           "total_not_reachable_calls": 1,
                     *           "total_call_transfer_count": 0
                     *         }
                     *       ],
                     *       "total_records": 31
                     *     }
                     */
                    "application/json": {
                        /** @enum {string} */
                        status?: "success" | "error";
                        records?: components["schemas"]["BulkCallSummary"][];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    createBulkCall: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "Customer follow-ups",
                 *       "phone_number_id": "177",
                 *       "bot_id": 512,
                 *       "contact_list": [
                 *         {
                 *           "phone_number": "+15551234567",
                 *           "customer_name": "John Doe",
                 *           "plan": "pro"
                 *         },
                 *         {
                 *           "phone_number": "+15559876543",
                 *           "customer_name": "Jane Smith",
                 *           "plan": "trial"
                 *         }
                 *       ],
                 *       "call_conditions": [
                 *         {
                 *           "column": "plan",
                 *           "operator": "equals",
                 *           "value": "pro"
                 *         }
                 *       ],
                 *       "rotation": {
                 *         "numbers": [
                 *           {
                 *             "phone_number_id": 177,
                 *             "sequence": 10
                 *           },
                 *           {
                 *             "phone_number_id": 178,
                 *             "sequence": 20
                 *           }
                 *         ],
                 *         "strategy": "fixed_count",
                 *         "calls_per_number": 50
                 *       },
                 *       "is_scheduled": true,
                 *       "scheduled_datetime": "2026-12-25 10:00:00",
                 *       "timezone": "America/New_York",
                 *       "concurrent_call_limit": 3,
                 *       "retry_config": {
                 *         "auto_retry": true,
                 *         "retry_steps": [
                 *           {
                 *             "delay": 1,
                 *             "unit": "hours"
                 *           },
                 *           {
                 *             "delay": 1,
                 *             "unit": "days"
                 *           }
                 *         ]
                 *       },
                 *       "enabled_reschedule_call": true
                 *     }
                 */
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description Name of the bulk call campaign.
                     * @example Customer Follow-up Campaign
                     */
                    name: string;
                    /**
                     * @description The number this campaign calls from. With a `rotation`, the
                     *     rotation numbers dial instead and this one is the standby.
                     * @example 177
                     */
                    phone_number_id: string;
                    /**
                     * @description Agent that makes the campaign's calls. Any of your numbers can
                     *     call for it, whatever agent the number has. Leave it out to use
                     *     the number's outbound agent, else its inbound agent. Required
                     *     when the number has no agent.
                     */
                    bot_id?: number;
                    /**
                     * @description Store the campaign without dialing; start it later with the
                     *     start endpoint. See Drafts in the guide below.
                     * @default false
                     */
                    save_as_draft?: boolean;
                    /**
                     * @description Dial only the contacts that match every condition; the rest
                     *     are kept as `Skipped`. See Filtering in the guide below.
                     */
                    call_conditions?: {
                        /**
                         * @description Key on the contact row to test.
                         * @example plan
                         */
                        column: string;
                        /**
                         * @description `contains` is case-insensitive. `greater_than` and
                         *     `less_than` compare numerically, and a row whose value
                         *     is not a number fails the condition rather than
                         *     erroring.
                         * @default equals
                         * @example equals
                         * @enum {string}
                         */
                        operator: "equals" | "not_equals" | "contains" | "greater_than" | "less_than";
                        /** @example pro */
                        value: string;
                    }[];
                    /**
                     * @description Rotate the campaign across several of your numbers, so no
                     *     single number burns out. See Rotation in the guide below.
                     */
                    rotation?: {
                        /**
                         * @description The numbers to rotate across; each must be yours and
                         *     listed once.
                         */
                        numbers: {
                            /**
                             * @description One of your numbers, from List phone numbers.
                             * @example 177
                             */
                            phone_number_id: number;
                            /**
                             * @description Rotation order. Lowest dials first.
                             * @default 10
                             */
                            sequence?: number;
                        }[];
                        /**
                         * @description When to move to the next number: every
                         *     `calls_per_number` calls, on low health score, both, or
                         *     never.
                         * @default fixed_count
                         * @example fixed_count
                         * @enum {string}
                         */
                        strategy?: "fixed_count" | "cpr_threshold" | "both" | "none";
                        /**
                         * @description Calls before moving on. Used by `fixed_count` and `both`.
                         * @default 50
                         * @example 50
                         */
                        calls_per_number?: number;
                        /**
                         * @description Health score below which a number is rotated away from.
                         *     Used by `cpr_threshold` and `both`.
                         * @default 30
                         */
                        health_threshold?: number;
                        /**
                         * @description When every number is unhealthy: `pause` the campaign,
                         *     or `continue_best` with the healthiest one.
                         * @default pause
                         * @enum {string}
                         */
                        fallback?: "pause" | "continue_best";
                        /**
                         * @description When on, a repeat call to the same person goes out from
                         *     a different number than the one that called them last.
                         *     Needs two or more numbers in the pool.
                         * @default false
                         */
                        call_back_from_different_number?: boolean;
                    };
                    /**
                     * @description When on, a contact is not dialed if the carrier said its
                     *     number does not exist, in any campaign of your organization
                     *     in the last 14 days. That contact shows as a failed call
                     *     with the reason `Invalid number` and is never retried.
                     * @default false
                     */
                    skip_known_invalid_numbers?: boolean;
                    /**
                     * @description A dynamic campaign stays alive accepting contacts via the
                     *     add-contact webhooks, and `contact_list` becomes optional.
                     * @default false
                     */
                    is_dynamic?: boolean;
                    /**
                     * @description Who to call. Each row needs `phone_number`; any other key
                     *     reaches the agent as context for that one call.
                     * @example [
                     *       {
                     *         "phone_number": "+15551234567",
                     *         "customer_name": "John Doe",
                     *         "account_id": "ACC-12345"
                     *       },
                     *       {
                     *         "phone_number": "+15559876543",
                     *         "customer_name": "Jane Smith",
                     *         "account_id": "ACC-67890",
                     *         "priority": "high"
                     *       }
                     *     ]
                     */
                    contact_list?: ({
                        /**
                         * @description Phone number in international format (e.g., +15551234567).
                         * @example +15551234567
                         */
                        phone_number: string;
                    } & {
                        [key: string]: unknown;
                    })[];
                    /**
                     * @description Whether the campaign should be scheduled for future execution.
                     * @default false
                     */
                    is_scheduled?: boolean;
                    /**
                     * @description Scheduled execution time in format `YYYY-MM-DD HH:MM:SS` (required if `is_scheduled` is true).
                     * @example 2026-12-25 10:00:00
                     */
                    scheduled_datetime?: string;
                    /**
                     * @description Timezone for scheduled execution.
                     * @default UTC
                     * @example America/New_York
                     */
                    timezone?: string;
                    /**
                     * @description Maximum number of concurrent calls allowed.
                     * @default 1
                     */
                    concurrent_call_limit?: number;
                    /**
                     * @description Enable automatic call rescheduling. When enabled the system can reschedule unreachable calls.
                     * @default false
                     */
                    enabled_reschedule_call?: boolean;
                    /** @description Auto-retry configuration object containing retry settings. */
                    retry_config?: {
                        /** @default false */
                        auto_retry?: boolean;
                        /**
                         * @deprecated
                         * @description Deprecated: send `retry_steps`. Still accepted: without
                         *     `retry_steps`, `immediately` becomes a 0-minute step per
                         *     retry, `next_day` a 1-day step per retry, and
                         *     `scheduled_time` a step of `retry_schedule_days` and
                         *     `retry_schedule_hours` per retry (at most 30 days).
                         * @enum {string}
                         */
                        auto_retry_schedule?: "immediately" | "next_day" | "scheduled_time";
                        /**
                         * @deprecated
                         * @description Deprecated: send `retry_steps`. Days in each step made from `scheduled_time`.
                         * @default 0
                         */
                        retry_schedule_days?: number;
                        /**
                         * @deprecated
                         * @description Deprecated: send `retry_steps`. Hours in each step made from `scheduled_time`.
                         * @default 0
                         */
                        retry_schedule_hours?: number;
                        /**
                         * @description Retry attempts, 1 to 10. With `retry_steps` it is
                         *     ignored: the number of steps is the number of retries.
                         *     With the deprecated schedule fields, it is how many
                         *     steps they become. To disable retries omit it and leave
                         *     `auto_retry` false; never send `0`.
                         * @default 1
                         */
                        retry_limit?: number;
                        /**
                         * @description The retry schedule: one delay per retry, in order.
                         *     Retry 1 waits for the first step, retry 2 for the
                         *     second, and so on, and a contact gets one retry per
                         *     step. Each delay is at most 30 days. A retry that falls
                         *     outside the campaign's daily calling hours waits until
                         *     they open again. It replaces `retry_limit` and the
                         *     deprecated `auto_retry_schedule`, `retry_schedule_days`
                         *     and `retry_schedule_hours`.
                         *
                         *     A `days` step can also name a time of day with `at`:
                         *     `{"delay": 1, "unit": "days", "at": "10:00"}` is 10:00
                         *     the next day, and `{"delay": 0, "unit": "days", "at":
                         *     "16:00"}` the same day at 16:00. The date and time are
                         *     read in the calling window's timezone,
                         *     `daily_stop_timezone`; a campaign without a window
                         *     (`enable_daily_hard_stop` off) uses its `timezone`.
                         *     Each retry counts from the try before it; a time that
                         *     has already passed moves to the next day.
                         * @example [
                         *       {
                         *         "delay": 1,
                         *         "unit": "hours"
                         *       },
                         *       {
                         *         "delay": 3,
                         *         "unit": "hours"
                         *       },
                         *       {
                         *         "delay": 1,
                         *         "unit": "days",
                         *         "at": "10:00"
                         *       },
                         *       {
                         *         "delay": 0,
                         *         "unit": "days",
                         *         "at": "16:00"
                         *       }
                         *     ]
                         */
                        retry_steps?: {
                            /** @description How long to wait, in `unit`. `0` retries right away. */
                            delay: number;
                            /** @enum {string} */
                            unit: "minutes" | "hours" | "days";
                            /**
                             * @description Time of day, `HH:MM` (24-hour) in
                             *     `daily_stop_timezone`, or in `timezone` when
                             *     `enable_daily_hard_stop` is off. Only on a
                             *     `days` step; `delay: 0` means the same day.
                             */
                            at?: string;
                        }[];
                        /**
                         * @description Also retry calls that connected but got no conversation.
                         *     `no_reply`: the contact never spoke. `no_reply_or_short`:
                         *     the contact never spoke, or the call lasted at most
                         *     `retry_unanswered_max_seconds`. `model`: the contact
                         *     never spoke, or post-call analysis read the transcript
                         *     and found no real conversation. Retries follow the same
                         *     retry steps as failed calls.
                         * @default off
                         * @enum {string}
                         */
                        retry_unanswered?: "off" | "no_reply" | "no_reply_or_short" | "model";
                        /**
                         * @description Under `no_reply_or_short`, a call this long or shorter
                         *     (in seconds) counts as unanswered.
                         * @default 10
                         */
                        retry_unanswered_max_seconds?: number;
                    };
                };
            };
        };
        responses: {
            /**
             * @description Bulk call campaign created. `current_status` is `scheduled`
             *     for `is_scheduled: true`. A dynamic campaign created with no
             *     contacts comes back `waiting` (alive, ready for webhook
             *     contacts). Otherwise it is dispatching to your concurrency
             *     limit immediately after creation.
             */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "message": "Bulk call created successfully",
                     *       "id": 314,
                     *       "is_scheduled": false,
                     *       "is_dynamic": false,
                     *       "current_status": "in_progress",
                     *       "filtering_stats": {
                     *         "total_contacts": 2,
                     *         "filtered_contacts": 2,
                     *         "skipped_contacts": 0,
                     *         "filtered_percentage": 100
                     *       }
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        message?: string;
                        /** @description New campaign ID. */
                        id?: number;
                        is_scheduled?: boolean;
                        is_dynamic?: boolean;
                        current_status?: string;
                        /** @description How many of the contacts you sent passed `call_conditions` and how many were skipped. The two add up to the contacts you sent. */
                        filtering_stats?: {
                            /** @description Contacts you sent. */
                            total_contacts?: number;
                            /** @description Contacts that passed `call_conditions` and are queued to dial. */
                            filtered_contacts?: number;
                            /** @description Contacts kept as `Skipped` because they did not pass `call_conditions`. */
                            skipped_contacts?: number;
                            /** @description Percent of the contacts you sent that passed `call_conditions`, rounded to a whole number. */
                            filtered_percentage?: number;
                        };
                        /**
                         * @description Present only when a contact carried `__post_call_actions`.
                         *     Bulk campaigns do not honor it: the key is removed from
                         *     those contacts and one item with code `unsupported_route`
                         *     is returned.
                         */
                        post_call_actions_ignored?: components["schemas"]["PostCallActionIgnored"][];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    addBulkCallContact: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description ID of the dynamic campaign to add the contact to. */
                campaign_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description Contact phone number in international format (e.g., +15551234567).
                     * @example +15551234567
                     */
                    to_number: string;
                    /**
                     * @description Key-value pairs passed to the agent as context for this
                     *     call, so the agent can reference them during the
                     *     conversation (e.g. the contact's name or reason for the
                     *     call). Match these keys to the variables used in your
                     *     agent's welcome message or prompt.
                     * @example {
                     *       "name": "Demo User",
                     *       "interest": "Home Insurance"
                     *     }
                     */
                    custom_variables?: {
                        [key: string]: unknown;
                    };
                    /**
                     * @description Key-value pairs stored on the contact for your own
                     *     tracking (e.g. CRM or lead IDs). Not shared with the
                     *     agent.
                     * @example {
                     *       "crm_lead_id": "lead_9876",
                     *       "source": "website_form"
                     *     }
                     */
                    metadata?: {
                        [key: string]: unknown;
                    };
                    /**
                     * @description The number that called this person last. With
                     *     `call_back_from_different_number` on, the call goes out
                     *     from another number in the pool.
                     * @example +15557654321
                     */
                    previous_from_number?: string;
                };
            };
        };
        responses: {
            /**
             * @description Contact accepted and queued. `campaign_status` reflects the
             *     campaign state after the contact was added (`in_progress` when
             *     calling resumes, or `waiting` / `auto_paused` when the contact
             *     is queued for the next operating window).
             */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "message": "Contact added successfully",
                     *       "campaign_id": 123,
                     *       "line_id": 4567,
                     *       "campaign_status": "in_progress",
                     *       "to_number": "+15551234567"
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        message?: string;
                        campaign_id?: number;
                        /** @description ID of the new contact record in this campaign. */
                        line_id?: number | null;
                        campaign_status?: string;
                        to_number?: string;
                        /**
                         * @description Present only when a contact carried `__post_call_actions`.
                         *     Bulk campaigns do not honor it: the key is removed from
                         *     those contacts and one item with code `unsupported_route`
                         *     is returned.
                         */
                        post_call_actions_ignored?: components["schemas"]["PostCallActionIgnored"][];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    getBulkCall: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
                /** @description `true` adds the 50 latest activity entries as `details.history`. */
                include_history?: boolean;
            };
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Bulk call details. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "details": {
                     *         "id": 314,
                     *         "name": "test",
                     *         "campaign_type": "ai_agent",
                     *         "user_id": 1234,
                     *         "user_name": "Demo User",
                     *         "twilio_number": "+15551234567",
                     *         "bot_id": 6337,
                     *         "bot_name": "Customer Support Agent",
                     *         "recording_file_id": null,
                     *         "recording_file_name": null,
                     *         "status": "completed",
                     *         "total_calls": 1,
                     *         "completed_calls": 1,
                     *         "pending_calls": 0,
                     *         "failed_calls": 0,
                     *         "skipped_calls": 0,
                     *         "low_interaction_calls": 0,
                     *         "create_date": "04/22/2026 22:10:22",
                     *         "write_date": "04/22/2026 22:10:48",
                     *         "is_scheduled": false,
                     *         "is_dynamic": false,
                     *         "scheduled_datetime": null,
                     *         "timezone": "Asia/Kolkata",
                     *         "failed_reason": false,
                     *         "auto_retry": false,
                     *         "auto_retry_schedule": "immediately",
                     *         "retry_schedule_days": 0,
                     *         "retry_schedule_hours": 0,
                     *         "retry_count": 0,
                     *         "retry_limit": 1,
                     *         "retry_steps": [],
                     *         "enabled_reschedule_call": false,
                     *         "concurrent_call_limit": 1,
                     *         "enable_daily_hard_stop": false,
                     *         "daily_stop_time": 0,
                     *         "daily_stop_time_formatted": "00:00",
                     *         "daily_stop_timezone": "America/Los_Angeles",
                     *         "enable_daily_auto_start": false,
                     *         "daily_start_time": 0,
                     *         "daily_start_time_formatted": "00:00",
                     *         "daily_start_timezone": "America/Los_Angeles",
                     *         "variable_config": [
                     *           {
                     *             "id": 45,
                     *             "variable_name": "user_name",
                     *             "variable_type": "text",
                     *             "enum_values": false
                     *           },
                     *           {
                     *             "id": 46,
                     *             "variable_name": "agent_name",
                     *             "variable_type": "text",
                     *             "enum_values": false
                     *           },
                     *           {
                     *             "id": 47,
                     *             "variable_name": "company_name",
                     *             "variable_type": "text",
                     *             "enum_values": false
                     *           }
                     *         ],
                     *         "rotation_strategy": "none",
                     *         "calls_per_number": 50,
                     *         "rotation_health_threshold": 30,
                     *         "rotation_fallback": "pause",
                     *         "current_number_assignment_id": null,
                     *         "number_pool_size": 1,
                     *         "number_pool": [
                     *           {
                     *             "id": 200,
                     *             "phone_number_id": 212,
                     *             "phone_number": "+15551234567",
                     *             "phone_number_name": "+15551234567",
                     *             "sequence": 1,
                     *             "is_active": true,
                     *             "calls_dispatched": 1,
                     *             "calls_picked_up": 0,
                     *             "rolling_cpr": null,
                     *             "health_score": null
                     *           }
                     *         ],
                     *         "total_calls_to_dispatch": 1,
                     *         "total_calls_made": 1,
                     *         "calls_picked_up": 0,
                     *         "total_pending_calls": 0,
                     *         "total_not_reachable_calls": 1,
                     *         "no_low_interaction_calls": 0,
                     *         "total_skipped_calls": 0,
                     *         "total_reschedule_calls": 0,
                     *         "total_call_cost": 0,
                     *         "total_voiceai_cost": 0,
                     *         "total_telephony_cost": 0,
                     *         "total_call_transfer_count": 0,
                     *         "call_status_counts": {
                     *           "no-answer": 1
                     *         },
                     *         "total_duration_seconds": 0,
                     *         "avg_duration_seconds": 0,
                     *         "incoming_calls": 0,
                     *         "total_lines": 1
                     *       },
                     *       "contact_list": [
                     *         {
                     *           "to_number": "+15551234567"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        /** @example success */
                        status?: string;
                        details?: components["schemas"]["BulkCallDetail"];
                        /** @description Original recipient list submitted with the campaign. */
                        contact_list?: {
                            to_number?: string;
                        }[];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    bulkCallActions: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description What to do with the campaign.
                     * @example pause
                     * @enum {string}
                     */
                    action: "pause" | "resume" | "reschedule";
                    /**
                     * @description New start time for `reschedule`. Format `YYYY-MM-DD HH:MM:SS`.
                     * @example 2026-12-25 10:00:00
                     */
                    new_scheduled_datetime?: string;
                    /**
                     * @description IANA timezone for `reschedule`.
                     * @example America/New_York
                     */
                    new_timezone?: string;
                };
            };
        };
        responses: {
            /**
             * @description Action applied. `current_status` reflects the new campaign
             *     state. `scheduled_datetime` and `timezone` echo back only on
             *     `reschedule`.
             */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "message": "Bulk call paused successfully",
                     *       "current_status": "paused"
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        message?: string;
                        current_status?: string;
                        scheduled_datetime?: string;
                        timezone?: string;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    cancelBulkCall: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Campaign cancelled. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "message": "Scheduled bulk call cancelled successfully",
                     *       "current_status": "cancelled"
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        message?: string;
                        current_status?: string;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    listBulkCallLines: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
                /**
                 * @description The `next_cursor` from your previous response. Omit it on the first
                 *     request. Opaque: pass it back unchanged.
                 */
                cursor?: string;
                /** @description Rows per page. Above 150 the request is refused. */
                pagesize?: number;
                /** @description Return only contacts in this state. */
                call_status?: "Pending" | "In Progress" | "completed" | "voicemail_detected" | "no-answer" | "busy" | "Failed" | "Skipped" | "retry_scheduled" | "cancelled";
                /** @description Return only contacts with this interaction outcome. */
                interaction_status?: string;
                /**
                 * @description An exact phone number, matched against the contact's number and the
                 *     number that called it. Not a substring search.
                 */
                search?: string;
                /**
                 * @description Add `total_records` to the response. It costs a count over the whole
                 *     filtered campaign, so it is off unless you ask. Ask for it once to
                 *     fill a header, not on every page of a walk.
                 */
                include_total?: boolean;
            };
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One page of results. `next_cursor` is `null` on the last page. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "bulk_call_id": 314,
                     *       "records": [
                     *         {
                     *           "id": 156,
                     *           "to_number": "+15551234567",
                     *           "from_number": "+15559876543",
                     *           "call_status": "completed",
                     *           "interaction_status": "",
                     *           "failed_reason": null,
                     *           "dispatched_at": "2026-08-26 14:46:02",
                     *           "custom_variables": {
                     *             "contact_name": "Ravi Kumar",
                     *             "company_name": "Acme Corp"
                     *           },
                     *           "metadata": {},
                     *           "retry_attempt": 1,
                     *           "retry_scheduled": false,
                     *           "retry_scheduled_datetime": null,
                     *           "reschedule_requested": false,
                     *           "reschedule_datetime": null,
                     *           "reschedule_status": "pending",
                     *           "call": {
                     *             "recording_id": 50585,
                     *             "time_of_call": "2026-08-26 14:46:21",
                     *             "duration_seconds": 9,
                     *             "duration_minutes": 0,
                     *             "recording_url": "https://omnidim.io/api/v1/recording/50585?token=9d35be29",
                     *             "call_status": "completed",
                     *             "sentiment_score": "",
                     *             "extracted_variables": {},
                     *             "is_voicemail": false,
                     *             "answering_machine_detected": false
                     *           }
                     *         }
                     *       ],
                     *       "pagesize": 150,
                     *       "has_more": true,
                     *       "next_cursor": "MTU2"
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        bulk_call_id?: number;
                        records?: components["schemas"]["BulkCallLine"][];
                        pagesize?: number;
                        has_more?: boolean;
                        /** @description Pass back as `cursor`. `null` means you are done. */
                        next_cursor?: string | null;
                        /** @description Only present when `include_total` is true. */
                        total_records?: number;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    listBulkCallNumbers: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The pool and its rotation settings. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "bulk_call_id": 314,
                     *       "rotation_strategy": "fixed_count",
                     *       "calls_per_number": 50,
                     *       "rotation_health_threshold": 30,
                     *       "rotation_fallback": "pause",
                     *       "numbers": [
                     *         {
                     *           "assignment_id": 508,
                     *           "phone_number_id": 74,
                     *           "phone_number": "+15551234567",
                     *           "sequence": 10,
                     *           "is_active": true,
                     *           "is_dialing_now": true,
                     *           "calls_dispatched": 124,
                     *           "calls_this_cycle": 24,
                     *           "health_score": 82.5
                     *         },
                     *         {
                     *           "assignment_id": 509,
                     *           "phone_number_id": 123,
                     *           "phone_number": "+15559876543",
                     *           "sequence": 20,
                     *           "is_active": true,
                     *           "is_dialing_now": false,
                     *           "calls_dispatched": 100,
                     *           "calls_this_cycle": 50,
                     *           "health_score": null
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        bulk_call_id?: number;
                        /** @description The campaign's rotation settings. */
                        rotation?: {
                            strategy?: string;
                            calls_per_number?: number;
                            health_threshold?: number;
                            fallback?: string;
                        };
                        numbers?: components["schemas"]["BulkCallPoolNumber"][];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    addBulkCallNumber: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description One of your numbers, from List phone numbers.
                     * @example 178
                     */
                    phone_number_id: number;
                };
            };
        };
        responses: {
            /** @description Number added to the pool. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "message": "Number added to pool"
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        message?: string;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    setBulkCallNumberActive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
                /** @description The `assignment_id` from List rotation pool. */
                assignment_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * @description `false` pauses the number, `true` resumes it.
                     * @example false
                     */
                    is_active: boolean;
                };
            };
        };
        responses: {
            /** @description New state of the number. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "is_active": false
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        is_active?: boolean;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    addBulkCallContacts: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                campaign_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description Each row needs `to_number`. Note this differs from the
                     *     `contact_list` on Create bulk call, which uses
                     *     `phone_number` and takes loose keys: here the variables go
                     *     in an explicit `custom_variables` object.
                     */
                    contacts: {
                        /**
                         * @description Number to call, in international format.
                         * @example +15551234567
                         */
                        to_number: string;
                        /**
                         * @description Passed to the agent as context for this call, so it
                         *     can use them in the conversation.
                         * @example {
                         *       "contact_name": "Ravi"
                         *     }
                         */
                        custom_variables?: {
                            [key: string]: unknown;
                        };
                        /**
                         * @description Stored with the contact and returned on its row in
                         *     Bulk call results. Not shown to the agent.
                         */
                        metadata?: {
                            [key: string]: unknown;
                        };
                        /**
                         * @description The number that called this person last. With
                         *     `call_back_from_different_number` on, the call goes
                         *     out from another number in the pool.
                         * @example +15557654321
                         */
                        previous_from_number?: string;
                    }[];
                };
            };
        };
        responses: {
            /**
             * @description What was added and what was not. `added` and `rejected` together
             *     account for every row you sent.
             */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "message": "1 of 2 contacts added",
                     *       "campaign_id": 314,
                     *       "campaign_status": "in_progress",
                     *       "added": [
                     *         {
                     *           "line_id": 8801,
                     *           "to_number": "+15551234567"
                     *         }
                     *       ],
                     *       "added_count": 1,
                     *       "rejected": [
                     *         {
                     *           "index": 1,
                     *           "reason": "to_number is not a valid phone number"
                     *         }
                     *       ],
                     *       "rejected_count": 1
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        added?: {
                            line_id?: number;
                            to_number?: string;
                        }[];
                        /**
                         * @description One entry per row that was not added. `index` is the
                         *     row's position in the array you sent.
                         */
                        rejected?: {
                            index?: number;
                            reason?: string;
                        }[];
                        added_count?: number;
                        rejected_count?: number;
                        message?: string;
                        campaign_id?: number;
                        campaign_status?: string;
                        /**
                         * @description Present only when a contact carried `__post_call_actions`.
                         *     Bulk campaigns do not honor it: the key is removed from
                         *     those contacts and one item with code `unsupported_route`
                         *     is returned.
                         */
                        post_call_actions_ignored?: components["schemas"]["PostCallActionIgnored"][];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    startBulkCall: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                };
            };
        };
        responses: {
            /** @description Campaign started. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "message": "Bulk call started successfully",
                     *       "current_status": "in_progress"
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        message?: string;
                        current_status?: string;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    setBulkCallConcurrency: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description Calls to place at once.
                     * @example 5
                     */
                    concurrent_call_limit: number;
                };
            };
        };
        responses: {
            /** @description New concurrency. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "message": "Concurrency updated",
                     *       "concurrent_call_limit": 5
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        message?: string;
                        concurrent_call_limit?: number;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    setBulkCallRotation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description When to move to the next number: every `calls_per_number`
                     *     calls, on low health score, both, or never.
                     * @enum {string}
                     */
                    strategy?: "fixed_count" | "cpr_threshold" | "both" | "none";
                    /** @description Calls before moving on. Used by `fixed_count` and `both`. */
                    calls_per_number?: number;
                    /**
                     * @description Health score below which a number is rotated away from.
                     *     Used by `cpr_threshold` and `both`.
                     */
                    health_threshold?: number;
                    /**
                     * @description When every number is unhealthy: `pause` the campaign, or
                     *     `continue_best` with the healthiest one.
                     * @enum {string}
                     */
                    fallback?: "pause" | "continue_best";
                    /**
                     * @description When on, a repeat call to the same person goes out from a
                     *     different number than the one that called them last. Needs
                     *     two or more numbers in the pool. Must be `true` or `false`.
                     */
                    call_back_from_different_number?: boolean;
                    /**
                     * @description When on, a contact is not dialed if the carrier said its
                     *     number does not exist, in any campaign of your organization
                     *     in the last 14 days. Must be `true` or `false`.
                     */
                    skip_known_invalid_numbers?: boolean;
                };
            };
        };
        responses: {
            /** @description Rotation settings updated. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "message": "Rotation settings updated"
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        message?: string;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    cancelBulkCallRetries: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                };
            };
        };
        responses: {
            /** @description How many retries were cancelled (0 when none were waiting). */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @example success */
                        status?: string;
                        cancelled?: number;
                        message?: string;
                        current_status?: string;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    updateBulkCallAutoRetry: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "auto_retry": true,
                 *       "retry_steps": [
                 *         {
                 *           "delay": 3,
                 *           "unit": "hours"
                 *         },
                 *         {
                 *           "delay": 1,
                 *           "unit": "days"
                 *         }
                 *       ]
                 *     }
                 */
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /** @description Turn auto retry on or off. */
                    auto_retry: boolean;
                    /** @description How many times to retry a contact. Needed without `retry_steps`. */
                    retry_limit?: number;
                    /**
                     * @deprecated
                     * @description Deprecated: send `retry_steps`. When a retry dials. Needed without `retry_steps`.
                     * @enum {string}
                     */
                    auto_retry_schedule?: "immediately" | "next_day" | "scheduled_time";
                    /**
                     * @deprecated
                     * @description Deprecated: send `retry_steps`. With `scheduled_time`, days to wait. Needed without `retry_steps`.
                     */
                    retry_schedule_days?: number;
                    /**
                     * @deprecated
                     * @description Deprecated: send `retry_steps`. With `scheduled_time`, hours to wait. Needed without `retry_steps`.
                     */
                    retry_schedule_hours?: number;
                    /** @description One entry per retry, each with its own wait. Replaces `retry_limit` and the schedule. */
                    retry_steps?: {
                        delay?: number;
                        /** @enum {string} */
                        unit?: "minutes" | "hours" | "days";
                        /**
                         * @description Time of day, `HH:MM` (24-hour), on a `days` step only,
                         *     read in `daily_stop_timezone` (the campaign's `timezone`
                         *     when `enable_daily_hard_stop` is off). A time that has
                         *     already passed moves to the next day.
                         */
                        at?: string;
                    }[];
                    /** @description Which call outcomes auto retry calls again. */
                    retry_on?: ("no-answer" | "busy" | "failed" | "cancelled" | "voicemail_detected")[];
                    /**
                     * @description Which connected calls with no conversation are also retried. `off` retries none.
                     * @enum {string}
                     */
                    retry_unanswered?: "off" | "no_reply" | "no_reply_or_short" | "model";
                    /** @description Under `no_reply_or_short`, a call this long or shorter (in seconds) counts as unanswered. */
                    retry_unanswered_max_seconds?: number;
                };
            };
        };
        responses: {
            /** @description The auto retry settings as saved. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        auto_retry?: {
                            [key: string]: unknown;
                        };
                    };
                };
            };
            /** @description A setting is missing or not allowed. `error_description` says which. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["ApiUnauthorized"];
            /** @description The API key's user cannot change bulk calls. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No such campaign in your organization. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updateBulkCallReportVariables: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "variable_config": [
                 *         {
                 *           "variable_name": "interested",
                 *           "variable_type": "enum",
                 *           "enum_values": [
                 *             "yes",
                 *             "no"
                 *           ]
                 *         }
                 *       ]
                 *     }
                 */
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    variable_config: {
                        /** @description The extracted variable's name, as set on the agent. */
                        variable_name: string;
                        /**
                         * @default text
                         * @enum {string}
                         */
                        variable_type?: "text" | "enum";
                        /** @description With `enum`, the values to count. */
                        enum_values?: string[];
                    }[];
                };
            };
        };
        responses: {
            /** @description The report variables as saved. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        variable_config?: {
                            [key: string]: unknown;
                        }[];
                    };
                };
            };
            /** @description The list is not valid. Nothing changed. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["ApiUnauthorized"];
            /** @description The API key's user cannot change bulk calls. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No such campaign in your organization. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    retryBulkCall: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description `true` dials nothing and returns the counts (`total`, `failed`, `no_conversation`, `by_status`).
                     * @default false
                     */
                    dry_run?: boolean;
                    /**
                     * @description Which contacts to re-queue. `all` takes everything that did
                     *     not connect. `specific` re-queues only the statuses listed
                     *     in `failure_reasons`.
                     * @default all
                     */
                    retry_strategy?: string;
                    /**
                     * @description Statuses to re-queue. Read only when `retry_strategy` is
                     *     `specific`; for example `no-answer` and `busy`. Ignored when
                     *     `retry_strategy` is `all`.
                     */
                    failure_reasons?: ("failed" | "Failed" | "no-answer" | "No Answer" | "busy" | "Busy" | "cancelled" | "canceled" | "voicemail_detected")[];
                };
            };
        };
        responses: {
            /** @description How many contacts were re-queued. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "message": "42 contacts queued for retry",
                     *       "current_status": "in_progress"
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        message?: string;
                        current_status?: string;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    setBulkCallDailyTimeControl: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description Stop dialing at `daily_stop_time` each day.
                     * @example true
                     */
                    enable_daily_hard_stop: boolean;
                    /**
                     * @description Hour of day to stop, 0 to 23. Fractions are allowed, so
                     *     `17.5` is 17:30. Required when the hard stop is on.
                     * @example 18
                     */
                    daily_stop_time?: number;
                    /**
                     * @description Timezone for the stop time.
                     * @example Asia/Kolkata
                     */
                    daily_stop_timezone?: string;
                    /**
                     * @description Resume dialing at `daily_start_time` each day.
                     * @example true
                     */
                    enable_daily_auto_start: boolean;
                    /**
                     * @description Hour of day to resume, 0 to 23. Required when auto start
                     *     is on.
                     * @example 9
                     */
                    daily_start_time?: number;
                    /**
                     * @description Timezone for the start time.
                     * @example Asia/Kolkata
                     */
                    daily_start_timezone?: string;
                };
            };
        };
        responses: {
            /** @description Updated calling window. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "message": "Daily time control updated"
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        message?: string;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    getBulkCallLiveStatus: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description Id of the bulk call campaign. */
                bulk_call_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Live status payload. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status": "success",
                     *       "bulk_call_id": 314,
                     *       "campaign_status": "completed",
                     *       "summary": {
                     *         "total_contacts": 1,
                     *         "queued": 0,
                     *         "in_progress": 0,
                     *         "completed": 0,
                     *         "failed": 0,
                     *         "busy": 0,
                     *         "no_answer": 1
                     *       }
                     *     }
                     */
                    "application/json": {
                        status?: string;
                        bulk_call_id?: number;
                        campaign_status?: string;
                        summary?: {
                            total_contacts?: number;
                            queued?: number;
                            in_progress?: number;
                            completed?: number;
                            failed?: number;
                            busy?: number;
                            no_answer?: number;
                        };
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["BulkCallForbidden"];
        };
    };
    listKnowledgeBaseFiles: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description List of files. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "files": [
                     *         {
                     *           "id": 964,
                     *           "name": "customer_call.mp3",
                     *           "original_filename": "customer_call.mp3",
                     *           "file_size": 1145133,
                     *           "mime_type": "audio/mpeg",
                     *           "download_url": "https://omnidim.s3.amazonaws.com/live_uploads/1234/20260411_162353_customer_call.mp3?AWSAccessKeyId=AKIA...&Signature=...&Expires=...",
                     *           "upload_status": "uploaded",
                     *           "upload_date": "04/11/2026 16:24:00",
                     *           "user_name": "Demo User",
                     *           "user_id": 1234,
                     *           "organization_id": 14
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        files?: components["schemas"]["KnowledgeBaseFile"][];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            403: components["responses"]["ClientForbidden"];
        };
    };
    canUploadFile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description Size in bytes.
                     * @example 524288
                     */
                    file_size: number;
                    /**
                     * @description File extension. Only `pdf` is accepted.
                     * @example pdf
                     */
                    file_type: string;
                };
            };
        };
        responses: {
            /** @description Upload capability and quota information. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "message": "File can be uploaded",
                     *       "quota": {
                     *         "total": 10,
                     *         "used": 0,
                     *         "remaining": 10
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        message?: string;
                        /** @description Knowledge-base storage quota in megabytes. */
                        quota?: {
                            total?: number;
                            used?: number;
                            remaining?: number;
                        };
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            403: components["responses"]["ClientForbidden"];
        };
    };
    uploadKnowledgeBaseFile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /** @description Base64-encoded file content. */
                    file: string;
                    /**
                     * @description Filename including the `.pdf` extension.
                     * @example sample.pdf
                     */
                    filename: string;
                };
            };
        };
        responses: {
            /** @description Uploaded file metadata. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "message": "File uploaded successfully",
                     *       "file": {
                     *         "id": 964,
                     *         "name": "sample.pdf",
                     *         "original_filename": "sample.pdf",
                     *         "file_size": 524288,
                     *         "mime_type": "application/pdf",
                     *         "upload_status": "uploaded",
                     *         "upload_date": "05/08/2026 10:30:00",
                     *         "user_id": 1234,
                     *         "user_name": "Demo User",
                     *         "organization_id": 14
                     *       }
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        message?: string;
                        file?: components["schemas"]["KnowledgeBaseFile"];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            403: components["responses"]["ClientForbidden"];
        };
    };
    attachKnowledgeBaseFiles: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description List of knowledge-base file IDs to attach.
                     * @example [
                     *       17686
                     *     ]
                     */
                    file_ids: number[];
                    /**
                     * @description ID of the agent to attach files to.
                     * @example 158910
                     */
                    agent_id: number;
                    /**
                     * @description Instruction to the agent on when to consult these files.
                     * @example Use these documents to answer billing-related questions.
                     */
                    when_to_use?: string;
                };
            };
        };
        responses: {
            /** @description Files attached. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "message": "1 files attached to agent successfully"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        message?: string;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            403: components["responses"]["ClientForbidden"];
            404: components["responses"]["ApiNotFound"];
        };
    };
    detachKnowledgeBaseFiles: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description List of knowledge-base file IDs to detach.
                     * @example [
                     *       17686
                     *     ]
                     */
                    file_ids: number[];
                    /**
                     * @description ID of the agent to detach files from.
                     * @example 158910
                     */
                    agent_id: number;
                };
            };
        };
        responses: {
            /** @description Files detached. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "message": "1 files detached from agent successfully"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        message?: string;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            403: components["responses"]["ClientForbidden"];
            404: components["responses"]["ApiNotFound"];
        };
    };
    deleteKnowledgeBaseFile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description ID of the file to delete.
                     * @example 17686
                     */
                    file_id: number;
                };
            };
        };
        responses: {
            /** @description File deleted. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "message": "File deleted successfully"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        message?: string;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            403: components["responses"]["ClientForbidden"];
            404: components["responses"]["ApiNotFound"];
        };
    };
    listPhoneNumbers: {
        parameters: {
            query?: {
                /** @description Page number for pagination. */
                pageno?: number;
                /** @description Items per page (max 150). */
                pagesize?: number;
                /** @description Reseller accounts only: the client to act on. Omit it to act on your own account. */
                user_id?: number;
                /** @description `true` also lists numbers connected only for WhatsApp. Default `false`. */
                include_whatsapp_only?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Paginated phone numbers. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "phone_numbers": [
                     *         {
                     *           "id": 213,
                     *           "name": "sales-line",
                     *           "user_id": 1234,
                     *           "user_name": "Demo User",
                     *           "phone_number": "+15551234567",
                     *           "can_message": false,
                     *           "purchase_date": "04/02/2026 09:24:29",
                     *           "active_bot_id": false,
                     *           "outbound_bot_id": false,
                     *           "location": "US",
                     *           "number_provider": "sip",
                     *           "call_sid": false,
                     *           "exotel_subdomain": false,
                     *           "exotel_account_sid": false,
                     *           "exotel_phone_number": false,
                     *           "exotel_app_id": false,
                     *           "is_phone_wa": false,
                     *           "session_start_time": null,
                     *           "is_cloud_wa": false,
                     *           "wa_wbaid": false,
                     *           "wa_app_id": false,
                     *           "wa_business_id": false,
                     *           "sip_host": "<redacted>",
                     *           "sip_port": "<redacted>",
                     *           "sip_username": "<redacted>",
                     *           "sip_trunk_name": "inbound-trunk",
                     *           "sip_id": "<redacted>",
                     *           "number_source": "imported",
                     *           "is_manually_imported": false,
                     *           "telephony_did_id": null,
                     *           "expiry_date": "",
                     *           "active_bot_name": null,
                     *           "auto_renew": null,
                     *           "kyc_status": null,
                     *           "health_score": null,
                     *           "health_score_computed_at": null,
                     *           "health_score_details": null
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        phone_numbers?: components["schemas"]["PhoneNumber"][];
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
        };
    };
    listReleasedPhoneNumbers: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
                /** @description How many days back to look. */
                days?: number;
                /** @description Page number. */
                pageno?: number;
                /** @description Numbers per page. */
                pagesize?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The released numbers. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "released_numbers": [
                     *         {
                     *           "phone_number": "+15551234567",
                     *           "released_at": "2026-11-20T00:05:12Z",
                     *           "reason": "renewal_failed",
                     *           "reason_text": "The renewal failed: your balance did not cover the renewal when the number expired."
                     *         }
                     *       ],
                     *       "total_records": 1
                     *     }
                     */
                    "application/json": {
                        released_numbers?: {
                            phone_number?: string;
                            /** Format: date-time */
                            released_at?: string;
                            /** @enum {string} */
                            reason?: "renewal_failed" | "auto_renew_off" | "on_request";
                            /** @description The reason in one plain sentence. */
                            reason_text?: string;
                        }[];
                        total_records?: number;
                    };
                };
            };
            /** @description `days` is not a number from 1 to 90, or `pageno` or `pagesize` is out of range. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "days must be a number from 1 to 90"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "unauthorized",
                     *       "error_description": "Missing or invalid API key"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    searchPhoneNumbers: {
        parameters: {
            query: {
                /**
                 * @description Region to search in. `IN` and `US` both serve numbers. Which
                 *     regions answer is configuration, so a region with no carrier
                 *     enabled returns `404 not_available` rather than an empty list.
                 * @example IN
                 */
                region: "IN" | "US";
                /**
                 * @description Which carrier's stock to search: carriers in a region do not sell
                 *     the same numbers. Required where a region has more than one
                 *     carrier; omitting it there returns `409 carrier_required` naming
                 *     the region's carriers and what each one stocks.
                 * @example carrier-1
                 */
                carrier?: string;
                /**
                 * @description Digits or prefix to match within the number.
                 * @example 555
                 */
                pattern?: string;
                /** @description Page of results to return. */
                page?: number;
                /** @description Results per page. */
                limit?: number;
                /** @description Reseller accounts only: the client to act on. Omit it to act on your own account. */
                user_id?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Numbers available in this region. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "region": "IN",
                     *       "carrier": "carrier-1",
                     *       "carrier_label": "Carrier 1",
                     *       "kyc_paused": false,
                     *       "numbers": [
                     *         {
                     *           "phone_number": "+918000000001",
                     *           "monthly_rental_usd": 5.06,
                     *           "validity_days": 30,
                     *           "region": "IN",
                     *           "kyc_required": true
                     *         }
                     *       ],
                     *       "total": 1,
                     *       "page": 1,
                     *       "limit": 20,
                     *       "total_pages": 1
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        /** @enum {string} */
                        region?: "IN" | "US";
                        /** @description The carrier these results came from. Pass it to the purchase operation to buy one of them. */
                        carrier?: string;
                        /** @description Display name of that carrier. */
                        carrier_label?: string;
                        /**
                         * @description `true` while this carrier is not accepting new identity
                         *     verification. The numbers stay on sale, and accounts
                         *     already verified with the carrier can still buy. An
                         *     account that is not verified gets `503 kyc_paused` from
                         *     a purchase.
                         */
                        kyc_paused?: boolean;
                        numbers?: {
                            phone_number?: string;
                            /** @description Amount, in USD, that a purchase of this number will charge per month. It is the price your account pays, including your reseller's markup if you are a reseller's client. */
                            monthly_rental_usd?: number;
                            /** @description Days the number stays active before it has to be renewed. */
                            validity_days?: number;
                            /** @enum {string} */
                            region?: "IN" | "US";
                            /** @description Whether identity verification is required before buying this number. */
                            kyc_required?: boolean;
                        }[];
                        total?: number;
                        page?: number;
                        limit?: number;
                        total_pages?: number;
                    };
                };
            };
            /** @description `page` or `limit` is not a valid integer, or is out of range. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "page must be >= 1 and limit between 1 and 150."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description A `user_id` was sent by a key that is not a reseller admin, or
             *     the named client's account is currently unavailable.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Access denied. Only reseller accounts can use this endpoint."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The `user_id` did not name one of your clients (`not_found`),
             *     or numbers are not available for this region (`not_available`).
             */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Child user not found."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description This region has more than one carrier and the request named
             *     none. The body lists the carriers to choose from.
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "carrier_required",
                     *       "error_description": "Region IN has more than one carrier and no default. Pass carrier=<name> with one of the carriers listed here.",
                     *       "region": "IN",
                     *       "carriers": [
                     *         {
                     *           "carrier": "carrier-1",
                     *           "label": "Carrier 1",
                     *           "description": "Landline numbers, 80 series.",
                     *           "kyc_required": true,
                     *           "unavailable": false,
                     *           "unavailable_note": null,
                     *           "kyc_paused": false
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["CarrierRequiredError"];
                };
            };
            /** @description Unexpected server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "Something went wrong on our side. Please try again shortly, or contact support with reference a1b2c3d4e5f6.",
                     *       "ref": "a1b2c3d4e5f6"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"] & {
                        /** @description Reference to quote to support. */
                        ref?: string;
                    };
                };
            };
        };
    };
    purchasePhoneNumber: {
        parameters: {
            query?: never;
            header?: {
                /**
                 * @description Your own unique key for this purchase, for example a
                 *     fresh UUID. Strongly recommended: it is what makes a
                 *     retry safe.
                 * @example 9f2c1d40-7a53-4b8e-9b7a-1c2d3e4f5a6b
                 */
                "Idempotency-Key"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "region": "IN",
                 *       "carrier": "carrier-1",
                 *       "phone_number": "+918000000001"
                 *     }
                 */
                "application/json": {
                    /**
                     * @description Region the number belongs to.
                     * @enum {string}
                     */
                    region: "IN" | "US";
                    /**
                     * @description The number to buy, as returned by the search operation.
                     * @example +15551234567
                     */
                    phone_number: string;
                    /**
                     * @description The carrier to buy from: pass the `carrier` the search
                     *     response named, so you buy from the inventory you searched.
                     *     Required where the region has more than one carrier;
                     *     omitting it there returns `409 carrier_required`.
                     * @example carrier-1
                     */
                    carrier: string;
                    /** @description Reseller accounts only: the client to act on. Omit it to act on your own account. */
                    user_id?: number;
                };
            };
        };
        responses: {
            /**
             * @description The number was purchased, or the same `Idempotency-Key`
             *     was replayed and the original order is returned.
             */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        /** @description Present only when this key was already used. The order was not charged again. */
                        replayed?: boolean;
                        order_id?: number;
                        phone_number?: string;
                        /** @description Amount charged, in USD. */
                        amount?: number;
                        /** @description The owning account's balance after the charge. Not present on a replay. */
                        new_balance?: number;
                        /**
                         * @description Always `completed` on a successful purchase.
                         * @enum {string}
                         */
                        status?: "completed";
                    };
                };
            };
            /** @description A required field is missing, or `phone_number` is not valid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "Invalid phone number format."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The client does not have enough balance for this purchase. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "insufficient_balance",
                     *       "error_description": "Insufficient balance."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description Phone number access is switched off for the account buying
             *     (`feature_disabled`), a `user_id` was sent by a key that is not a
             *     reseller admin, or the named client's account is currently
             *     unavailable (`forbidden`).
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "feature_disabled",
                     *       "error_description": "Phone number access is disabled for this user."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The `user_id` did not name one of your clients (`not_found`),
             *     or numbers are not available for this region (`not_available`).
             */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Child user not found."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The purchase was refused before anything was charged: identity
             *     verification is not complete (`kyc_incomplete`), an earlier
             *     purchase is still running (`in_progress`), the number was taken by
             *     someone else (`number_unavailable`), or the region has more than
             *     one carrier and the request named none (`carrier_required`).
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The purchase could not be completed. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "purchase_failed",
                     *       "error_description": "The purchase could not be completed. Please try again or contact support."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Unexpected server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "Something went wrong on our side. Please try again shortly, or contact support with reference a1b2c3d4e5f6.",
                     *       "ref": "a1b2c3d4e5f6"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"] & {
                        /** @description Reference to quote to support. */
                        ref?: string;
                    };
                };
            };
            /**
             * @description The account is not verified and this carrier has paused new
             *     verification (`kyc_paused`). Nothing was charged. Verify and buy
             *     on another carrier of the region, or try again later. Accounts
             *     already verified with the carrier are not affected.
             */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "kyc_paused",
                     *       "error_description": "KYC verification with this carrier is on hold because of a technical issue, and our team is fixing it. You can verify and buy a number with another carrier in your country."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    releasePhoneNumber: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "phone_number": "+15551234567"
                 *     }
                 */
                "application/json": {
                    /**
                     * @description The number to release.
                     * @example +15551234567
                     */
                    phone_number: string;
                    /** @description Reseller accounts only: the client to act on. Omit it to act on your own account. */
                    user_id?: number;
                };
            };
        };
        responses: {
            /** @description The number was released. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "phone_number": "+15551234567",
                     *       "status": "released"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        phone_number?: string;
                        /** @enum {string} */
                        status?: "released";
                    };
                };
            };
            /** @description The request body is missing a required field. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "Missing required fields: phone_number."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description A `user_id` was sent by a key that is not a reseller admin, or
             *     the named client's account is currently unavailable.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Access denied. Only reseller accounts can use this endpoint."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The `user_id` did not name one of your clients (`not_found`),
             *     or the account holds no such number (`number_not_found`).
             */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "number_not_found",
                     *       "error_description": "No such number on this user."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The number could not be released. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "release_failed",
                     *       "error_description": "The number could not be released. Please try again or contact support."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Unexpected server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "Something went wrong on our side. Please try again shortly, or contact support with reference a1b2c3d4e5f6.",
                     *       "ref": "a1b2c3d4e5f6"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"] & {
                        /** @description Reference to quote to support. */
                        ref?: string;
                    };
                };
            };
        };
    };
    setPhoneNumberAutoRenew: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "phone_number": "+15551234567",
                 *       "auto_renew": false
                 *     }
                 */
                "application/json": {
                    /**
                     * @description The number to switch.
                     * @example +15551234567
                     */
                    phone_number: string;
                    /**
                     * @description `false` stops renewal, `true` turns it back on. Must be a JSON boolean: a string such as `"false"`, a number, or a missing value is refused.
                     * @example false
                     */
                    auto_renew: boolean;
                    /** @description Reseller accounts only: the client to act on. Omit it to act on your own account. */
                    user_id?: number;
                };
            };
        };
        responses: {
            /** @description The switch is set. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "phone_number": "+15551234567",
                     *       "auto_renew": false
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        phone_number?: string;
                        /** @description The value the number now has. */
                        auto_renew?: boolean;
                    };
                };
            };
            /** @description `phone_number` is missing, or `auto_renew` is not `true` or `false`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "auto_renew must be true or false."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description A `user_id` was sent by a key that is not a reseller admin, or
             *     the named client's account is currently unavailable.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Access denied. Only reseller accounts can use this endpoint."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The `user_id` did not name one of your clients (`not_found`),
             *     or the account holds no such number (`number_not_found`).
             */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "number_not_found",
                     *       "error_description": "No such number on this user."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The number was not bought from the number shop, for example a number
             *     imported from Twilio, Exotel, or a SIP trunk. Only shop numbers renew.
             */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_renewable",
                     *       "error_description": "Auto renew applies only to a number bought from the shop."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Unexpected server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "Something went wrong on our side. Please try again shortly, or contact support with reference a1b2c3d4e5f6.",
                     *       "ref": "a1b2c3d4e5f6"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"] & {
                        /** @description Reference to quote to support. */
                        ref?: string;
                    };
                };
            };
        };
    };
    attachPhoneNumber: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * @description ID of the phone number to attach.
                     * @example 23
                     */
                    phone_number_id: number;
                    /**
                     * @description ID of the agent to attach the phone number to.
                     * @example 158910
                     */
                    agent_id: number;
                    /**
                     * @description Which agent to set. `inbound` answers calls to the number.
                     *     `outbound` is the agent a bulk call created on this number
                     *     without a `bot_id` uses.
                     * @default inbound
                     * @example outbound
                     * @enum {string}
                     */
                    direction?: "inbound" | "outbound";
                    /**
                     * @description Reseller accounts only: the client to act on. Omit it to act on your own account.
                     * @example 1234
                     */
                    user_id?: number;
                };
            };
        };
        responses: {
            /** @description Phone number attached. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "phone_number_id": 23,
                     *       "message": "Phone Number +15551234567 Attach Successfully."
                     *     }
                     */
                    "application/json": {
                        phone_number_id?: number;
                        message?: string;
                    };
                };
            };
            /**
             * @description The request body is missing a required field, an id is not an
             *     integer, or `direction` is not `inbound` or `outbound`. Without
             *     `user_id`, the request is also refused when the
             *     number belongs to another organization than the agent. Transfer the
             *     number to the agent's organization first, then attach it. Two cases
             *     are still allowed: the number belongs to the direct reseller of the
             *     agent's organization, or the number is already attached to that
             *     agent.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "Missing required fields: phone_number_id."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description Your key cannot change phone numbers, a `user_id` was sent by a key
             *     that is not a reseller admin, or the named client's account is
             *     currently unavailable.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Access denied. Only reseller accounts can use this endpoint."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The `user_id` did not name one of your clients. A number or agent
             *     you cannot use answers 200 with `success: false`.
             */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Child user not found."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    detachPhoneNumber: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * @description ID of the phone number to detach.
                     * @example 23
                     */
                    phone_number_id: number;
                    /**
                     * @description Reseller accounts only: the client to act on. Omit it to act on your own account.
                     * @example 1234
                     */
                    user_id?: number;
                };
            };
        };
        responses: {
            /** @description Phone number detached. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "phone_number_id": 23,
                     *       "message": "Phone Number +15551234567 Detached Successfully."
                     *     }
                     */
                    "application/json": {
                        phone_number_id?: number;
                        message?: string;
                    };
                };
            };
            /** @description The request body is missing a required field, or the id is not an integer. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "Missing required fields: phone_number_id."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description Your key cannot change phone numbers, a `user_id` was sent by a key
             *     that is not a reseller admin, or the named client's account is
             *     currently unavailable.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Access denied. Only reseller accounts can use this endpoint."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The `user_id` did not name one of your clients. A number you
             *     cannot use answers 200 with `success: false`.
             */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Child user not found."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    importPhoneNumber: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "provider": "ringcentral",
                 *       "phone_number": "+12025550123",
                 *       "name": "Front desk",
                 *       "agent_id": 123,
                 *       "ringcentral": {
                 *         "authorization_id": "803000000001",
                 *         "password": "YOUR_SIP_PASSWORD",
                 *         "outbound_proxy": "sip60.ringcentral.com:5090"
                 *       }
                 *     }
                 */
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description Who the number is with. Use `sip` for any provider that has no name of its own here.
                     * @enum {string}
                     */
                    provider: "twilio" | "exotel" | "ringcentral" | "voicelink" | "vobiz" | "sip";
                    /**
                     * @description The number as `+`, country code and number, with no spaces.
                     * @example +12025550123
                     */
                    phone_number: string;
                    /** @description Your own name for the number. The number itself is used when you leave it out. */
                    name?: string;
                    /** @description The agent that answers the number. Leave it out to attach one later with `/phone_number/attach`. */
                    agent_id?: number;
                    /** @description Send this when `provider` is `twilio`. */
                    twilio?: {
                        /** @description Account SID, from the Twilio Console dashboard. */
                        account_sid: string;
                        /**
                         * Format: password
                         * @description Auth Token, from the same page as the Account SID.
                         */
                        auth_token: string;
                    };
                    /** @description Send this when `provider` is `exotel`. */
                    exotel?: {
                        /** @description Account SID, from API Credentials in Exotel. */
                        account_sid: string;
                        /**
                         * Format: password
                         * @description API key, from API Credentials in Exotel.
                         */
                        api_key: string;
                        /**
                         * Format: password
                         * @description API token, from API Credentials in Exotel.
                         */
                        api_token: string;
                        /**
                         * @description The API subdomain shown in API Credentials.
                         * @enum {string}
                         */
                        subdomain: "api.exotel.com" | "api.in.exotel.com";
                        /** @description The ID of the call flow you attached to the number. */
                        app_id: string;
                    };
                    /** @description Send this when `provider` is `ringcentral`. */
                    ringcentral?: {
                        /**
                         * @description Authorization ID of the device. It is not the phone number or the extension.
                         * @example 803000000001
                         */
                        authorization_id: string;
                        /**
                         * Format: password
                         * @description SIP password from the same page. It is not your RingCentral login password.
                         */
                        password: string;
                        /**
                         * @description Outbound proxy for your region, as `host:port`.
                         * @example sip60.ringcentral.com:5090
                         */
                        outbound_proxy: string;
                    };
                    /** @description Voicelink needs no details, so you can leave this out. */
                    voicelink?: Record<string, never>;
                    /** @description Send this when `provider` is `vobiz`. */
                    vobiz?: {
                        /** @description Auth ID, from the Vobiz console dashboard. */
                        auth_id: string;
                        /**
                         * Format: password
                         * @description Auth Token, from the same page as the Auth ID.
                         */
                        auth_token: string;
                        /**
                         * @description Send true to take over a number that another app or trunk in your Vobiz account uses today.
                         * @default false
                         */
                        move?: boolean;
                    };
                    /** @description Send this when `provider` is `sip`. */
                    sip?: {
                        /**
                         * @description Host name or IP address of the SIP trunk.
                         * @example sip.yourprovider.com
                         */
                        host: string;
                        /**
                         * @description Port of the SIP trunk.
                         * @default 5060
                         */
                        port?: number;
                        /** @description Username, if the trunk needs one. */
                        username?: string;
                        /**
                         * Format: password
                         * @description Password, if the trunk needs one.
                         */
                        password?: string;
                        /** @description Your own name for the trunk. The name of the number is used when you leave it out. */
                        trunk_name?: string;
                        /** @description Digits your provider wants in front of every number dialed. */
                        dial_prefix?: string;
                        /** @description Send true to remove the country code from each number dialed. When you leave it out and set a `dial_prefix`, the country code is removed, so send false to keep it. */
                        strip_country_code?: boolean;
                        /**
                         * @description Send true to remove the leading `+` from each number dialed.
                         * @default false
                         */
                        strip_plus?: boolean;
                    };
                };
            };
        };
        responses: {
            /**
             * @description The number is imported. If the agent could not be attached,
             *     `agent_id` is null and `message` says why.
             */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "message": "Number added successfully",
                     *       "id": 3360,
                     *       "provider": "ringcentral",
                     *       "phone_number": "+12025550123",
                     *       "name": "Front desk",
                     *       "agent_id": 123
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        message?: string;
                        /** @description ID of the number. Use it with `/phone_number/attach`. */
                        id?: number;
                        provider?: string;
                        phone_number?: string;
                        name?: string;
                        /** @description The agent that answers the number, or null. */
                        agent_id?: number | null;
                    };
                };
            };
            /**
             * @description Nothing was imported. `code` says why:
             *
             *     - `missing_fields`, `unknown_fields`, `invalid_field`: `error_description` names each field, such as `ringcentral.password`.
             *     - `unknown_provider`, `invalid_phone_number`, `invalid_agent`: that value is wrong.
             *     - `import_refused`: the provider did not accept the details.
             *     - `number_needs_move`: another app or trunk in your Vobiz account uses this number. Send `vobiz.move` as true to move it.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "Missing required fields: ringcentral.password, ringcentral.outbound_proxy",
                     *       "code": "missing_fields",
                     *       "request_id": "req_5c2f8a4d7e19"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description `feature_not_enabled`: this provider needs SIP trunking, and it isn't
             *     turned on for this account. Any other `forbidden` reply means this
             *     key can't change phone numbers, or can't act for the client in `user_id`.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Importing a SIP number needs SIP trunking, and it isn't turned on for this account.",
                     *       "code": "feature_not_enabled",
                     *       "request_id": "req_5c2f8a4d7e19"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description `number_already_added`: this number is already in an account here. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "conflict",
                     *       "error_description": "+12025550123 is already added to an account here.",
                     *       "code": "number_already_added",
                     *       "request_id": "req_5c2f8a4d7e19"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description `import_unavailable`: we or the provider could not finish right now. The number was not added. Try again in a few minutes. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "service_unavailable",
                     *       "error_description": "We couldn't import this number right now. Try again in a few minutes.",
                     *       "code": "import_unavailable",
                     *       "request_id": "req_5c2f8a4d7e19"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    importTwilioNumber: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description Phone number in E.164 format (starting with `+`).
                     * @example +12025550123
                     */
                    phone_number: string;
                    /** @description Your Twilio account SID. */
                    account_sid: string;
                    /** @description Your Twilio auth token. */
                    account_token: string;
                    /** @description Optional friendly name for the imported number. */
                    name?: string;
                };
            };
        };
        responses: {
            /** @description Twilio number imported. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "message": "Number added successfully",
                     *       "id": 3360
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        message?: string;
                        /** @description ID of the newly imported phone number record. Use this with `/phone_number/attach`. */
                        id?: number;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            403: components["responses"]["ClientForbidden"];
        };
    };
    importExotelNumber: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description Exotel phone number in E.164 format.
                     * @example +919876543210
                     */
                    exotel_phone_number: string;
                    /** @description Your Exotel API key. */
                    exotel_api_key: string;
                    /** @description Your Exotel API token. */
                    exotel_api_token: string;
                    /** @description Your Exotel API subdomain, `api.exotel.com` or `api.in.exotel.com`. */
                    exotel_subdomain: string;
                    /** @description Your Exotel account SID. */
                    exotel_account_sid: string;
                    /** @description The Exotel App ID configured for the bot. */
                    exotel_app_id: string;
                    /** @description Optional friendly name for the imported number. */
                    name?: string;
                };
            };
        };
        responses: {
            /** @description Exotel number imported. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "message": "Number added successfully",
                     *       "id": 3360
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        message?: string;
                        /** @description ID of the newly imported phone number record. Use this with `/phone_number/attach`. */
                        id?: number;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            403: components["responses"]["ClientForbidden"];
        };
    };
    importSipTrunk: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /**
                     * @description Phone number in E.164 format (starting with `+`).
                     * @example +12025550123
                     */
                    phone_number: string;
                    /**
                     * @description SIP server hostname or IP.
                     * @example sip.yourprovider.com
                     */
                    sip_host: string;
                    /** @description Name for this SIP trunk (must be unique within your account). */
                    sip_trunk_name: string;
                    /** @description Optional friendly name for the imported number. */
                    name?: string;
                    /**
                     * @description SIP server port.
                     * @default 5060
                     */
                    sip_port?: number;
                    /** @description SIP authentication username. For RingCentral, send the Authorization ID, not the phone number. Required for RingCentral. */
                    sip_username?: string;
                    /**
                     * Format: password
                     * @description SIP authentication password. Required for RingCentral.
                     */
                    sip_password?: string;
                    /**
                     * @description RingCentral only, and required there. The outbound proxy from your device's SIP settings, as `host:port`.
                     * @example sip60.ringcentral.com:5090
                     */
                    sip_outbound_proxy?: string;
                    /** @description Digits added in front of every number dialed through this trunk. See `sip_strip_country_code` for how it combines with the country code. */
                    sip_dial_prefix?: string;
                    /** @description When true, the country code is removed from every number dialed through this trunk. When omitted and `sip_dial_prefix` is set, the country code is removed, so send `false` to keep it. */
                    sip_strip_country_code?: boolean;
                    /** @description When true, strips the leading `+` from the dialed number. */
                    sip_strip_plus?: boolean;
                };
            };
        };
        responses: {
            /** @description SIP trunk imported. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "message": "SIP trunk registered successfully",
                     *       "id": 3360
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        message?: string;
                        /** @description ID of the newly imported phone number record. Use this with `/phone_number/attach`. */
                        id?: number;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            /**
             * @description The request is refused for one of two reasons.
             *
             *     - SIP trunking is not turned on at the admin level, neither for the
             *       account importing nor for the named client when `user_id` is sent.
             *       A view-only account counts as off. The error is `forbidden`.
             *     - A `user_id` was sent by a key that is not a reseller admin, or the
             *       named client's account is currently unavailable.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Importing a SIP number needs SIP trunking, and it isn't turned on for this account."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    listLLMProviders: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description LLM providers. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "llms": [
                     *         {
                     *           "id": 40,
                     *           "name": "gpt-4.1-mini",
                     *           "provider_name": "openai",
                     *           "is_premium": false,
                     *           "service_type": "LLM",
                     *           "is_active": true
                     *         },
                     *         {
                     *           "id": 8,
                     *           "name": "gemini-2.5-flash",
                     *           "provider_name": "google",
                     *           "is_premium": false,
                     *           "service_type": "LLM",
                     *           "is_active": true
                     *         }
                     *       ],
                     *       "total": 13
                     *     }
                     */
                    "application/json": {
                        llms?: components["schemas"]["Provider"][];
                        total?: number;
                    };
                };
            };
        };
    };
    listVoices: {
        parameters: {
            query?: {
                /**
                 * @description Provider to list voices from. Omit to list every voice your organization can use.
                 *     `featured` lists OmniDimension voices. A provider your organization cannot use
                 *     returns a 400; `listTTSProviders` shows the enabled ones.
                 */
                provider?: "featured" | "cartesia" | "deepgram" | "google" | "rime" | "playht" | "hume" | "inworld" | "sarvam" | "smallest";
                /** @description Substring match against voice name or description. Cartesia only. */
                search?: string;
                /** @description ISO language code (e.g. `en`, `hi`, `es`). Cartesia only. */
                language?: string;
                /** @description Accent label (e.g. `american`, `british`). Cartesia only. */
                accent?: string;
                /** @description Filter voices by gender. Cartesia only. */
                gender?: "male" | "female";
                /** @description 1-indexed page number. */
                page?: number;
                /** @description Voices per page. Capped at 100. */
                page_size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Voices and filter metadata. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "voices": [
                     *         {
                     *           "id": 8079,
                     *           "name": "b521b304-7672-4cf9-9a34-b4eb1df1bde0",
                     *           "display_name": "Aadya",
                     *           "service": "cartesia",
                     *           "sample_url": "https://backend.omnidim.io/web/content/bot.voice/8079/sample_audio",
                     *           "tags": []
                     *         },
                     *         {
                     *           "id": 8085,
                     *           "name": "bfa64e07-6cd9-4865-a5a9-cdcb09714b83",
                     *           "display_name": "Wren",
                     *           "service": "cartesia",
                     *           "sample_url": "https://backend.omnidim.io/web/content/bot.voice/8085/sample_audio",
                     *           "tags": []
                     *         }
                     *       ],
                     *       "total": 2,
                     *       "page": 1,
                     *       "page_size": 2,
                     *       "filters_applied": {
                     *         "provider": "featured",
                     *         "search": null,
                     *         "language": null,
                     *         "accent": null,
                     *         "gender": null
                     *       }
                     *     }
                     */
                    "application/json": {
                        voices?: components["schemas"]["Voice"][];
                        total?: number;
                        page?: number;
                        page_size?: number;
                        /** @description Echoes the filter parameters the request applied. `null` for any filter that wasn't sent. */
                        filters_applied?: {
                            provider?: string | null;
                            search?: string | null;
                            language?: string | null;
                            accent?: string | null;
                            gender?: string | null;
                        };
                    };
                };
            };
        };
    };
    listSTTProviders: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description STT providers. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "stt": [
                     *         {
                     *           "id": 2,
                     *           "name": "deepgram_stream",
                     *           "provider_name": false,
                     *           "is_premium": false,
                     *           "service_type": "STT",
                     *           "is_active": true
                     *         },
                     *         {
                     *           "id": 49,
                     *           "name": "Soniox",
                     *           "provider_name": false,
                     *           "is_premium": false,
                     *           "service_type": "STT",
                     *           "is_active": true
                     *         }
                     *       ],
                     *       "total": 4
                     *     }
                     */
                    "application/json": {
                        stt?: components["schemas"]["Provider"][];
                        total?: number;
                    };
                };
            };
        };
    };
    listTTSProviders: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description TTS providers. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "tts": [
                     *         {
                     *           "id": 32,
                     *           "name": "cartesia",
                     *           "provider_name": false,
                     *           "is_premium": false,
                     *           "service_type": "TTS",
                     *           "is_active": true
                     *         },
                     *         {
                     *           "id": 30,
                     *           "name": "google",
                     *           "provider_name": false,
                     *           "is_premium": false,
                     *           "service_type": "TTS",
                     *           "is_active": true
                     *         }
                     *       ],
                     *       "total": 4
                     *     }
                     */
                    "application/json": {
                        tts?: components["schemas"]["Provider"][];
                        total?: number;
                    };
                };
            };
        };
    };
    listPhoneNumberProviders: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The providers. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "providers": [
                     *         {
                     *           "provider": "ringcentral",
                     *           "name": "RingCentral",
                     *           "description": "A RingCentral device with its own number. Your agent takes over the device. The import waits for RingCentral to accept the details, which can take a minute.",
                     *           "available": true,
                     *           "setup_steps": [
                     *             "In the RingCentral Admin Portal, open Phone System, then Phones & Devices, and open the device.",
                     *             "Choose Set up manually using SIP.",
                     *             "Pick the outbound proxy for your region and copy the details from that page."
                     *           ],
                     *           "guide_url": "https://docs.omnidim.io/docs/telephony/sip-ringcentral",
                     *           "fields": [
                     *             {
                     *               "name": "authorization_id",
                     *               "type": "string",
                     *               "required": true,
                     *               "secret": false,
                     *               "description": "Authorization ID of the device. It is not the phone number or the extension.",
                     *               "example": "803000000001"
                     *             },
                     *             {
                     *               "name": "password",
                     *               "type": "string",
                     *               "required": true,
                     *               "secret": true,
                     *               "description": "SIP password from the same page. It is not your RingCentral login password."
                     *             },
                     *             {
                     *               "name": "outbound_proxy",
                     *               "type": "string",
                     *               "required": true,
                     *               "secret": false,
                     *               "description": "Outbound proxy for your region, as host:port.",
                     *               "example": "sip60.ringcentral.com:5090"
                     *             }
                     *           ]
                     *         }
                     *       ],
                     *       "total": 6
                     *     }
                     */
                    "application/json": {
                        providers?: components["schemas"]["PhoneNumberProvider"][];
                        total?: number;
                    };
                };
            };
            401: components["responses"]["ApiUnauthorized"];
        };
    };
    listAllProviders: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Comprehensive providers list. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "services": {
                     *         "LLM": [
                     *           {
                     *             "id": 10,
                     *             "name": "gemini-2.5-flash-lite",
                     *             "display_name": "gemini-2.5-flash-lite",
                     *             "service_type": "LLM"
                     *           },
                     *           {
                     *             "id": 12,
                     *             "name": "gpt-4o-mini",
                     *             "display_name": "gpt-4o-mini",
                     *             "service_type": "LLM"
                     *           },
                     *           {
                     *             "id": 40,
                     *             "name": "gpt-4.1-mini",
                     *             "display_name": "gpt-4.1-mini",
                     *             "service_type": "LLM"
                     *           }
                     *         ],
                     *         "TTS": [
                     *           {
                     *             "id": 30,
                     *             "name": "google",
                     *             "display_name": "google",
                     *             "service_type": "TTS"
                     *           },
                     *           {
                     *             "id": 32,
                     *             "name": "cartesia",
                     *             "display_name": "cartesia",
                     *             "service_type": "TTS"
                     *           },
                     *           {
                     *             "id": 37,
                     *             "name": "sarvam",
                     *             "display_name": "sarvam",
                     *             "service_type": "TTS"
                     *           }
                     *         ],
                     *         "STT": [
                     *           {
                     *             "id": 2,
                     *             "name": "deepgram_stream",
                     *             "display_name": "deepgram_stream",
                     *             "service_type": "STT"
                     *           },
                     *           {
                     *             "id": 4,
                     *             "name": "Sarvam",
                     *             "display_name": "Sarvam",
                     *             "service_type": "STT"
                     *           },
                     *           {
                     *             "id": 49,
                     *             "name": "Soniox",
                     *             "display_name": "Soniox",
                     *             "service_type": "STT"
                     *           }
                     *         ]
                     *       },
                     *       "voices": [
                     *         {
                     *           "id": 8079,
                     *           "name": "b521b304-7672-4cf9-9a34-b4eb1df1bde0",
                     *           "display_name": "Aadya",
                     *           "service": "cartesia",
                     *           "sample_url": "https://backend.omnidim.io/web/content/bot.voice/8079/sample_audio"
                     *         },
                     *         {
                     *           "id": 8085,
                     *           "name": "bfa64e07-6cd9-4865-a5a9-cdcb09714b83",
                     *           "display_name": "Wren",
                     *           "service": "cartesia",
                     *           "sample_url": "https://backend.omnidim.io/web/content/bot.voice/8085/sample_audio"
                     *         }
                     *       ],
                     *       "total_services": 10,
                     *       "total_voices": 2
                     *     }
                     */
                    "application/json": unknown;
                };
            };
        };
    };
    getVoice: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Numeric id of the voice, as returned in the `id` field of the voices list. */
                voice_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Voice details. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "id": 8079,
                     *       "name": "b521b304-7672-4cf9-9a34-b4eb1df1bde0",
                     *       "display_name": "Aadya",
                     *       "service": "cartesia",
                     *       "sample_url": "https://backend.omnidim.io/web/content/bot.voice/8079/sample_audio"
                     *     }
                     */
                    "application/json": components["schemas"]["VoiceDetail"];
                };
            };
            /** @description No voice with that ID. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @example Voice not found */
                        error?: string;
                    };
                };
            };
        };
    };
    listChildOrganizations: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description List of organizations. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        reseller_organization?: {
                            id?: number;
                            name?: string;
                            concurrent_call_limit?: number;
                        };
                        organizations?: {
                            id?: number;
                            name?: string;
                            cost_per_min?: number;
                            org_balance?: number;
                            reseller_org_balance_currency_symbol?: string;
                            concurrent_call_limit?: number;
                            org_user_currency_symbol?: string;
                            timezone?: string;
                            /** Format: date-time */
                            created_date?: string;
                            total_users?: number;
                            users?: {
                                id?: number;
                                name?: string;
                                /** Format: email */
                                email?: string;
                                phone?: string;
                                /** Format: date-time */
                                login_date?: string | null;
                                is_active?: boolean;
                                /** Format: date */
                                expiry_date?: string | null;
                                /** @description Access role of this user: `owner` or `manager`. */
                                access_level?: string;
                                dashboard_menu_access?: components["schemas"]["ResellerDashboardMenuAccess"];
                                /** @description The user's active API keys, without secrets. `id` is `0` for the default key the account got at signup. */
                                api_keys?: {
                                    id?: number;
                                    name?: string;
                                }[];
                            }[];
                        }[];
                        total_organizations?: number;
                        total_users_across_orgs?: number;
                        reseller_access_control?: {
                            dashboard_menu_access?: components["schemas"]["ResellerDashboardMenuAccess"];
                        };
                    };
                };
            };
        };
    };
    addUser: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "Demo User",
                 *       "email": "demo@example.com",
                 *       "phone": "+15551234567",
                 *       "password": "SecurePass123!",
                 *       "welcome_minutes_to_credit": 50,
                 *       "cost_per_min": 0.2,
                 *       "concurrent_call_limit": 2,
                 *       "expiry_date": "2026-12-31",
                 *       "user_currency": "USD"
                 *     }
                 */
                "application/json": {
                    /** @description Full name of the new user. */
                    name: string;
                    /**
                     * Format: email
                     * @description Email address. Also used as the login.
                     */
                    email: string;
                    /**
                     * @description Phone number including country code (e.g. `+15551234567`).
                     * @example +15551234567
                     */
                    phone: string;
                    /**
                     * Format: password
                     * @description Account password for the new user.
                     */
                    password: string;
                    /** @description Minutes to credit to the new account on signup. */
                    welcome_minutes_to_credit?: number;
                    /**
                     * @description Cost per minute charged to this user (e.g. `0.20`). Must be at least the reseller's premium model rate.
                     * @example 0.2
                     */
                    cost_per_min?: number;
                    /** @description Maximum number of concurrent calls allowed for this account. */
                    concurrent_call_limit?: number;
                    /**
                     * Format: date
                     * @description Account expiry date in `YYYY-MM-DD` format (e.g. `2026-12-31`).
                     */
                    expiry_date?: string;
                    /**
                     * @description ISO 4217 currency code for the account (e.g. `USD`, `INR`). Defaults to the reseller's currency.
                     * @example USD
                     */
                    user_currency?: string;
                    /**
                     * @description Percent added to your own telephony price for this client, from 0 to 300.
                     *     It sets the client's outbound and inbound telephony markup to this figure.
                     *     Leave it out and the client follows the markups you set for every client.
                     *     A bad value returns `400` and no client is created.
                     * @example 20
                     */
                    telephony_markup_percent?: number;
                };
            };
        };
        responses: {
            /** @description User created. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        message?: string;
                        user_id?: number;
                        organization_id?: number;
                        organization_name?: string;
                        organization_balance?: number;
                        cost_per_min?: number;
                    };
                };
            };
        };
    };
    listResellerMarkups: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Your markups. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        markups?: components["schemas"]["ResellerMarkup"][];
                        your_prices?: components["schemas"]["ResellerOwnPrices"];
                    };
                };
            };
            403: components["responses"]["ResellerMarkupForbidden"];
        };
    };
    setResellerMarkup: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "product": "telephony_outbound",
                 *       "percent": 20,
                 *       "organization_id": 9012
                 *     }
                 */
                "application/json": {
                    product: components["schemas"]["ResellerMarkupProduct"];
                    /**
                     * @description Percent added to your price, from 0 to 300. Booleans and strings are refused.
                     * @example 20
                     */
                    percent: number;
                    /**
                     * @description The client the markup covers. Leave it out to cover every client.
                     * @example 9012
                     */
                    organization_id?: number;
                };
            };
        };
        responses: {
            /** @description The markup as saved. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        markup?: components["schemas"]["ResellerMarkup"];
                    };
                };
            };
            /** @description The body, the product or the percent is not valid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
            403: components["responses"]["ResellerMarkupForbidden"];
            /** @description Two requests saved the same markup at the same moment. Send the request again. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
        };
    };
    removeResellerMarkup: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "id": 42
                 *     }
                 */
                "application/json": {
                    /**
                     * @description The `id` of the markup, from the list.
                     * @example 42
                     */
                    id: number;
                };
            };
        };
        responses: {
            /** @description The markup is removed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        id?: number;
                    };
                };
            };
            403: components["responses"]["ResellerMarkupForbidden"];
            /** @description The `id` is not one of your markups. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        error?: string;
                        error_description?: string;
                    };
                };
            };
        };
    };
    setUserAccessControl: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "user_id": 1234,
                 *       "dashboard_menu_access": {
                 *         "is_bots_menu_access": true,
                 *         "is_call_logs_menu_access": true,
                 *         "is_phone_number_access": false
                 *       }
                 *     }
                 */
                "application/json": {
                    /** @description ID of the child user to update. */
                    user_id: number;
                    /**
                     * @description Flags to update. Only pass the flags you want to
                     *     change. Others are left untouched. Flags outside
                     *     your reseller's permissions are silently dropped.
                     */
                    dashboard_menu_access: components["schemas"]["ResellerDashboardMenuAccess"];
                };
            };
        };
        responses: {
            /** @description Access control updated. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        message?: string;
                        /** @description The flags that were actually applied (after the reseller-scope filter). */
                        updated_flags?: components["schemas"]["ResellerDashboardMenuAccess"];
                    };
                };
            };
        };
    };
    getResellerIdentity: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The current brand and email server state. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "can_use_brand_identity": true,
                     *       "can_use_custom_smtp": true,
                     *       "has_identity": true,
                     *       "identity": {
                     *         "platform_name": "Acme Voice",
                     *         "company_name": "Acme Ltd",
                     *         "logo_url": "https://acme.example/logo.png",
                     *         "primary_color": "#1976d2",
                     *         "real_email": "hello@acme.example"
                     *       },
                     *       "smtp": {
                     *         "configured": true,
                     *         "active": true,
                     *         "host": "smtp.acme.example",
                     *         "port": 587,
                     *         "username": "mailer@acme.example",
                     *         "encryption": "starttls",
                     *         "from_email": "hello@acme.example"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["ResellerIdentityState"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The key's user is not the owner or an admin of the organization. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Only an account owner or admin can change brand settings."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "Something went wrong. Please try again."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    saveResellerIdentity: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "platform_name": "Acme Voice",
                 *       "company_name": "Acme Ltd",
                 *       "primary_color": "#1976d2",
                 *       "real_email": "hello@acme.example"
                 *     }
                 */
                "application/json": {
                    /** @description Brand name. Your clients' emails show it and their verification calls speak it. Plain text. */
                    platform_name?: string;
                    /** @description Company name. Plain text. */
                    company_name?: string;
                    /** @description Public URL of your logo. */
                    logo_url?: string;
                    /** @description Brand colour as a hex value, for example `#1976d2`. */
                    primary_color?: string;
                    /**
                     * Format: email
                     * @description Sender and reply-to address on your clients' emails.
                     */
                    real_email?: string;
                };
            };
        };
        responses: {
            /** @description The brand was saved. The body is the full brand state. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "can_use_brand_identity": true,
                     *       "can_use_custom_smtp": true,
                     *       "has_identity": true,
                     *       "identity": {
                     *         "platform_name": "Acme Voice",
                     *         "company_name": "Acme Ltd",
                     *         "logo_url": "",
                     *         "primary_color": "#1976d2",
                     *         "real_email": "hello@acme.example"
                     *       },
                     *       "smtp": {
                     *         "configured": false,
                     *         "active": false
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["ResellerIdentityState"];
                };
            };
            /** @description A field failed validation. `error_description` names it. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "Primary color must be a hex value like"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description The key's user is not the owner or an admin of the organization,
             *     or the account cannot hold a brand.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Brand settings are not available for your account."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "Something went wrong. Please try again."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    saveResellerIdentitySmtp: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "host": "smtp.acme.example",
                 *       "port": 587,
                 *       "username": "mailer@acme.example",
                 *       "password": "app-password",
                 *       "encryption": "starttls",
                 *       "from_email": "hello@acme.example"
                 *     }
                 */
                "application/json": components["schemas"]["ResellerIdentitySmtpInput"];
            };
        };
        responses: {
            /** @description The server was saved and is in use. The body is the full brand state. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "can_use_brand_identity": true,
                     *       "can_use_custom_smtp": true,
                     *       "has_identity": true,
                     *       "identity": {
                     *         "platform_name": "Acme Voice",
                     *         "company_name": "Acme Ltd",
                     *         "real_email": "hello@acme.example"
                     *       },
                     *       "smtp": {
                     *         "configured": true,
                     *         "active": true,
                     *         "host": "smtp.acme.example",
                     *         "port": 587,
                     *         "username": "mailer@acme.example",
                     *         "encryption": "starttls",
                     *         "from_email": "hello@acme.example"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["ResellerIdentityState"];
                };
            };
            /**
             * @description No brand is saved yet, a field is missing or invalid, or the
             *     login to the server failed. `error_description` gives the reason.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "Save your brand before connecting an email server."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description The key's user is not the owner or an admin of the organization,
             *     or the account cannot hold a brand or use a custom email server.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Brand settings are not available for your account."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "Something went wrong. Please try again."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    testResellerIdentitySmtp: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "host": "smtp.acme.example",
                 *       "port": 587,
                 *       "username": "mailer@acme.example",
                 *       "encryption": "starttls"
                 *     }
                 */
                "application/json": components["schemas"]["ResellerIdentitySmtpInput"];
            };
        };
        responses: {
            /** @description The login worked. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                    };
                };
            };
            /**
             * @description No brand is saved yet, a field is missing, or the login failed.
             *     `error_description` gives the reason.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "SMTP host is required."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description The key's user is not the owner or an admin of the organization,
             *     or the account cannot hold a brand or use a custom email server.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Brand settings are not available for your account."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "Something went wrong. Please try again."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    disableResellerIdentitySmtp: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Custom email server turned off. The body is the full brand state. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "can_use_brand_identity": true,
                     *       "can_use_custom_smtp": true,
                     *       "has_identity": true,
                     *       "identity": {
                     *         "platform_name": "Acme Voice",
                     *         "company_name": "Acme Ltd"
                     *       },
                     *       "smtp": {
                     *         "configured": true,
                     *         "active": false,
                     *         "host": "smtp.acme.example",
                     *         "port": 587,
                     *         "username": "mailer@acme.example",
                     *         "encryption": "starttls",
                     *         "from_email": "hello@acme.example"
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["ResellerIdentityState"];
                };
            };
            /** @description No brand is saved yet. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "Save your brand before connecting an email server."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description The key's user is not the owner or an admin of the organization,
             *     or the account cannot hold a brand or use a custom email server.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Brand settings are not available for your account."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "Something went wrong. Please try again."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    setClientAccess: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "blocked": true,
                 *       "organization_id": 5678,
                 *       "detach_numbers": true
                 *     }
                 */
                "application/json": {
                    /** @description `true` blocks, `false` restores. Must be a JSON boolean. */
                    blocked: boolean;
                    /** @description The client user to block or restore. Send this or `organization_id`, not both. */
                    user_id?: number;
                    /** @description The client organization whose users are all blocked or restored. Send this or `user_id`, not both. */
                    organization_id?: number;
                    /**
                     * @description Also detach the organization's numbers from their agents.
                     *     Only with `organization_id` and `blocked: true`.
                     * @default false
                     */
                    detach_numbers?: boolean;
                };
            };
        };
        responses: {
            /** @description Access changed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "blocked": true,
                     *       "user_ids": [
                     *         1234,
                     *         1235
                     *       ],
                     *       "detached_numbers": {
                     *         "91": {
                     *           "agent_id": 412,
                     *           "sms_enabled": false
                     *         }
                     *       },
                     *       "message": "Client access blocked."
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        /** @description The state you asked for. */
                        blocked?: boolean;
                        /** @description The users whose access changed. Users that were left as they were are not listed. */
                        user_ids?: number[];
                        /**
                         * @description Numbers detached from their agents, keyed by number id.
                         *     Empty unless `detach_numbers` was true. Use it to attach
                         *     the numbers again: `agent_id` as the inbound agent and,
                         *     when present, `outbound_agent_id` with `direction: "outbound"`.
                         */
                        detached_numbers?: {
                            [key: string]: {
                                /** @description The inbound agent, or `false` if the number had none. */
                                agent_id?: number | boolean;
                                sms_enabled?: boolean;
                                /**
                                 * @description The outbound agent. Present only when the number had one;
                                 *     attach it again with `direction: "outbound"`.
                                 */
                                outbound_agent_id?: number;
                            };
                        };
                        message?: string;
                    };
                };
            };
            /** @description The body is not valid. `error_description` says what to fix. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "Send user_id or organization_id, not both."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description The key is not a reseller's, or you tried to block the owner of
             *     a client organization by `user_id`.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "This user owns the client organization. Block the organization instead."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The user or organization is not one of your clients. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "User not found."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description You tried to restore a user you did not block. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "conflict",
                     *       "error_description": "This user was not blocked by you. Their organization admin can restore them."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    getResellerUsage: {
        parameters: {
            query?: {
                /** @description A calendar month, as `YYYY-MM`. */
                month?: string;
                /** @description First day of a custom range, as `YYYY-MM-DD`. Send with `date_to`. */
                date_from?: string;
                /** @description Last day of a custom range, as `YYYY-MM-DD`. Send with `date_from`. */
                date_to?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Usage and margin across your clients for the period. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "reseller_organization_id": 1234,
                     *       "date_from": "2026-09-01",
                     *       "date_to": "2026-09-30",
                     *       "timezone": "Asia/Kolkata",
                     *       "currency": "USD",
                     *       "totals": {
                     *         "clients": 2,
                     *         "active_clients": 1,
                     *         "total_minutes": 412.5,
                     *         "total_calls": 380,
                     *         "total_consumption": 61.88,
                     *         "total_purchases": 3,
                     *         "total_revenue": 100,
                     *         "total_wholesale_cost": 70,
                     *         "total_realized_margin": 30,
                     *         "margin_pct": 30
                     *       },
                     *       "pool": {
                     *         "balance": 250,
                     *         "wholesale_charged": 70,
                     *         "burn_per_day": 2.33,
                     *         "burn_window_days": 30,
                     *         "runway_days": 107.3
                     *       },
                     *       "business": {
                     *         "mrr": 50,
                     *         "mrr_wholesale": 35,
                     *         "mrr_profit": 15,
                     *         "active_subscriptions": 1,
                     *         "top_client": {
                     *           "organization_id": 5678,
                     *           "name": "Demo Client",
                     *           "realized_margin": 30,
                     *           "share_pct": 100
                     *         },
                     *         "previous_period_realized_margin": 24,
                     *         "realized_margin_change_pct": 25
                     *       },
                     *       "clients": [
                     *         {
                     *           "organization_id": 5678,
                     *           "name": "Demo Client",
                     *           "minutes": 412.5,
                     *           "calls": 380,
                     *           "consumption": 61.88,
                     *           "purchases": 3,
                     *           "numbers_spend": 3,
                     *           "channels_spend": 0,
                     *           "realized_margin": 30,
                     *           "balance": 38.12,
                     *           "runway_days": 18.5
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        reseller_organization_id?: number;
                        /** Format: date */
                        date_from?: string;
                        /** Format: date */
                        date_to?: string;
                        /** @description The timezone the days are counted in. */
                        timezone?: string;
                        /** @description Always `USD`. */
                        currency?: string;
                        totals?: {
                            /** @description Your direct clients today. */
                            clients?: number;
                            /** @description Clients with any usage, spend or margin in the period. */
                            active_clients?: number;
                            total_minutes?: number;
                            total_calls?: number;
                            /** @description What your clients spent on calls and call features, at the rates you set. */
                            total_consumption?: number;
                            /** @description What your clients spent on phone numbers and channels. */
                            total_purchases?: number;
                            /** @description What your clients paid you for credit. */
                            total_revenue?: number;
                            /** @description What that credit cost you. */
                            total_wholesale_cost?: number;
                            /** @description Revenue minus wholesale cost. */
                            total_realized_margin?: number;
                            /** @description Realized margin as a percent of revenue. */
                            margin_pct?: number;
                        };
                        /** @description Your own balance and how fast client sales draw it down. */
                        pool?: {
                            balance?: number;
                            /** @description Wholesale cost of the credit you sold in the period. */
                            wholesale_charged?: number;
                            /** @description Average wholesale cost per day over the last `burn_window_days`. */
                            burn_per_day?: number;
                            burn_window_days?: number;
                            /** @description Days your balance lasts at that rate. `null` when nothing is drawing it down. */
                            runway_days?: number | null;
                        };
                        business?: {
                            /** @description Monthly revenue from your clients' active plan subscriptions. */
                            mrr?: number;
                            mrr_wholesale?: number;
                            mrr_profit?: number;
                            active_subscriptions?: number;
                            /** @description The client that earned you the most in the period. `null` when no client made a profit. */
                            top_client?: {
                                organization_id?: number;
                                name?: string;
                                realized_margin?: number;
                                /** @description Its share of your total realized margin. */
                                share_pct?: number;
                            } | null;
                            /** @description Realized margin in the period of the same length just before this one. */
                            previous_period_realized_margin?: number;
                            /** @description Change against that period. `null` when the previous period made no profit. */
                            realized_margin_change_pct?: number | null;
                        };
                        clients?: {
                            organization_id?: number;
                            name?: string;
                            minutes?: number;
                            calls?: number;
                            consumption?: number;
                            purchases?: number;
                            numbers_spend?: number;
                            channels_spend?: number;
                            realized_margin?: number;
                            /** @description The client's balance now. */
                            balance?: number;
                            /** @description Days the client's balance lasts at its last 30 days of usage. `null` when it is not using any. */
                            runway_days?: number | null;
                        }[];
                    };
                };
            };
            /** @description The period is not a valid month or day range, or spans more than 366 days. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "Pass month as YYYY-MM, or date_from and date_to as YYYY-MM-DD. A range can span at most 366 days.",
                     *       "code": "invalid_request",
                     *       "request_id": "req_5d9a1f3e8b02"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The key is not a reseller's, or not the owner or an admin. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    getResellerClientUsage: {
        parameters: {
            query?: {
                /** @description A calendar month, as `YYYY-MM`. */
                month?: string;
                /** @description First day of a custom range, as `YYYY-MM-DD`. Send with `date_to`. */
                date_from?: string;
                /** @description Last day of a custom range, as `YYYY-MM-DD`. Send with `date_from`. */
                date_to?: string;
            };
            header?: never;
            path: {
                /** @description The client organization, as listed by `GET /reseller/organizations`. */
                organization_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The client's usage and your margin on it for the period. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "organization_id": 5678,
                     *       "name": "Demo Client",
                     *       "date_from": "2026-09-01",
                     *       "date_to": "2026-09-30",
                     *       "timezone": "Asia/Kolkata",
                     *       "currency": "USD",
                     *       "balance": 38.12,
                     *       "calls": 380,
                     *       "summary": {
                     *         "voice_ai": {
                     *           "minutes": 412.5,
                     *           "amount": 61.88
                     *         },
                     *         "telephony": {
                     *           "minutes": 0,
                     *           "amount": 0
                     *         },
                     *         "phone_numbers": {
                     *           "count": 1,
                     *           "amount": 3
                     *         },
                     *         "channels": {
                     *           "count": 0,
                     *           "amount": 0
                     *         },
                     *         "total_amount": 64.88
                     *       },
                     *       "margin": {
                     *         "revenue": 100,
                     *         "wholesale_cost": 70,
                     *         "realized_margin": 30,
                     *         "bonus": 0
                     *       },
                     *       "by_agent": [
                     *         {
                     *           "agent_id": 901,
                     *           "name": "Front desk",
                     *           "calls": 380,
                     *           "minutes": 412.5,
                     *           "amount": 61.88,
                     *           "telephony_minutes": 0,
                     *           "telephony_amount": 0,
                     *           "total_amount": 61.88
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        organization_id?: number;
                        name?: string;
                        /** Format: date */
                        date_from?: string;
                        /** Format: date */
                        date_to?: string;
                        timezone?: string;
                        /** @description Always `USD`. */
                        currency?: string;
                        /** @description The client's balance now. */
                        balance?: number;
                        calls?: number;
                        /**
                         * @description Spend by type. `voice_ai` and `telephony` carry `minutes`
                         *     and `amount`. `phone_numbers`, `channels`, `call_audit`,
                         *     `asr_eval`, `whatsapp`, `sms`, `email` and
                         *     `channel_renewal` carry `count` and `amount`. `addons` is
                         *     one line per add-on. `whatsapp_activity` counts incoming
                         *     messages and active chats. `total_amount` is the sum of
                         *     the spend.
                         */
                        summary?: {
                            [key: string]: unknown;
                        };
                        margin?: {
                            /** @description What the client paid you for credit in the period. */
                            revenue?: number;
                            /** @description What that credit cost you. */
                            wholesale_cost?: number;
                            /** @description `revenue` minus `wholesale_cost`. */
                            realized_margin?: number;
                            /** @description Bonus credit you funded on the client's own purchases. */
                            bonus?: number;
                        };
                        by_day?: components["schemas"]["ResellerUsageRow"][];
                        by_agent?: components["schemas"]["ResellerUsageRow"][];
                        /** @description `campaign_id` is `null` for calls outside a campaign. */
                        by_campaign?: components["schemas"]["ResellerUsageRow"][];
                        by_number?: components["schemas"]["ResellerUsageRow"][];
                        by_direction?: components["schemas"]["ResellerUsageRow"][];
                        /**
                         * @description Each phone number rental and channel purchase in the
                         *     period. `date` is the day it was paid, in `timezone`.
                         */
                        purchases?: {
                            numbers?: {
                                label?: string;
                                /** Format: date */
                                date?: string | null;
                                amount?: number;
                            }[];
                            channels?: {
                                label?: string;
                                /** Format: date */
                                date?: string | null;
                                amount?: number;
                                num_channels?: number;
                            }[];
                        };
                    };
                };
            };
            /** @description The period is not a valid month or day range, or spans more than 366 days. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The key is not a reseller's, or not the owner or an admin. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The organization is not one of your direct clients. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Client organization not found.",
                     *       "code": "client_not_found",
                     *       "request_id": "req_5d9a1f3e8b02"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    previewClientRelease: {
        parameters: {
            query: {
                /** @description The client organization to preview releasing. */
                organization_id: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description What a release would do. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "organization_id": 5678,
                     *       "name": "Demo Client",
                     *       "currency_symbol": "$",
                     *       "balance": 12.5,
                     *       "credit_revert": {
                     *         "deducted": 12.5,
                     *         "refunded": 10
                     *       },
                     *       "numbers": [
                     *         {
                     *           "id": 91,
                     *           "phone_number": "+15551234567",
                     *           "attached": true,
                     *           "transfers_back": true
                     *         }
                     *       ],
                     *       "users": [
                     *         {
                     *           "id": 1234,
                     *           "email": "demo@example.com"
                     *         }
                     *       ],
                     *       "is_white_label": false,
                     *       "has_live_subscription": false
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        organization_id?: number;
                        name?: string;
                        currency_symbol?: string;
                        /** @description The client's balance, in your currency. */
                        balance?: number;
                        credit_revert?: {
                            deducted?: number;
                            refunded?: number;
                        };
                        numbers?: {
                            id?: number;
                            phone_number?: string;
                            attached?: boolean;
                            transfers_back?: boolean;
                        }[];
                        users?: {
                            id?: number;
                            email?: string;
                        }[];
                        is_white_label?: boolean;
                        /**
                         * @description While true, a release is refused. The client must cancel
                         *     its subscription first.
                         */
                        has_live_subscription?: boolean;
                    };
                };
            };
            /** @description `organization_id` is missing or not an integer. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "Missing required fields organization_id."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The key is not a reseller's, or not the owner or an admin. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The organization is not one of your direct clients. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    releaseClient: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "organization_id": 5678
                 *     }
                 */
                "application/json": {
                    /** @description The client organization to release. */
                    organization_id: number;
                };
            };
        };
        responses: {
            /** @description The client was released. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "organization_id": 5678,
                     *       "reverted_credits": {
                     *         "deducted": 12.5,
                     *         "refunded": 10
                     *       },
                     *       "user_ids": [
                     *         1234
                     *       ],
                     *       "detached_numbers": {
                     *         "91": {
                     *           "agent_id": 412,
                     *           "sms_enabled": false
                     *         }
                     *       },
                     *       "transferred_numbers": [
                     *         91
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        organization_id?: number;
                        /**
                         * @description The balance returned to you, or `{}` when the client had
                         *     nothing to return.
                         */
                        reverted_credits?: {
                            deducted?: number;
                            refunded?: number;
                        };
                        /** @description The client users whose logins were retired. */
                        user_ids?: number[];
                        /** @description Numbers detached from their agents, keyed by number id. */
                        detached_numbers?: {
                            [key: string]: {
                                /** @description The inbound agent, or `false` if the number had none. */
                                agent_id?: number | boolean;
                                sms_enabled?: boolean;
                                /**
                                 * @description The outbound agent. Present only when the number had one;
                                 *     attach it again with `direction: "outbound"`.
                                 */
                                outbound_agent_id?: number;
                            };
                        };
                        /** @description Numbers that transferred back to you. */
                        transferred_numbers?: number[];
                    };
                };
            };
            /** @description `organization_id` is missing or not an integer. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The key is not a reseller's, or not the owner or an admin. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The organization is not one of your direct clients. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The client has a live subscription and must cancel it first. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "conflict",
                     *       "error_description": "This client has an active subscription. It must be cancelled before the client can be released."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The balance moved while releasing. Nothing changed, so try again. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    setUserExpiry: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "user_id": 1234,
                 *       "expiry_date": "2026-12-31"
                 *     }
                 */
                "application/json": {
                    /** @description ID of the child user to update. */
                    user_id: number;
                    /**
                     * Format: date
                     * @description Expiry date in `YYYY-MM-DD` format. Omit or pass `null` to remove the expiry.
                     */
                    expiry_date?: string | null;
                };
            };
        };
        responses: {
            /** @description Expiry updated. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        message?: string;
                        user_id?: number;
                        /** Format: date */
                        expiry_date?: string | null;
                    };
                };
            };
        };
    };
    issueChildApiKey: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "user_id": 1234,
                 *       "name": "n8n"
                 *     }
                 */
                "application/json": {
                    /** @description ID of the client user who will own the key. */
                    user_id: number;
                    /** @description A name for the key. Must be unique among that user's keys. */
                    name: string;
                };
            };
        };
        responses: {
            /** @description Key issued. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        user_id?: number;
                        api_key_id?: number;
                        name?: string;
                        /** @description The secret. Shown only in this response. */
                        api_key?: string;
                    };
                };
            };
            /** @description The name is missing, or the user already has a key with this name. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Your key is not a reseller owner or admin key, or the user's account is blocked. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The user is not in one of your client organizations. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    revokeChildApiKey: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "user_id": 1234,
                 *       "api_key_id": 88
                 *     }
                 */
                "application/json": {
                    /** @description ID of the client user who owns the key. */
                    user_id: number;
                    /** @description The key's ID, or `0` for the default key the account got at signup. */
                    api_key_id: number;
                };
            };
        };
        responses: {
            /** @description Key revoked. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        revoked?: boolean;
                        api_key_id?: number;
                    };
                };
            };
            /** @description `api_key_id` is not a whole number. Pass a key ID, or `0` for the default key. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Your key is not a reseller owner or admin key. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The user is not in one of your client organizations, or the key does not belong to that user. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    setChildConcurrency: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "child_organization_id": 4002,
                 *       "new_limit": 5
                 *     }
                 */
                "application/json": {
                    /** @description ID of the child organization to update. */
                    child_organization_id: number;
                    /** @description The desired absolute concurrent call limit (must be `>= 0`). */
                    new_limit: number;
                };
            };
        };
        responses: {
            /** @description Concurrency limit updated. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        message?: string;
                        /** @description The child organization's new concurrent call limit. */
                        child_limit?: number;
                        /**
                         * @description Your own concurrent call limit, which is the shared
                         *     dial-time ceiling for your whole family. Assigning to
                         *     clients does not draw it down.
                         */
                        reseller_available?: number;
                    };
                };
            };
        };
    };
    calculateCreditOperation: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "minutes": 100,
                 *       "cost_per_min": 0.2
                 *     }
                 */
                "application/json": {
                    /** @description Number of minutes to calculate for. */
                    minutes: number;
                    /**
                     * @description Rate per minute for a forward transfer (e.g. `0.20`). Not required when `is_revert` is `true`.
                     * @example 0.2
                     */
                    cost_per_min?: number;
                    /**
                     * @description Set to `true` to calculate a revert instead of a forward transfer.
                     * @default false
                     */
                    is_revert?: boolean;
                    /** @description ID of the child organization to revert credits from. Required when `is_revert` is `true`. */
                    child_organization_id?: number;
                };
            };
        };
        responses: {
            /** @description Calculated outcome. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        /** @description Forward only. Amount deducted from the reseller balance. */
                        my_cost?: number;
                        /** @description Forward only. Credit value the child receives at `cost_per_min`. */
                        user_credit?: number;
                        /** @description Forward only. `user_credit - my_cost`. */
                        profit?: number;
                        /** @description Forward only. Per-minute margin. */
                        margin?: number;
                        /** @description Forward only. Current reseller balance before the transfer. */
                        reseller_balance?: number;
                        /** @description Forward only. Minutes the reseller could still transfer at its own rate. */
                        reseller_available_minutes?: number;
                        /** @description Forward only. Reseller balance after the proposed transfer. */
                        new_reseller_balance?: number;
                        /** @description Revert only. Credits added back to the reseller. */
                        refund_amount?: number;
                        /** @description Revert only. Credits removed from the child at its current rate. */
                        deduction_amount?: number;
                        /** @description Revert only. Child balance before the revert. */
                        child_balance?: number;
                        /** @description Revert only. Minutes available in the child's balance. */
                        child_available_minutes?: number;
                        /** @description Revert only. Child balance after the proposed revert. */
                        new_child_balance?: number;
                        /** @description Reseller's wholesale rate (cost per minute). */
                        reseller_rate?: number;
                        currency_symbol?: string;
                    };
                };
            };
        };
    };
    transferCreditsToChild: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "to_organization_id": 4002,
                 *       "minutes": 20,
                 *       "cost_per_min": 0.2
                 *     }
                 */
                "application/json": {
                    /** @description ID of the child organization to transfer credits to. */
                    to_organization_id: number;
                    /** @description Number of minutes to transfer. */
                    minutes: number;
                    /**
                     * @description Rate per minute to charge the child organization (e.g. `0.20`).
                     * @example 0.2
                     */
                    cost_per_min: number;
                };
            };
        };
        responses: {
            /** @description Transfer succeeded. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        message?: string;
                        /** @description Reseller balance after the transfer. */
                        new_from_balance?: number;
                        /** @description Child balance after the transfer. */
                        new_to_balance?: number;
                    };
                };
            };
        };
    };
    revertCreditsFromChild: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "from_organization_id": 4002,
                 *       "minutes": 5
                 *     }
                 */
                "application/json": {
                    /** @description ID of the child organization to revert credits from. */
                    from_organization_id: number;
                    /** @description Number of minutes to revert. */
                    minutes: number;
                };
            };
        };
        responses: {
            /** @description Credits reverted. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        message?: string;
                        /** @description Child balance after the revert. */
                        new_from_balance?: number;
                        /** @description Reseller balance after the revert. */
                        new_to_balance?: number;
                    };
                };
            };
        };
    };
    getResellerCreditLogs: {
        parameters: {
            query?: {
                /** @description Page number for pagination. */
                page?: number;
                /** @description Number of records per page (max 100). */
                page_size?: number;
                /** @description Filter logs from this date in `YYYY-MM-DD` format (e.g. `2026-01-01`). */
                date_from?: string;
                /** @description Filter logs up to and including this date in `YYYY-MM-DD` format (e.g. `2026-03-31`). */
                date_to?: string;
                /** @description Only transfers in either direction with this client. */
                client_id?: number;
                /**
                 * @description One or more of `credit_transfer`, `credit_revert`, `channel_allocation` and
                 *     `channel_revert`, separated by commas. Any other value returns `400`.
                 */
                transaction_type?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Credit logs. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        data?: {
                            logs?: {
                                id?: number;
                                transfer_reference?: string;
                                reseller_organization?: {
                                    id?: number;
                                    name?: string;
                                };
                                from_organization?: {
                                    id?: number;
                                    name?: string;
                                };
                                to_organization?: {
                                    id?: number;
                                    name?: string;
                                };
                                credit_amount?: number;
                                cost_amount?: number;
                                from_balance_before?: number;
                                from_balance_after?: number;
                                to_balance_before?: number;
                                to_balance_after?: number;
                                /** Format: date-time */
                                transfer_date?: string;
                                performed_by?: {
                                    id?: number;
                                    name?: string;
                                    /** Format: email */
                                    email?: string;
                                };
                                status?: string;
                                /** @description One of `credit_transfer`, `credit_revert`, `channel_allocation`, or `channel_revert`. */
                                transaction_type?: string;
                                channels_count?: number;
                                previous_channels?: number;
                                new_channels?: number;
                                notes?: string;
                            }[];
                            /** @description Sums over every matching successful log, in USD. */
                            totals?: {
                                /** @description Credit sent to clients. */
                                credit_added?: number;
                                /** @description Credit taken back from clients. */
                                credit_reverted?: number;
                                /** @description What you paid for the credit you sent */
                                your_cost?: number;
                            };
                            total_records?: number;
                            page?: number;
                            page_size?: number;
                            total_pages?: number;
                        };
                    };
                };
            };
        };
    };
    getResellerKycStatus: {
        parameters: {
            query: {
                /**
                 * @description ID of the child user to check.
                 * @example 1234
                 */
                user_id: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description KYC status per region. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "user_id": 1234,
                     *       "regions": [
                     *         {
                     *           "region": "IN",
                     *           "carrier": "carrier-1",
                     *           "carrier_label": "Carrier 1",
                     *           "kyc_paused": false,
                     *           "kyc_required": true,
                     *           "can_purchase": false,
                     *           "status": "pan_verified",
                     *           "next_step": "aadhaar-otp",
                     *           "review_status": null
                     *         },
                     *         {
                     *           "region": "IN",
                     *           "carrier": "carrier-2-new",
                     *           "carrier_label": "Carrier 2 (new)",
                     *           "kyc_paused": false,
                     *           "kyc_required": true,
                     *           "can_purchase": false,
                     *           "status": "not_started",
                     *           "next_step": "register",
                     *           "review_status": null
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        user_id?: number;
                        /** @description One entry per carrier, each with that carrier's verification state. */
                        regions?: {
                            /** @enum {string} */
                            region?: "IN" | "US";
                            /**
                             * @description The carrier this entry is about. Pass it to the verification calls and to a purchase.
                             * @example carrier-1
                             */
                            carrier?: string;
                            /**
                             * @description Display name of that carrier.
                             * @example Carrier 1
                             */
                            carrier_label?: string;
                            /**
                             * @description `true` while this carrier is not accepting new
                             *     verification. A client already verified with it
                             *     can still buy. Any other client has to verify on
                             *     another carrier of the region, or wait.
                             */
                            kyc_paused?: boolean;
                            /** @description Whether this client must complete verification before buying a number in this region. */
                            kyc_required?: boolean;
                            /** @description Whether this client can buy a number on this carrier right now. Always agrees with what a purchase attempt would allow. */
                            can_purchase?: boolean;
                            /**
                             * @description Where this client has reached in verification.
                             *     `not_started` before anything is submitted,
                             *     `completed` once they are verified. Drive your
                             *     integration off `next_step`, not this value.
                             */
                            status?: string;
                            /**
                             * @description The step to call next, or `null` when there is
                             *     nothing left for you to do.
                             *
                             *     Not a fixed list. Which steps exist depends on
                             *     the carrier, and carriers do not run the same
                             *     checks. Read the step list from
                             *     `GET /reseller/kyc/requirements` for that carrier
                             *     and follow this field; never hard-code the names.
                             *
                             *     `null` with `can_purchase: false` means the
                             *     carrier is still reviewing the submission. See
                             *     `review_status`.
                             */
                            next_step?: string | null;
                            /**
                             * @description Set when the carrier is holding a finished
                             *     submission for its own review, which is why
                             *     `can_purchase` can still be false with no step
                             *     left to call. `null` otherwise.
                             */
                            review_status?: string | null;
                        }[];
                    };
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description A `user_id` was sent by a key that is not a reseller admin, or
             *     the named client's account is currently unavailable.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Access denied. Only reseller accounts can use this endpoint."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Child user not found under this reseller account. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Child user not found."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Unexpected server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "Something went wrong on our side. Please try again shortly, or contact support with reference a1b2c3d4e5f6.",
                     *       "ref": "a1b2c3d4e5f6"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"] & {
                        /** @description Reference to quote to support. */
                        ref?: string;
                    };
                };
            };
        };
    };
    getResellerKycRequirements: {
        parameters: {
            query: {
                /**
                 * @description Region to get verification requirements for.
                 * @example IN
                 */
                region: "IN" | "US";
                /**
                 * @description Which carrier's steps to return: carriers in a region do not share
                 *     a step list. Required where a region has more than one carrier;
                 *     omitting it there returns `409 carrier_required` naming the
                 *     region's carriers.
                 * @example carrier-1
                 */
                carrier?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Verification requirements for the region. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "region": "IN",
                     *       "kyc_paused": false,
                     *       "steps": [
                     *         {
                     *           "step": "register",
                     *           "required": [
                     *             "email",
                     *             "name",
                     *             "phone"
                     *           ],
                     *           "cooldown": false,
                     *           "choices": {},
                     *           "method": "submit"
                     *         },
                     *         {
                     *           "step": "verify-otp",
                     *           "required": [
                     *             "email_otp",
                     *             "mobile_otp"
                     *           ],
                     *           "cooldown": false,
                     *           "method": "submit"
                     *         },
                     *         {
                     *           "step": "resend-otp",
                     *           "required": [],
                     *           "cooldown": false,
                     *           "method": "submit"
                     *         },
                     *         {
                     *           "step": "verify-pan",
                     *           "required": [
                     *             "business_type",
                     *             "pan"
                     *           ],
                     *           "cooldown": false,
                     *           "method": "submit"
                     *         },
                     *         {
                     *           "step": "aadhaar-otp",
                     *           "required": [
                     *             "aadhaar"
                     *           ],
                     *           "cooldown": true,
                     *           "method": "otp"
                     *         },
                     *         {
                     *           "step": "aadhaar-verify",
                     *           "required": [
                     *             "otp"
                     *           ],
                     *           "cooldown": true,
                     *           "method": "otp"
                     *         },
                     *         {
                     *           "step": "verify-gst",
                     *           "required": [
                     *             "gst"
                     *           ],
                     *           "cooldown": false,
                     *           "method": "submit"
                     *         },
                     *         {
                     *           "step": "skip-gst",
                     *           "required": [],
                     *           "cooldown": false,
                     *           "method": "submit"
                     *         },
                     *         {
                     *           "step": "preview",
                     *           "required": [],
                     *           "cooldown": false,
                     *           "method": "submit"
                     *         },
                     *         {
                     *           "step": "accept",
                     *           "required": [],
                     *           "cooldown": false,
                     *           "method": "submit"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        /** @enum {string} */
                        region?: "IN" | "US";
                        /**
                         * @description `true` while this carrier is not accepting new
                         *     verification. Calling a step then returns
                         *     `503 kyc_paused`.
                         */
                        kyc_paused?: boolean;
                        steps?: {
                            /**
                             * @description The step name to pass in the path. Not a fixed
                             *     list: carriers do not run the same checks, so
                             *     read the names from this response rather than
                             *     hard-coding them.
                             */
                            step?: string;
                            /** @description Body fields this step requires, beyond `user_id`, `region`, and `carrier`. */
                            required?: string[];
                            /** @description Whether this step is rate-limited. When true, wait about 30 seconds between attempts. */
                            cooldown?: boolean;
                            /**
                             * @description Fixed vocabularies, per field, for the fields that
                             *     have one. Build your control from this rather than
                             *     hard-coding the values: sending anything outside a
                             *     published list is refused with `400
                             *     invalid_request` naming what is allowed. `{}` when
                             *     the step has no such field.
                             */
                            choices?: {
                                [key: string]: string[];
                            };
                            /**
                             * @description Fields required only for some answers, as
                             *     `{field: {other_field: value}}`. For example
                             *     `{"business_name": {"account_type": "business"}}`.
                             *     `{}` when the step has none.
                             */
                            required_if?: {
                                [key: string]: {
                                    [key: string]: string;
                                };
                            };
                            /**
                             * @description Fields this step accepts but never requires.
                             *     Fields it always requires are in `required`.
                             */
                            optional?: string[];
                            /**
                             * @description The shape a field must match, as a regular
                             *     expression checked against the upper-cased value,
                             *     such as the PAN or GSTIN format. A value that does
                             *     not match is refused with `400 invalid_request`
                             *     before anything is verified. `{}` when the step
                             *     has none.
                             */
                            patterns?: {
                                [key: string]: string;
                            };
                            /**
                             * @description How to perform this step.
                             *
                             *     `submit` posts the `required` fields. `otp` posts
                             *     a code the customer received. `redirect` returns a
                             *     `redirect_url` for the customer to open in their
                             *     own browser, after which you poll `poll_step`.
                             *     `upload` sends a document file as
                             *     `multipart/form-data`, described in `document`.
                             *
                             *     Branch on this, not on the region or the step
                             *     name, and one integration drives every carrier.
                             * @enum {string}
                             */
                            method?: "submit" | "otp" | "redirect" | "upload";
                            /**
                             * @description Only on an `upload` step. Send the file in the
                             *     form field named by `field`, with `user_id`,
                             *     `region` and `carrier` as form fields beside it.
                             *     The step decides which document it is.
                             */
                            document?: {
                                /** @example document */
                                field?: string;
                                /**
                                 * @description Accepted file types. The file's contents must
                                 *     match its extension, so a renamed file is
                                 *     refused.
                                 * @example [
                                 *       "jpg",
                                 *       "jpeg",
                                 *       "png",
                                 *       "pdf"
                                 *     ]
                                 */
                                formats?: string[];
                                /** @example 10485760 */
                                max_bytes?: number;
                            };
                        }[];
                    };
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description The caller's account cannot use the reseller API. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Access denied. Only reseller accounts can use this endpoint."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description No verification flow is configured for this region
             *     (`not_available`), or the request named a carrier the region
             *     does not have (`unknown_carrier`).
             */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description This region has more than one carrier and the request named
             *     none. The body lists the carriers to choose from.
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "carrier_required",
                     *       "error_description": "Region IN has more than one carrier and no default. Pass carrier=<name> with one of the carriers listed here.",
                     *       "region": "IN",
                     *       "carriers": [
                     *         {
                     *           "carrier": "carrier-1",
                     *           "label": "Carrier 1",
                     *           "description": "Landline numbers, 80 series.",
                     *           "kyc_required": true,
                     *           "unavailable": false,
                     *           "unavailable_note": null,
                     *           "kyc_paused": false
                     *         },
                     *         {
                     *           "carrier": "carrier-2-new",
                     *           "label": "Carrier 2 (new)",
                     *           "description": "Mobile numbers, 94 and 79 series.",
                     *           "kyc_required": true,
                     *           "unavailable": false,
                     *           "unavailable_note": null,
                     *           "kyc_paused": false
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": components["schemas"]["CarrierRequiredError"];
                };
            };
            /** @description Unexpected server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "Something went wrong on our side. Please try again shortly, or contact support with reference a1b2c3d4e5f6.",
                     *       "ref": "a1b2c3d4e5f6"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"] & {
                        /** @description Reference to quote to support. */
                        ref?: string;
                    };
                };
            };
        };
    };
    submitResellerKycStep: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description The verification step to run. Not a fixed list: carriers do not run
                 *     the same checks, so take the names from
                 *     `GET /reseller/kyc/requirements` for the carrier you are on.
                 */
                step: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "user_id": 1234,
                 *       "region": "IN",
                 *       "carrier": "carrier-1",
                 *       "name": "Demo User",
                 *       "email": "demo@example.com",
                 *       "phone": "+919876543210"
                 *     }
                 */
                "application/json": {
                    /** @description ID of the client completing verification. */
                    user_id: number;
                    /**
                     * @description Region this verification is for.
                     * @enum {string}
                     */
                    region: "IN" | "US";
                    /**
                     * @description The carrier to verify on: verification is per carrier, so
                     *     this decides which flow the client walks and which record
                     *     it writes. Always required, and omitting it returns
                     *     `409 carrier_required` naming that region's carriers.
                     * @example carrier-1
                     */
                    carrier: string;
                    /**
                     * @description Customer's full name. Required for `register`.
                     * @example Demo User
                     */
                    name?: string;
                    /**
                     * Format: email
                     * @description Customer's email address. Required for `register`.
                     * @example demo@example.com
                     */
                    email?: string;
                    /**
                     * @description Customer's phone number including country code. Required for `register`.
                     * @example +919876543210
                     */
                    phone?: string;
                    /** @description OTP the client received by mobile. Required for `verify-otp`. */
                    mobile_otp?: string;
                    /** @description OTP the client received by email. Required for `verify-otp`. */
                    email_otp?: string;
                    /** @description Customer's PAN. Required for `verify-pan`. */
                    pan?: string;
                    /**
                     * @description The customer's business type. Required on the PAN step of
                     *     the India carriers and on the business-details step of the
                     *     US carrier, and the accepted values differ between them.
                     *     Read them from `choices` on the requirements response
                     *     rather than assuming a list.
                     */
                    business_type?: string;
                    /**
                     * @description Customer's Aadhaar number. Required for `aadhaar-otp`.
                     *     Rate limited to one attempt roughly every 30 seconds.
                     */
                    aadhaar?: string;
                    /**
                     * @description OTP the client received for Aadhaar verification.
                     *     Required for `aadhaar-verify`. Rate limited to one
                     *     attempt roughly every 30 seconds.
                     */
                    otp?: string;
                    /** @description Customer's GST number. Required for `verify-gst`. */
                    gst?: string;
                    /**
                     * @description Required for `register` on carriers that register at
                     *     district level, and for the US carrier's business address
                     *     step (where it is the two-letter state code).
                     * @example Gujarat
                     */
                    state?: string;
                    /**
                     * @description Customer's district. Required for `register` on carriers
                     *     that register at district level, and validated against
                     *     the state, so a district that does not belong to it is
                     *     rejected with nothing written.
                     * @example Surat
                     */
                    district?: string;
                    /**
                     * @description Customer's postal code. Required for `register` on carriers that register at district level.
                     * @example 395003
                     */
                    pincode?: string;
                    /**
                     * @description Name exactly as it appears on the PAN. Required for
                     *     `verify-pan` on carriers that check the name against the
                     *     PAN record.
                     * @example Demo User
                     */
                    pan_holder_name?: string;
                    /**
                     * Format: date
                     * @description The date on the PAN as YYYY-MM-DD: date of birth for an
                     *     individual, date of incorporation for a business. Required
                     *     for `verify-pan` on Carrier 2, where the name, PAN number
                     *     and this date must all match the PAN record.
                     * @example 1990-05-11
                     */
                    pan_dob?: string;
                    /**
                     * @description Optional on `register`, defaults to `individual`. **Fixed
                     *     at registration and not changeable afterwards**, and only a
                     *     business account can verify GST, so send it deliberately.
                     *     Accepted values come from `choices` on the requirements
                     *     response; anything else is refused with `400
                     *     invalid_request` rather than quietly registered as an
                     *     individual.
                     */
                    account_type?: string;
                    /**
                     * @description Trading name. Required when `account_type` is `business`
                     *     on the India carriers, and required on the US carrier's
                     *     business-details step.
                     */
                    business_name?: string;
                    /**
                     * @description How the business relates to its end customers. Required on
                     *     the US carrier's business-details step; values come from
                     *     `choices`.
                     */
                    business_identity?: string;
                    /**
                     * @description The industry the business operates in. Required on the US
                     *     carrier's business-details step; values come from
                     *     `choices`.
                     */
                    business_industry?: string;
                    /**
                     * @description The business's tax registration number. Required on the US carrier's business-details step.
                     * @example 12-3456789
                     */
                    ein?: string;
                    /**
                     * @description The business's public website. Required on the US carrier's business-details step.
                     * @example https://demo.example
                     */
                    website_url?: string;
                    /**
                     * @description Where the business operates. Optional on the US carrier's
                     *     business-details step, defaults to USA and Canada; values
                     *     come from `choices`.
                     */
                    regions_of_operation?: string;
                    /**
                     * @description Street address. Required on the US carrier's business-address step.
                     * @example 1 Demo Street
                     */
                    street?: string;
                    /**
                     * @description City. Required on the US carrier's business-address step.
                     * @example Springfield
                     */
                    city?: string;
                    /**
                     * @description Postal code. Required on the US carrier's business-address step.
                     * @example 62701
                     */
                    postal_code?: string;
                    /**
                     * @description Two-letter country code. Optional on the US carrier's business-address step, defaults to US.
                     * @example US
                     */
                    country?: string;
                    /**
                     * @description The authorized representative's first name. Required on the US carrier's representative step.
                     * @example Demo
                     */
                    first_name?: string;
                    /**
                     * @description The authorized representative's last name. Required on the US carrier's representative step.
                     * @example User
                     */
                    last_name?: string;
                    /**
                     * @description The representative's job title, as free text. Required on the US carrier's representative step.
                     * @example Head of Operations
                     */
                    business_title?: string;
                    /**
                     * @description The representative's role, from a fixed list. Required on
                     *     the US carrier's representative step; values come from
                     *     `choices`.
                     */
                    job_position?: string;
                    /**
                     * Format: uri
                     * @description Required on a `redirect` step such as `verify-aadhaar`.
                     *     Other steps ignore it. The page in your own app where
                     *     your client's browser lands after verifying. Must be
                     *     `https` with a host, no `#fragment` and no credentials,
                     *     up to 2,000 characters. Missing, blank or invalid is
                     *     refused with `400 invalid_request`. The provider adds its
                     *     own result parameters to it.
                     * @example https://app.example.com/kyc/done
                     */
                    return_url?: string;
                };
                "multipart/form-data": {
                    /** @description ID of the client completing verification. */
                    user_id: number;
                    /** @enum {string} */
                    region: "IN" | "US";
                    /** @example carrier-2-new */
                    carrier: string;
                    /**
                     * Format: binary
                     * @description The document file: JPG, PNG or PDF, up to 10 MB. Its
                     *     contents must match its extension.
                     */
                    document: string;
                };
            };
        };
        responses: {
            /**
             * @description Step completed. `preview` is only present in the response
             *     to the `preview` step, and only carries the fields listed
             *     below; any field the verification provider does not have
             *     yet is omitted.
             */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        /**
                         * @description Where this client has reached in verification.
                         *     `not_started` before anything is submitted,
                         *     `completed` once they are verified. Drive your
                         *     integration off `next_step`, not this value.
                         */
                        status?: string;
                        /**
                         * @description The step to run next. Chain to it without re-reading
                         *     status. `null` once there is nothing left for you to do.
                         *
                         *     Not a fixed list: which steps exist depends on the
                         *     carrier. Follow this field and the step list from
                         *     `/reseller/kyc/requirements`.
                         */
                        next_step?: string | null;
                        /**
                         * @description Echoes how the step that just ran is performed. Present
                         *     on redirect steps.
                         * @enum {string}
                         */
                        method?: "submit" | "otp" | "redirect" | "upload";
                        /**
                         * @description Only on a `redirect` step. Send your customer to this
                         *     link in their own browser, then poll `poll_step`.
                         *
                         *     **Single use.** It expires within minutes and must not
                         *     be stored or reused. Call the step again for a new one:
                         *     repeating it is safe and always returns a fresh link.
                         */
                        redirect_url?: string | null;
                        /**
                         * @description Only on a `redirect` step, and always `false`. Stated
                         *     as a field so a client library can enforce it.
                         */
                        reusable?: boolean | null;
                        /**
                         * @description Only on a `redirect` step. The step to call, repeatedly,
                         *     to find out whether the customer finished.
                         */
                        poll_step?: string | null;
                        /** @description Human-readable confirmation for the step that just ran. */
                        message?: string;
                        /** @description Present only in the response to the `preview` step. */
                        preview?: {
                            client?: {
                                name?: string;
                                /** Format: email */
                                email?: string;
                                mobile?: string;
                                country_code?: string;
                            };
                            pan?: {
                                pan?: string;
                                business_type?: string;
                            };
                            aadhar?: {
                                name?: string;
                                address?: string;
                            };
                            gst?: {
                                gst_num?: string;
                                gstin?: string;
                            };
                        };
                    };
                };
            };
            /** @description The request body is missing a field the step requires. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "Missing required fields: pan, business_type."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /**
             * @description A `user_id` was sent by a key that is not a reseller admin, or
             *     the named client's account is currently unavailable.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "Access denied. Only reseller accounts can use this endpoint."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The child user was not found (`not_found`), or verification
             *     is not available for this region or step (`not_available`).
             */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Child user not found."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The step was called before its prerequisite step was completed
             *     (`step_order`), or the region has more than one carrier and the
             *     request named none (`carrier_required`). A `step_order` refusal
             *     can carry `next_step`, the step that unblocks it. Run that step,
             *     then retry. This refusal does not count toward a step's cooldown.
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The verification provider rejected the submitted details. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "verification_failed",
                     *       "error_description": "OTP verification failed. Please try again."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description An Aadhaar step was retried before the cooldown elapsed. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "too_fast",
                     *       "error_description": "Please wait a moment before retrying this step."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Unexpected server error. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "Something went wrong on our side. Please try again shortly, or contact support with reference a1b2c3d4e5f6.",
                     *       "ref": "a1b2c3d4e5f6"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"] & {
                        /** @description Reference to quote to support. */
                        ref?: string;
                    };
                };
            };
            /**
             * @description The verification service is unavailable (`service_unavailable`),
             *     or the carrier has paused new verification (`kyc_paused`).
             *     Nothing is wrong with the client's details. After
             *     `service_unavailable`, retry the same step in a few minutes.
             *     After `kyc_paused`, verify on another carrier of the region, or
             *     try again later.
             */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    getPublicPricing: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The price list. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "regions": [
                     *         {
                     *           "code": "intl",
                     *           "name": "International",
                     *           "currency": "USD",
                     *           "countries": [],
                     *           "plans": [
                     *             {
                     *               "name": "Jump Starter",
                     *               "price_per_month": "60.00",
                     *               "intro_price_per_month": "50.00",
                     *               "intro_months": 2,
                     *               "rate_per_minute": "0.08",
                     *               "included_minutes": 750,
                     *               "knowledge_base_mb": 50,
                     *               "team_members": 5
                     *             }
                     *           ],
                     *           "top_ups": [
                     *             {
                     *               "amount": "20.00",
                     *               "rate_per_minute": "0.083",
                     *               "bonus_percent": "0"
                     *             }
                     *           ],
                     *           "agency_plans": [
                     *             {
                     *               "name": "Reseller",
                     *               "price_per_month": "55.00",
                     *               "price_per_year": "550.00",
                     *               "included_minutes_per_month": 200,
                     *               "rate_per_minute": "0.0727",
                     *               "concurrent_calls": 1
                     *             }
                     *           ],
                     *           "rate_per_chat_message": "0.006",
                     *           "rate_per_whatsapp_message": "0.006",
                     *           "extra_concurrent_call_per_month": "6.74"
                     *         },
                     *         {
                     *           "code": "in",
                     *           "name": "India",
                     *           "currency": "INR",
                     *           "countries": [
                     *             "IN"
                     *           ],
                     *           "plans": [
                     *             {
                     *               "name": "Jump Starter",
                     *               "price_per_month": "5700.00",
                     *               "intro_price_per_month": "4750.00",
                     *               "intro_months": 2,
                     *               "rate_per_minute": "5.70",
                     *               "included_minutes": 1000,
                     *               "knowledge_base_mb": 50,
                     *               "team_members": 5
                     *             }
                     *           ],
                     *           "top_ups": [
                     *             {
                     *               "amount": "1900.00",
                     *               "rate_per_minute": "5.99",
                     *               "bonus_percent": "0"
                     *             }
                     *           ],
                     *           "top_up_tax_percent": "18",
                     *           "agency_plans": [
                     *             {
                     *               "name": "Reseller",
                     *               "price_per_month": "5225.00",
                     *               "price_per_year": "52250.00",
                     *               "included_minutes_per_month": 200,
                     *               "rate_per_minute": "5.01",
                     *               "concurrent_calls": 1
                     *             }
                     *           ],
                     *           "rate_per_chat_message": "0.57",
                     *           "rate_per_whatsapp_message": "0.57",
                     *           "extra_concurrent_call_per_month": "640.30"
                     *         }
                     *       ],
                     *       "sales": [],
                     *       "pricing_page": "https://omnidim.io/pricing",
                     *       "pricing_markdown": "https://omnidim.io/pricing.md"
                     *     }
                     */
                    "application/json": components["schemas"]["PriceList"];
                };
            };
            /** @description This endpoint answers only on `omnidim.io` and `backend.omnidim.io`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "No endpoint at /api/v1/pricing."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Too many requests from this IP address. Wait for `Retry-After` seconds. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "too_many_requests",
                     *       "error_description": "This address is limited to 60 requests a minute. Try again in 20 seconds."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description A price could not be read. No prices are sent. Try again after `Retry-After` seconds. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "service_unavailable",
                     *       "error_description": "Prices are not available right now. Try again in a minute."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    getPlanAndAddons: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The account's plan and what runs out soon. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AccountPlan"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "unauthorized",
                     *       "error_description": "Missing or invalid API key"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The API key's user does not have Billing access. If Billing is
             *     enabled for your organization, an administrator can grant it; if it
             *     is not, contact support.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "You do not have access to Billing. If Billing is enabled for your organization, an administrator can grant it."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    getReferrals: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Your referrals. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "program_available": true,
                     *       "code": "k7m2pq9x",
                     *       "url": "https://omnidim.io/r/k7m2pq9x",
                     *       "minutes_per_referral": 30,
                     *       "joined_count": 2,
                     *       "rewarded_count": 1,
                     *       "minutes_earned": 30,
                     *       "referees": [
                     *         {
                     *           "label": "Priya",
                     *           "status": "withheld",
                     *           "minutes": 30,
                     *           "status_text": "This reward is on hold while the referral is reviewed. Contact support if you think this is a mistake."
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        program_available?: boolean;
                        code?: string;
                        /** @description Your referral link. */
                        url?: string;
                        minutes_per_referral?: number;
                        joined_count?: number;
                        rewarded_count?: number;
                        minutes_earned?: number;
                        /** @description Your 10 most recent referrals. */
                        referees?: {
                            /** @description The name the person signed up with. */
                            label?: string | null;
                            /** @enum {string} */
                            status?: "pending" | "granted" | "withheld" | "expired";
                            minutes?: number;
                            /** @description Present when the reward is on hold (`withheld`). */
                            status_text?: string;
                        }[];
                    };
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "unauthorized",
                     *       "error_description": "Missing or invalid API key"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    listSupportCases: {
        parameters: {
            query?: {
                /** @description Page number. */
                pageno?: number;
                /** @description Cases per page. */
                pagesize?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The cases, one page. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        cases?: {
                            case_number?: string;
                            title?: string;
                            /** @enum {string} */
                            type?: "bug" | "feature_request";
                            /** @enum {string} */
                            status?: "new" | "in_progress" | "waiting" | "resolved" | "closed" | "reopened";
                            /** @example Waiting on Customer */
                            status_label?: string;
                            /** Format: date-time */
                            created_at?: string;
                            /** Format: date-time */
                            resolved_at?: string | null;
                            /**
                             * Format: date-time
                             * @description When the last message you or support posted on the case was sent. `null` when there is none yet.
                             */
                            last_public_message_at?: string | null;
                        }[];
                        total_records?: number;
                    };
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["ApiForbidden"];
        };
    };
    getSupportCase: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The case number, as List support cases returns it. */
                case_number: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The case. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SupportCase"];
                };
            };
            400: components["responses"]["ApiBadRequest"];
            401: components["responses"]["ApiUnauthorized"];
            403: components["responses"]["ApiForbidden"];
            404: components["responses"]["ApiNotFound"];
        };
    };
    getAccountBalance: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The account's wallet and the limits around it. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "organization": {
                     *         "id": 14,
                     *         "name": "Demo Organization"
                     *       },
                     *       "balance": {
                     *         "amount": 42.5137,
                     *         "currency": "USD"
                     *       },
                     *       "estimated_minutes_remaining": 212.6,
                     *       "rates_per_minute_usd": 0.2,
                     *       "plan": {
                     *         "id": 3,
                     *         "name": "Growth",
                     *         "billing_interval": "Monthly",
                     *         "is_usage_based": false,
                     *         "subscription_status": "active",
                     *         "renews_at": "2026-10-15T09:31:00Z"
                     *       },
                     *       "concurrency": {
                     *         "limit": 10,
                     *         "in_use": 2,
                     *         "available": 8
                     *       },
                     *       "auto_recharge": {
                     *         "enabled": true,
                     *         "threshold_usd": 5,
                     *         "amount_usd": 20
                     *       }
                     *     }
                     */
                    "application/json": components["schemas"]["AccountBalance"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "unauthorized",
                     *       "error_description": "Missing or invalid API key"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The API key's user does not have Billing access. If Billing is
             *     enabled for your organization, an administrator can grant it; if it
             *     is not, contact support.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "You do not have access to Billing. If Billing is enabled for your organization, an administrator can grant it."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    listPayments: {
        parameters: {
            query?: {
                /** @description Page number. */
                pageno?: number;
                /** @description Payments per page. */
                pagesize?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One page of payments. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "payments": [
                     *         {
                     *           "date": "2026-11-20T09:12:00Z",
                     *           "payment_type": "one_time",
                     *           "item": "Balance top-up",
                     *           "status": "Failed",
                     *           "subscription_status": null,
                     *           "amount_paid": 0,
                     *           "currency": "USD",
                     *           "period_start": null,
                     *           "period_end": null,
                     *           "failure_reason": "insufficient_funds"
                     *         }
                     *       ],
                     *       "total_records": 1
                     *     }
                     */
                    "application/json": {
                        payments?: {
                            /** Format: date-time */
                            date?: string;
                            /** @enum {string} */
                            payment_type?: "one_time" | "subscription";
                            /** @description The plan or top-up the payment was for. */
                            item?: string | null;
                            /** @enum {string} */
                            status?: "Pending" | "Success" | "Failed";
                            /** @description For a subscription, its status, such as `active`, `past_due` or `canceled`. */
                            subscription_status?: string | null;
                            amount_paid?: number;
                            /** @example USD */
                            currency?: string | null;
                            /** Format: date-time */
                            period_start?: string | null;
                            /** Format: date-time */
                            period_end?: string | null;
                            /** @description Why the payment provider refused the payment, such as `insufficient_funds` or `Your card has insufficient funds.` `null` when it did not fail, no reason was given, or it was a one-time payment through Razorpay (which reports no reason we can match to the payment). */
                            failure_reason?: string | null;
                        }[];
                        total_records?: number;
                    };
                };
            };
            /** @description A page out of range. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "pagesize must be between 1 and 150"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "unauthorized",
                     *       "error_description": "Missing or invalid API key"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The API key's user does not have Billing access. If Billing is
             *     enabled for your organization, an administrator can grant it; if it
             *     is not, contact support.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "You do not have access to Billing. If Billing is enabled for your organization, an administrator can grant it."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    getBalanceHistory: {
        parameters: {
            query?: {
                /** @description First day (`YYYY-MM-DD`). Defaults to 30 days before `date_to`. */
                date_from?: string;
                /** @description Last day (`YYYY-MM-DD`), included. Defaults to today. */
                date_to?: string;
                /** @description Page number. */
                pageno?: number;
                /** @description Entries per page. */
                pagesize?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One page of balance entries. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "entries": [
                     *         {
                     *           "date": "2026-11-26T10:15:02Z",
                     *           "amount_usd": -0.21,
                     *           "balance_after_usd": 42.29,
                     *           "kind": "call_cost",
                     *           "label": "Call Cost"
                     *         },
                     *         {
                     *           "date": "2026-11-25T08:00:00Z",
                     *           "amount_usd": 25,
                     *           "balance_after_usd": 42.5,
                     *           "kind": "recharge",
                     *           "label": "Recharge / Credit"
                     *         }
                     *       ],
                     *       "total_records": 2,
                     *       "date_from": "2026-10-28",
                     *       "date_to": "2026-11-27",
                     *       "time_zone": "Asia/Kolkata"
                     *     }
                     */
                    "application/json": {
                        entries?: {
                            /** Format: date-time */
                            date?: string;
                            /** @description Signed change in USD. Negative for charges, positive for credits. */
                            amount_usd?: number;
                            /** @description Your balance in USD right after this entry. */
                            balance_after_usd?: number;
                            /**
                             * @description What the entry was, such as `call_cost`, `recharge`, `did_purchase`, `did_renewal`, `subscription`, `credit_transfer`, `referral_reward`, `whatsapp_message` or `adjustment`. New values may be added.
                             * @example call_cost
                             */
                            kind?: string;
                            /**
                             * @description The kind in words.
                             * @example Call Cost
                             */
                            label?: string;
                        }[];
                        total_records?: number;
                        /** Format: date */
                        date_from?: string;
                        /** Format: date */
                        date_to?: string;
                        time_zone?: string;
                    };
                };
            };
            /** @description A bad date, a range over 31 days, or a page out of range. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "the range covers at most 31 days"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "unauthorized",
                     *       "error_description": "Missing or invalid API key"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The API key's user does not have Billing access. If Billing is
             *     enabled for your organization, an administrator can grant it; if it
             *     is not, contact support.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "You do not have access to Billing. If Billing is enabled for your organization, an administrator can grant it."
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    listClonedVoices: {
        parameters: {
            query?: {
                /** @description Rows per page. Above 100 the request is refused. */
                limit?: number;
                /**
                 * @description The `next_cursor` from your previous response. Omit it on the first
                 *     request. Opaque: pass it back unchanged.
                 */
                cursor?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One page of cloned voices, oldest first. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": [
                     *         {
                     *           "id": 412,
                     *           "name": "Front desk",
                     *           "description": null,
                     *           "language": "en",
                     *           "gender": "female",
                     *           "status": "ready",
                     *           "voice_id": "8a1c2f5e-3b7d-4c9a-9f21-2e6b0d4a7c88",
                     *           "sample_url": "https://omnidim.io/api/v1/voices/412/sample",
                     *           "error": null,
                     *           "created_at": "2026-10-12T15:18:07.424509",
                     *           "ready_at": "2026-10-12T15:18:31.009881"
                     *         }
                     *       ],
                     *       "has_more": false,
                     *       "next_cursor": null
                     *     }
                     */
                    "application/json": {
                        data?: components["schemas"]["ClonedVoice"][];
                        has_more?: boolean;
                        next_cursor?: string | null;
                    };
                };
            };
            /** @description A bad `limit` (not 1 to 100) or an invalid `cursor`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "limit must be a whole number from 1 to 100.",
                     *       "code": "invalid_limit",
                     *       "request_id": "req_5d9a1f3e8b02"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "unauthorized",
                     *       "error_description": "Missing or invalid API key",
                     *       "code": "invalid_api_key",
                     *       "request_id": "req_6e2b9d4f1a38"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description Voice cloning is not enabled for this account. It must be included in
             *     your plan, and your API key's user needs access to it.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "You do not have permission to view Voice Cloning.",
                     *       "code": "feature_not_enabled",
                     *       "request_id": "req_9f2c1a4b7d3e"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    createClonedVoice: {
        parameters: {
            query?: never;
            header?: {
                /**
                 * @description Optional. Send a unique value per clone; a retry with the same key
                 *     and body returns the first clone instead of creating a second. Every
                 *     clone costs money at the provider, so this makes a retry safe. Up to
                 *     255 printable characters.
                 */
                "Idempotency-Key"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * @description A name for the cloned voice, 1 to 100 characters.
                     * @example Front desk
                     */
                    name: string;
                    /** @description Base64-encoded audio, 1 KB to 25 MB (MP3, WAV or WebM). */
                    clip: string;
                    /**
                     * @description Optional original filename, for your reference.
                     * @example sample.mp3
                     */
                    filename?: string;
                    /** @description Optional description. */
                    description?: string;
                    /**
                     * @description A short language code for the voice. Defaults to `en`.
                     * @example en
                     */
                    language?: string;
                    /**
                     * @description The voice's gender. Defaults to `female`.
                     * @default female
                     * @enum {string}
                     */
                    gender?: "male" | "female";
                    /**
                     * @description Required and must be `true`: you confirm you have the right
                     *     to clone this voice.
                     * @example true
                     */
                    consent: boolean;
                };
            };
        };
        responses: {
            /**
             * @description The clone was accepted and is being created. Poll `status_url` (also
             *     sent as the `Location` header) until `status` is `ready` or `failed`.
             */
            202: {
                headers: {
                    /** @description The path to poll, the same as `status_url`. */
                    Location?: string;
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "status_url": "/api/v1/voices/412",
                     *       "voice": {
                     *         "id": 412,
                     *         "name": "Front desk",
                     *         "description": null,
                     *         "language": "en",
                     *         "gender": "female",
                     *         "status": "processing",
                     *         "voice_id": null,
                     *         "sample_url": null,
                     *         "error": null,
                     *         "created_at": "2026-10-12T15:18:07.424509",
                     *         "ready_at": null
                     *       }
                     *     }
                     */
                    "application/json": {
                        voice?: components["schemas"]["ClonedVoice"];
                        /** @description The path of Get a cloned voice for this clone. */
                        status_url?: string;
                    };
                };
            };
            /**
             * @description The body is invalid: missing `name`, `clip` or `consent`, a `clip`
             *     that is not valid Base64, not audio, too small or too large, a bad
             *     language code, or a bad gender. Also `invalid_idempotency_key` when
             *     the `Idempotency-Key` header is longer than 255 characters or has
             *     unprintable characters.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "clip does not look like an audio file. Upload MP3, WAV or WebM.",
                     *       "code": "invalid_audio",
                     *       "request_id": "req_4a1e8c2d9f60"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "unauthorized",
                     *       "error_description": "Missing or invalid API key",
                     *       "code": "invalid_api_key",
                     *       "request_id": "req_6e2b9d4f1a38"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description Voice cloning is not enabled for this account. It must be included in
             *     your plan, and your API key's user needs write access to it.
             */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "You do not have permission to make changes to Voice Cloning.",
                     *       "code": "permission_denied",
                     *       "request_id": "req_7b3d5e1a0c94"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description The `Idempotency-Key` was already used with a different body.
             *     `code` is `idempotency_key_reused`.
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "conflict",
                     *       "error_description": "This Idempotency-Key was already used with a different request. Use a new key for a new request.",
                     *       "code": "idempotency_key_reused",
                     *       "request_id": "req_8d1f4a7c2e59"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description A per-user limit was hit. `code` is `rate_limited` (5 an hour or 20 a
             *     day) or `stored_limit` (200 stored voices). A `Retry-After` header is
             *     sent on `rate_limited`.
             */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "too_many_requests",
                     *       "error_description": "Too many voice clones were requested. Please wait and try again.",
                     *       "code": "rate_limited",
                     *       "request_id": "req_2c8f0d6b5a17"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The clone could not be started. Nothing was created; safe to retry. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "Could not start the voice clone. Please try again.",
                     *       "code": "clone_failed",
                     *       "request_id": "req_1e6b4a9c2d78"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Voice cloning is temporarily unavailable. Try again shortly. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "service_unavailable",
                     *       "error_description": "Voice cloning is temporarily unavailable.",
                     *       "code": "provider_unavailable",
                     *       "request_id": "req_3f7c0b5d8a21"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    getClonedVoice: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the cloned voice. */
                voice_id: components["parameters"]["ClonedVoiceId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The cloned voice. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        voice?: components["schemas"]["ClonedVoice"];
                    };
                };
            };
            /** @description Missing or invalid API key. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "unauthorized",
                     *       "error_description": "Missing or invalid API key",
                     *       "code": "invalid_api_key",
                     *       "request_id": "req_6e2b9d4f1a38"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Voice cloning is not enabled for this account. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "forbidden",
                     *       "error_description": "You do not have permission to view Voice Cloning.",
                     *       "code": "feature_not_enabled",
                     *       "request_id": "req_9f2c1a4b7d3e"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description No such voice, or it belongs to another account. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Voice not found.",
                     *       "code": "not_found",
                     *       "request_id": "req_0b5e7a2d9c14"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    deleteClonedVoice: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the cloned voice. */
                voice_id: components["parameters"]["ClonedVoiceId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The voice was deleted. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "success": true,
                     *       "id": 412,
                     *       "name": "Front desk"
                     *     }
                     */
                    "application/json": {
                        success?: boolean;
                        id?: number;
                        name?: string;
                    };
                };
            };
            /** @description Voice cloning is not enabled for this account, or the key's user cannot delete it. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description No such voice, or it belongs to another account. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The voice is still being created. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "conflict",
                     *       "error_description": "This voice is still being created. Delete it once it is ready or failed.",
                     *       "code": "voice_processing",
                     *       "request_id": "req_7a3d9e0c5b16"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    updateClonedVoice: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the cloned voice. */
                voice_id: components["parameters"]["ClonedVoiceId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description 1 to 100 characters. */
                    name?: string;
                    description?: string;
                    /** @enum {string} */
                    gender?: "male" | "female";
                };
            };
        };
        responses: {
            /** @description The updated voice. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        voice?: components["schemas"]["ClonedVoice"];
                    };
                };
            };
            /**
             * @description A field is invalid, or the body is not a JSON object (`code` is
             *     `invalid_json`).
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_request",
                     *       "error_description": "Request body must be a JSON object",
                     *       "code": "invalid_json",
                     *       "request_id": "req_4c8a1e6b3f20"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Voice cloning is not enabled for this account, or the key's user cannot write it. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description No such voice, or it belongs to another account. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    getClonedVoiceSample: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the cloned voice. */
                voice_id: components["parameters"]["ClonedVoiceId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The sample audio. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "audio/mpeg": string;
                };
            };
            /** @description Voice cloning is not enabled for this account. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description No such voice, it belongs to another account, or no sample exists yet. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "not_found",
                     *       "error_description": "Sample audio is not available yet.",
                     *       "code": "sample_not_ready",
                     *       "request_id": "req_2e9b6d1a8f43"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The stored sample is unreadable. Regenerate it with `POST /voices/{voice_id}/sample`. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "The sample audio is unavailable. Try regenerating it.",
                     *       "code": "sample_unavailable",
                     *       "request_id": "req_5f0a3c7e2d81"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    regenerateClonedVoiceSample: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the cloned voice. */
                voice_id: components["parameters"]["ClonedVoiceId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The voice, with a fresh sample. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        voice?: components["schemas"]["ClonedVoice"];
                    };
                };
            };
            /** @description Voice cloning is not enabled for this account, or the key's user cannot write it. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description No such voice, or it belongs to another account. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The voice is not ready yet. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "conflict",
                     *       "error_description": "This voice is not ready yet.",
                     *       "code": "voice_not_ready",
                     *       "request_id": "req_3b6e8f1d4a07"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /**
             * @description You regenerated too many samples. The limit is 10 an hour per user.
             *     Retry after the number of seconds in the `Retry-After` header (3600).
             */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "too_many_requests",
                     *       "error_description": "Too many sample regenerations. Please wait and try again.",
                     *       "code": "rate_limited",
                     *       "request_id": "req_9c2a5e7b0d36"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description The sample could not be regenerated. Try again. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "server_error",
                     *       "error_description": "Could not regenerate the sample. Please try again.",
                     *       "code": "sample_failed",
                     *       "request_id": "req_1d4f8a3e6c92"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
            /** @description Voice cloning is temporarily unavailable. Try again shortly. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "service_unavailable",
                     *       "error_description": "Voice cloning is temporarily unavailable.",
                     *       "code": "provider_unavailable",
                     *       "request_id": "req_3f7c0b5d8a21"
                     *     }
                     */
                    "application/json": components["schemas"]["SessionError"];
                };
            };
        };
    };
    listWorkflowNodeTypes: {
        parameters: {
            query?: {
                /** @description Words to match against the type, label and description, such as `whatsapp`. */
                q?: string;
                /** @description Only types in this category. */
                category?: "triggers" | "messaging" | "calls" | "flow" | "ai" | "crm" | "integrations";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The matching node types. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        types?: components["schemas"]["WorkflowNodeTypeSummary"][];
                    };
                };
            };
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
        };
    };
    getWorkflowNodeType: {
        parameters: {
            query?: {
                /** @description `full` adds descriptions, examples and `output_example`. */
                detail?: "minimal" | "full";
            };
            header?: never;
            path: {
                /** @description A node type from `listWorkflowNodeTypes`, such as `whatsapp`. */
                node_type: components["parameters"]["WorkflowNodeTypeName"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The node type. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        type?: components["schemas"]["WorkflowNodeType"];
                    };
                };
            };
            400: components["responses"]["WorkflowBadRequest"];
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
            404: components["responses"]["WorkflowNotFound"];
        };
    };
    listWorkflowFieldOptions: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
                /** @description The value of the field this one depends on (`depends_on` in the node type), such as the chosen phone number id. */
                depends?: number;
            };
            header?: never;
            path: {
                /** @description A node type from `listWorkflowNodeTypes`, such as `whatsapp`. */
                node_type: components["parameters"]["WorkflowNodeTypeName"];
                /** @description A field name from `getWorkflowNodeType`. */
                field: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Up to 100 choices. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        options?: components["schemas"]["WorkflowOption"][];
                    };
                };
            };
            /** @description The field is not chosen from a list (`no_options`), or `depends` is not an id. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "no_options",
                     *       "error_description": "'to_number' is not chosen from a list here. Ask the user for the value.",
                     *       "request_id": "req_5d9a1f3e8b02"
                     *     }
                     */
                    "application/json": components["schemas"]["WorkflowError"];
                };
            };
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
            404: components["responses"]["WorkflowNotFound"];
        };
    };
    listWorkflows: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
                /** @description Rows per page. */
                limit?: number;
                /** @description The `next_cursor` from the previous page. Omit it on the first request. Pass it back unchanged. */
                cursor?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One page of workflows. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data?: components["schemas"]["WorkflowSummary"][];
                        has_more?: boolean;
                        next_cursor?: string | null;
                    };
                };
            };
            400: components["responses"]["WorkflowBadRequest"];
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
        };
    };
    createWorkflow: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description A non-empty name. */
                    name: string;
                    graph?: components["schemas"]["WorkflowGraph"];
                };
            };
        };
        responses: {
            /** @description The workflow was created. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        workflow?: components["schemas"]["Workflow"];
                        issues?: components["schemas"]["WorkflowIssues"];
                    };
                };
            };
            400: components["responses"]["WorkflowBadRequest"];
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
            /** @description `validation_failed`: the graph has a problem that blocks saving, such as an unknown node type or an edge to a missing node. Nothing was created. The problems are in `errors`. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkflowError"];
                };
            };
        };
    };
    listMemoryCallers: {
        parameters: {
            query?: {
                /** @description Part of a phone number or email address. */
                q?: string;
                /** @description `true` lists only callers whose number and email point at different people. */
                conflicts?: "true";
                /** @description How many callers to skip. */
                offset?: number;
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The callers. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        total?: number;
                        offset?: number;
                        limit?: number;
                        callers?: components["schemas"]["MemoryCaller"][];
                    };
                };
            };
            /** @description `offset` is not a number from 0 to 10000. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No Caller memory role, or caller memory is not on your plan. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getMemoryCaller: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description The caller's `id` from `listMemoryCallers`. */
                caller_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The caller and their memories. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MemoryCaller"] & {
                        identity_conflict_note?: string | null;
                        memories?: {
                            id?: number;
                            pool_id?: number;
                            pool_name?: string;
                            version?: number;
                            block_preview?: string;
                            profile?: {
                                [key: string]: unknown;
                            };
                            recent_interactions?: {
                                [key: string]: unknown;
                            }[];
                        }[];
                    };
                };
            };
            /** @description No Caller memory role, or caller memory is not on your plan. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No caller with that id in your organization. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getWorkflow: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
                /** @description `structure` leaves node `config` out. */
                view?: "structure" | "full";
            };
            header?: never;
            path: {
                /** @description Id of the workflow. */
                workflow_id: components["parameters"]["WorkflowId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The workflow. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        workflow?: components["schemas"]["Workflow"];
                    };
                };
            };
            400: components["responses"]["WorkflowBadRequest"];
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
            404: components["responses"]["WorkflowNotFound"];
        };
    };
    deleteWorkflow: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description Id of the workflow. */
                workflow_id: components["parameters"]["WorkflowId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The workflow was deleted. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        success?: boolean;
                        id?: number;
                        name?: string;
                    };
                };
            };
            400: components["responses"]["WorkflowBadRequest"];
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
            404: components["responses"]["WorkflowNotFound"];
        };
    };
    editWorkflow: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description Id of the workflow. */
                workflow_id: components["parameters"]["WorkflowId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description The `draft.revision` from your last `getWorkflow` or edit. */
                    revision: string;
                    ops: components["schemas"]["WorkflowOp"][];
                    /** @description Rename the workflow. */
                    name?: string;
                };
            };
        };
        responses: {
            /** @description The ops were applied. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @description The new revision. Use it for your next edit. */
                        revision?: string;
                        issues?: components["schemas"]["WorkflowIssues"];
                    };
                };
            };
            400: components["responses"]["WorkflowBadRequest"];
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
            404: components["responses"]["WorkflowNotFound"];
            /**
             * @description `revision_conflict`: the draft changed since you read it. The body
             *     has the current `revision`. Read the workflow again, then retry.
             *     `no_draft` or `not_draft`: there is no draft to edit.
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "revision_conflict",
                     *       "error_description": "The workflow changed since you read it. Read it again, then retry.",
                     *       "revision": "8c1d4e7a92f0",
                     *       "request_id": "req_7a3d9c2e5b18"
                     *     }
                     */
                    "application/json": components["schemas"]["WorkflowError"];
                };
            };
            /**
             * @description `invalid_op`: an op was refused. `op_index` and `hint` say which
             *     and why. `validation_failed`: the result would be unsafe to save,
             *     such as an unknown node type or an edge to a missing node. The
             *     problems are in `errors`. Nothing was saved.
             */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "error": "invalid_op",
                     *       "error_description": "No node 'send_helo' in this workflow.",
                     *       "op_index": 0,
                     *       "hint": "Read the workflow for its node ids.",
                     *       "request_id": "req_4b8f1e6a3c27"
                     *     }
                     */
                    "application/json": components["schemas"]["WorkflowError"];
                };
            };
        };
    };
    validateWorkflow: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description Id of the workflow. */
                workflow_id: components["parameters"]["WorkflowId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The errors and warnings. Errors block publish. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkflowIssues"];
                };
            };
            400: components["responses"]["WorkflowBadRequest"];
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
            404: components["responses"]["WorkflowNotFound"];
            /** @description `no_draft`: this workflow has no draft. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkflowError"];
                };
            };
        };
    };
    publishWorkflow: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description Id of the workflow. */
                workflow_id: components["parameters"]["WorkflowId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The draft is now live. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        workflow?: components["schemas"]["Workflow"];
                        warnings?: components["schemas"]["WorkflowIssue"][];
                    };
                };
            };
            400: components["responses"]["WorkflowBadRequest"];
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
            404: components["responses"]["WorkflowNotFound"];
            /** @description `no_draft`: there is no draft to publish. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkflowError"];
                };
            };
            /** @description `validation_failed`: the draft has errors. They are in `errors`. Fix them with `editWorkflow`, then publish again. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkflowError"];
                };
            };
        };
    };
    activateWorkflow: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description Id of the workflow. */
                workflow_id: components["parameters"]["WorkflowId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The workflow is active. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        workflow?: components["schemas"]["Workflow"];
                    };
                };
            };
            400: components["responses"]["WorkflowBadRequest"];
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
            404: components["responses"]["WorkflowNotFound"];
            /** @description `not_published`: publish the workflow first. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkflowError"];
                };
            };
        };
    };
    deactivateWorkflow: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description Id of the workflow. */
                workflow_id: components["parameters"]["WorkflowId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The workflow is paused. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        workflow?: components["schemas"]["Workflow"];
                    };
                };
            };
            400: components["responses"]["WorkflowBadRequest"];
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
            404: components["responses"]["WorkflowNotFound"];
            /** @description `not_published`: publish the workflow first. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkflowError"];
                };
            };
        };
    };
    testWorkflow: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description Id of the workflow. */
                workflow_id: components["parameters"]["WorkflowId"];
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The trigger data. Nodes read it as `{{ context.<trigger id>.<field> }}`. See `output_example` of the trigger node type for its shape. */
                    payload?: {
                        [key: string]: unknown;
                    };
                };
            };
        };
        responses: {
            /**
             * @description The run started. Poll `status_url` (also sent as the `Location`
             *     header) to see each step's result.
             */
            202: {
                headers: {
                    /** @description The path to poll, the same as `status_url`. */
                    Location?: string;
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "execution_id": 5120,
                     *       "status_url": "/api/v1/workflows/88/executions/5120"
                     *     }
                     */
                    "application/json": {
                        execution_id?: number;
                        /** @description The path of Get a workflow run for this run. */
                        status_url?: string;
                    };
                };
            };
            400: components["responses"]["WorkflowBadRequest"];
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
            404: components["responses"]["WorkflowNotFound"];
            /** @description `no_trigger`: the draft has no trigger node, or `no_draft`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WorkflowError"];
                };
            };
        };
    };
    listWorkflowExecutions: {
        parameters: {
            query?: {
                /** @description Only runs in this state. */
                state?: "running" | "waiting" | "completed" | "failed" | "cancelled";
                /** @description Only runs started by this call. */
                call_sid?: string;
                /** @description How many runs to return. */
                limit?: number;
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description Id of the workflow. */
                workflow_id: components["parameters"]["WorkflowId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The runs, newest first. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        executions?: components["schemas"]["WorkflowExecutionSummary"][];
                    };
                };
            };
            /** @description A filter is not valid. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
            404: components["responses"]["WorkflowNotFound"];
        };
    };
    cancelWorkflowExecutions: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of the workflow. */
                workflow_id: components["parameters"]["WorkflowId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "execution_ids": [
                 *         5012,
                 *         5013
                 *       ]
                 *     }
                 */
                "application/json": {
                    user_id?: components["schemas"]["ClientUserId"];
                    /** @description Run ids from `listWorkflowExecutions`. */
                    execution_ids: number[];
                };
            };
        };
        responses: {
            /** @description Which runs were stopped and which were skipped. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        cancelled?: number[];
                        /** @description Runs already finished, or not runs of this workflow. */
                        skipped?: number[];
                    };
                };
            };
            /** @description `execution_ids` is not a list of 1 to 100 run ids. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
            404: components["responses"]["WorkflowNotFound"];
        };
    };
    getWorkflowExecution: {
        parameters: {
            query?: {
                /**
                 * @description Reseller keys only: act as one of your clients by its user id. Omit
                 *     it to act on your own account.
                 *     [How acting for a client works](/docs/reseller/your-clients/acting-as-clients).
                 */
                user_id?: components["parameters"]["ClientUserId"];
            };
            header?: never;
            path: {
                /** @description Id of the workflow. */
                workflow_id: components["parameters"]["WorkflowId"];
                /** @description The `execution_id` from `testWorkflow` or `listWorkflowExecutions`. */
                execution_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The run. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        execution?: components["schemas"]["WorkflowExecution"];
                    };
                };
            };
            401: components["responses"]["WorkflowUnauthorized"];
            403: components["responses"]["WorkflowForbidden"];
            404: components["responses"]["WorkflowNotFound"];
        };
    };
    listWhatsappNumbers: {
        parameters: {
            query?: {
                /** @description Rows per page. */
                limit?: number;
                /** @description The `next_cursor` from the previous page. Omit it on the first request and pass it back unchanged. */
                cursor?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One page of numbers. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data?: components["schemas"]["WhatsappNumber"][];
                        has_more?: boolean;
                        next_cursor?: string | null;
                    };
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    importWhatsappNumbers: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "waba_id": "102938475610293",
                 *       "access_token": "EAAG...",
                 *       "phone_number_ids": [
                 *         "106540352242922"
                 *       ],
                 *       "app_secret": "3f9c..."
                 *     }
                 */
                "application/json": components["schemas"]["WhatsappImportRequest"];
            };
        };
        responses: {
            /** @description The connected numbers, and any that failed. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data?: (components["schemas"]["WhatsappNumber"] & {
                            /** @description This request turned replies on. It is `false` when you did not send `app_secret`, even if replies were already on for the number. */
                            receiving?: boolean;
                            /** @description Why replies could not be turned on, when they could not. */
                            receiving_error?: string | null;
                        })[];
                        failed?: components["schemas"]["WhatsappImportFailure"][];
                    };
                };
            };
            400: components["responses"]["WhatsappImportBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            500: components["responses"]["WhatsappServerError"];
            502: components["responses"]["WhatsappMetaUnreachable"];
        };
    };
    previewWhatsappNumbers: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Your WhatsApp Business Account id, from WhatsApp Manager. */
                    waba_id: string;
                    /** @description A Meta access token that never expires, with both WhatsApp permissions. */
                    access_token: string;
                };
            };
        };
        responses: {
            /** @description The numbers on the account. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data?: components["schemas"]["WhatsappPreviewNumber"][];
                    };
                };
            };
            400: components["responses"]["WhatsappImportBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            500: components["responses"]["WhatsappServerError"];
            502: components["responses"]["WhatsappMetaUnreachable"];
        };
    };
    getWhatsappNumber: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The number. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappNumber"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    listWhatsappTemplates: {
        parameters: {
            query?: {
                /**
                 * @description Show only templates with this review status, such as `approved`,
                 *     `pending` or `rejected`. Lower-case; omit it for all.
                 */
                status?: string;
                /** @description Rows per page. */
                limit?: number;
                /** @description The `next_cursor` from the previous page. */
                cursor?: string;
            };
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One page of templates. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data?: components["schemas"]["WhatsappTemplate"][];
                        has_more?: boolean;
                        next_cursor?: string | null;
                    };
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    createWhatsappTemplate: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Lower-case letters, digits and underscores, such as `order_update`. It must not be on the number already, in any language. */
                    name: string;
                    /** @description WhatsApp language code, such as `en`, `en_US` or `hi`. */
                    language: string;
                    /**
                     * @description `utility` is for an update the customer expects, such as an order or
                     *     appointment. `marketing` is for anything else. WhatsApp can change the
                     *     category when it reviews the template.
                     * @enum {string}
                     */
                    category: "marketing" | "utility";
                    /** @description Optional header text. It can hold one placeholder, `{{1}}`. Send `header` or `header_media`, not both. */
                    header?: string;
                    /**
                     * @description Optional image or document header. Upload the file with
                     *     `POST /whatsapp/media` first: the `media_id` works for 24
                     *     hours. A header image is JPEG, PNG or WebP, and a header
                     *     document is PDF, Word (.docx), Excel (.xlsx) or plain text.
                     *     A header file is at most 5 MB. The file becomes a public link,
                     *     because WhatsApp fetches header media from one, and every send
                     *     of the template shows it.
                     */
                    header_media?: {
                        /** @enum {string} */
                        type: "image" | "document";
                        /** @description The `media_id` from `POST /whatsapp/media`, uploaded with the same type and number. */
                        media_id: string;
                    };
                    /** @description Sample value for the header's `{{1}}`. Required when the header has one. */
                    header_example?: string;
                    /**
                     * @description The message text. Placeholders are numbered from `{{1}}` with no
                     *     gaps, such as `Hi {{1}}, your order {{2}} has shipped.`
                     */
                    body: string;
                    /** @description One sample value per body placeholder, in order. Required when the body has placeholders. */
                    body_examples?: string[];
                    /** @description Optional footer text, with no placeholders. */
                    footer?: string;
                    buttons?: {
                        /** @enum {string} */
                        type: "quick_reply" | "url" | "phone_number";
                        /** @description The button label. */
                        text: string;
                        /** @description Required for `url`. A fixed link, with no placeholder. */
                        url?: string;
                        /** @description Required for `phone_number`, in international format, such as `+919876543210`. */
                        phone_number?: string;
                    }[];
                };
            };
        };
        responses: {
            /** @description The template was created and is waiting for review. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappTemplate"];
                };
            };
            /**
             * @description `invalid_parameter`: the draft is not valid, and the message says what
             *     to change. `template_rejected`: WhatsApp refused the template's
             *     content, and the message gives WhatsApp's reason.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            /**
             * @description `number_not_found`: the number is not yours. `media_not_found`: no
             *     upload of that type has that `media_id` on this number, or it is
             *     older than 24 hours.
             */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            /**
             * @description `template_exists`: a template with this name is already on the number,
             *     in any language. `not_supported`: this number cannot create templates.
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            500: components["responses"]["WhatsappServerError"];
            502: components["responses"]["WhatsappUpstream"];
        };
    };
    syncWhatsappTemplates: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The templates were synced. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappTemplateSyncResult"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            /**
             * @description `not_supported`: this number cannot sync templates.
             *     `sync_in_progress`: a sync of this number is already running.
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            429: components["responses"]["WhatsappTooManyRequests"];
            500: components["responses"]["WhatsappServerError"];
            502: components["responses"]["WhatsappUpstream"];
            503: components["responses"]["WhatsappUnavailable"];
        };
    };
    deleteWhatsappTemplate: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
                /** @description The template's `id` from `listWhatsappTemplates`. */
                template_id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The template was deleted. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        id?: number;
                        deleted?: boolean;
                    };
                };
            };
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            /**
             * @description `template_in_use`: a campaign uses this template, so nothing was
             *     deleted. `template_not_synced`: the template has no WhatsApp id yet:
             *     run `syncWhatsappTemplates`, then try again. `not_supported`: this
             *     number cannot delete templates.
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            500: components["responses"]["WhatsappServerError"];
            502: components["responses"]["WhatsappUpstream"];
        };
    };
    getWhatsappCalling: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The calling state and checks. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappCallingSettings"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            /** @description `not_supported`: this number is not a Meta Cloud WhatsApp number. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            500: components["responses"]["WhatsappServerError"];
        };
    };
    setWhatsappCalling: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "enabled": true
                 *     }
                 */
                "application/json": {
                    /** @description `true` to turn calling on, `false` to turn it off. */
                    enabled: boolean;
                };
            };
        };
        responses: {
            /** @description The new calling state. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappCallingUpdate"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            /**
             * @description `not_supported`: this number is not a Meta Cloud number.
             *     `calling_refused`: a blocking check did not pass, so calling stays
             *     off.
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            500: components["responses"]["WhatsappServerError"];
            502: components["responses"]["WhatsappUpstream"];
        };
    };
    listWhatsappConversations: {
        parameters: {
            query?: {
                /** @description `needs_person` is a person-owned or paused conversation. `window_closed` is one you can only reach with a template. */
                filter?: "all" | "unread" | "needs_person" | "agent" | "failed" | "window_closed" | "campaign_replies";
                /** @description Search the customer's name, phone number and message text. */
                q?: string;
                /**
                 * @description An ISO 8601 date and time, such as `2026-10-01T09:00:00+00:00`. Returns
                 *     conversations with a change at or after it. No offset means UTC.
                 */
                updated_since?: string;
                /** @description Rows per page. */
                limit?: number;
                /** @description The `next_cursor` from the previous page. */
                cursor?: string;
            };
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One page of conversations. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data?: components["schemas"]["WhatsappConversation"][];
                        has_more?: boolean;
                        next_cursor?: string | null;
                    };
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    getWhatsappConversation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description A conversation id: the number id, a dash, then the customer's phone
                 *     digits, such as `412-919876543210`. From
                 *     [listWhatsappConversations](/docs/api-reference/whatsapp/listWhatsappConversations).
                 */
                conversation_id: components["parameters"]["WhatsappConversationId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The conversation. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappConversation"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    takeOverWhatsappConversation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description A conversation id: the number id, a dash, then the customer's phone
                 *     digits, such as `412-919876543210`. From
                 *     [listWhatsappConversations](/docs/api-reference/whatsapp/listWhatsappConversations).
                 */
                conversation_id: components["parameters"]["WhatsappConversationId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The conversation, now owned by a person. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappConversation"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    handBackWhatsappConversation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description A conversation id: the number id, a dash, then the customer's phone
                 *     digits, such as `412-919876543210`. From
                 *     [listWhatsappConversations](/docs/api-reference/whatsapp/listWhatsappConversations).
                 */
                conversation_id: components["parameters"]["WhatsappConversationId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The conversation, now owned by the agent again. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappConversation"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    listWhatsappMessages: {
        parameters: {
            query: {
                /** @description The conversation to read. */
                conversation_id: string;
                /** @description Return messages newer than this message id. `next_cursor` is null in this mode. */
                after?: number;
                /** @description Rows per page. */
                limit?: number;
                /** @description The `next_cursor` from the previous page. Do not combine it with `after`. */
                cursor?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One page of messages. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data?: components["schemas"]["WhatsappMessage"][];
                        has_more?: boolean;
                        next_cursor?: string | null;
                    };
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    sendWhatsappMessage: {
        parameters: {
            query?: never;
            header: {
                /**
                 * @description A unique string you choose, up to 255 characters. Required on this
                 *     route. The same key with the same body replays the first answer for
                 *     24 hours instead of acting twice. A different body with the same key
                 *     answers `409`.
                 */
                "Idempotency-Key": components["parameters"]["WhatsappIdempotencyKey"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description The number to send from. */
                    phone_number_id: number;
                    /** @description The customer's number in international format, such as `+15551234567`. */
                    to: string;
                    /** @enum {string} */
                    type: "text" | "template" | "image" | "document";
                    /** @description Required when `type` is `text`. */
                    text?: string;
                    /** @description Required when `type` is `template`. */
                    template?: {
                        /** @description An approved template on this number, from `listWhatsappTemplates`. */
                        id: number;
                        /**
                         * @description One value per field in the template's `fields`. Keys are
                         *     those field keys. String, number or null values.
                         */
                        params?: {
                            [key: string]: unknown;
                        };
                    };
                    /** @description Required when `type` is `image` or `document`. */
                    media?: {
                        /** @description The `media_id` from `uploadWhatsappMedia`, uploaded within the last 24 hours. */
                        media_id: string;
                        caption?: string;
                    };
                    /** @description A message id in the same conversation to quote. Not allowed with a template. */
                    reply_to?: number;
                    /**
                     * @description Stop the agent answering this conversation and let a person run it.
                     * @default false
                     */
                    take_over?: boolean;
                };
            };
        };
        responses: {
            /**
             * @description The message was accepted. A provider failure that still created the
             *     row also returns `201`, with `status: "failed"` and a `failure`
             *     reason.
             */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappMessageDetail"];
                };
            };
            /**
             * @description A bad body or a missing `Idempotency-Key`. `code` says which:
             *     `idempotency_key_missing`, `invalid_idempotency_key`,
             *     `invalid_json`, `invalid_parameter`, `missing_fields` (the response
             *     `fields` lists what a template still needs), `bad_reply_target` or
             *     `template_header_missing`.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            401: components["responses"]["WhatsappUnauthorized"];
            402: components["responses"]["WhatsappPaymentRequired"];
            403: components["responses"]["WhatsappForbidden"];
            /** @description `number_not_found`, `template_not_found` or `media_not_found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            /**
             * @description `not_supported` (this number cannot send that type), `window_closed`
             *     (send a template instead), `opted_out`, or `idempotency_key_reused`
             *     (the same key with a different body).
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            500: components["responses"]["WhatsappServerError"];
            502: components["responses"]["WhatsappUpstream"];
            503: components["responses"]["WhatsappUnavailable"];
        };
    };
    getWhatsappMessage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of a message, from `listWhatsappMessages` or a send response. */
                message_id: components["parameters"]["WhatsappMessageId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The message. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappMessageDetail"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    uploadWhatsappMedia: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": {
                    /** @description The number that will send the file. */
                    phone_number_id: number;
                    /** @enum {string} */
                    type: "image" | "document";
                    /**
                     * Format: binary
                     * @description The file to upload.
                     */
                    file: string;
                };
            };
        };
        responses: {
            /** @description The uploaded file. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappMediaUpload"];
                };
            };
            /**
             * @description `invalid_parameter`, or a refused file: `empty_file`,
             *     `file_too_large` or `unsupported_file`.
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            /** @description `not_supported`: this number cannot send that type. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            500: components["responses"]["WhatsappServerError"];
        };
    };
    listWhatsappOptOuts: {
        parameters: {
            query?: {
                /** @description `true` for active only, `false` for lifted only, `all` for both. */
                active?: true | false | "all";
                /** @description Find one customer by any spelling of their number. */
                customer?: string;
                /** @description Rows per page. */
                limit?: number;
                /** @description The `next_cursor` from the previous page. */
                cursor?: string;
            };
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One page of opt-outs. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data?: components["schemas"]["WhatsappOptOut"][];
                        has_more?: boolean;
                        next_cursor?: string | null;
                    };
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    addWhatsappOptOut: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "customer": "+15551234567",
                 *       "note": "Asked to stop on the call."
                 *     }
                 */
                "application/json": {
                    /** @description The customer's number in international format, such as `+15551234567`. */
                    customer: string;
                    /** @description A note for your team. */
                    note?: string;
                };
            };
        };
        responses: {
            /** @description The customer was already blocked. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappOptOut"];
                };
            };
            /** @description The block was created. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappOptOut"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    getWhatsappNumberSettings: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The number's settings. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappNumberSettings"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    updateWhatsappNumberSettings: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "agent_replies": true,
                 *       "touches": {
                 *         "typing": true,
                 *         "buttons": false
                 *       },
                 *       "automation": {
                 *         "prompts": [
                 *           "Book a demo",
                 *           "Talk to sales"
                 *         ],
                 *         "commands": [
                 *           {
                 *             "name": "help",
                 *             "description": "Get help with your order"
                 *           }
                 *         ]
                 *       }
                 *     }
                 */
                "application/json": {
                    /** @description The number's name in your workspace. WhatsApp's display name does not change. */
                    name?: string;
                    /** @description Whether the agent answers customers' messages on this number. */
                    agent_replies?: boolean;
                    touches?: components["schemas"]["WhatsappTouchesInput"];
                    /** @description `true` to accept the voice note rate when turning `voice` on. */
                    acknowledge_voice_charges?: boolean;
                    automation?: components["schemas"]["WhatsappAutomation"];
                };
            };
        };
        responses: {
            /** @description The number's settings after the change. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappNumberSettings"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            409: components["responses"]["WhatsappConflict"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    registerWhatsappNumber: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "pin": "123456"
                 *     }
                 */
                "application/json": {
                    /** @description The 6-digit two-step verification PIN, as text. */
                    pin: string;
                };
            };
        };
        responses: {
            /** @description The number is registered. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        registered?: boolean;
                        message?: string;
                    };
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            409: components["responses"]["WhatsappConflict"];
            500: components["responses"]["WhatsappServerError"];
            502: components["responses"]["WhatsappMetaRefused"];
        };
    };
    listWhatsappBlockedContacts: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The blocked contacts. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "data": [
                     *         "+15551234567"
                     *       ]
                     *     }
                     */
                    "application/json": {
                        /** @description Numbers in international format. */
                        data?: string[];
                    };
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            409: components["responses"]["WhatsappConflict"];
            500: components["responses"]["WhatsappServerError"];
            502: components["responses"]["WhatsappMetaRefused"];
        };
    };
    blockWhatsappContacts: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "customers": [
                 *         "+15551234567"
                 *       ]
                 *     }
                 */
                "application/json": {
                    /** @description Customers' numbers in international format, such as `+15551234567`. */
                    customers: string[];
                };
            };
        };
        responses: {
            /** @description Who was blocked. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        blocked?: string[];
                        failed?: string[];
                    };
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            409: components["responses"]["WhatsappConflict"];
            500: components["responses"]["WhatsappServerError"];
            502: components["responses"]["WhatsappMetaRefused"];
        };
    };
    unblockWhatsappContacts: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "customers": [
                 *         "+15551234567"
                 *       ]
                 *     }
                 */
                "application/json": {
                    /** @description Customers' numbers in international format, such as `+15551234567`. */
                    customers: string[];
                };
            };
        };
        responses: {
            /** @description Who was unblocked. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        unblocked?: string[];
                    };
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            409: components["responses"]["WhatsappConflict"];
            500: components["responses"]["WhatsappServerError"];
            502: components["responses"]["WhatsappMetaRefused"];
        };
    };
    getWhatsappNumberInsights: {
        parameters: {
            query?: {
                /** @description How many days, ending now. */
                days?: 7 | 30 | 90;
            };
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The number's insights. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappNumberInsights"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    liftWhatsappOptOut: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /**
                 * @description Id of a WhatsApp number in your workspace, from
                 *     [listWhatsappNumbers](/docs/api-reference/whatsapp/listWhatsappNumbers).
                 *     A number in another workspace answers `404`.
                 */
                number_id: components["parameters"]["WhatsappNumberId"];
                /**
                 * @description Id of an active opt-out entry, from `listWhatsappOptOuts`. An id an
                 *     opt-out had before December 2026 (`previous_id`) is accepted too.
                 */
                opt_out_id: components["parameters"]["WhatsappOptOutId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The block was lifted. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappOptOut"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            /** @description `number_not_found`, or `opt_out_not_found` when there is no active block with that id on this number. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            /** @description `customer_opt_out`: the customer opted out themselves, so only they can opt back in. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            500: components["responses"]["WhatsappServerError"];
        };
    };
    listWhatsappCampaigns: {
        parameters: {
            query?: {
                /** @description Show only campaigns in this state. */
                status?: "draft" | "scheduled" | "in_progress" | "paused" | "completed" | "failed" | "cancelled";
                /** @description Show only campaigns on this number. */
                phone_number_id?: number;
                /** @description Rows per page. */
                limit?: number;
                /** @description The `next_cursor` from the previous page. */
                cursor?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One page of campaigns. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data?: components["schemas"]["WhatsappCampaign"][];
                        has_more?: boolean;
                        next_cursor?: string | null;
                    };
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    createWhatsappCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example {
                 *       "name": "October promo",
                 *       "phone_number_id": 412,
                 *       "template_id": 3676,
                 *       "campaign_mode": "broadcast"
                 *     }
                 */
                "application/json": {
                    name: string;
                    phone_number_id: number;
                    /** @description An approved template on that number. */
                    template_id: number;
                    /**
                     * @description `broadcast_reply` lets the agent answer replies. It needs an agent.
                     * @default broadcast
                     * @enum {string}
                     */
                    campaign_mode?: "broadcast" | "broadcast_reply";
                    /** @description The agent that answers replies. */
                    agent_id?: number;
                    /**
                     * @default csv
                     * @enum {string}
                     */
                    data_source?: "csv" | "webhook";
                    /** @default false */
                    is_dynamic?: boolean;
                    /** @description Template field to contact field or static text. */
                    variable_mapping?: {
                        [key: string]: unknown;
                    };
                };
            };
        };
        responses: {
            /** @description The draft campaign. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappCampaign"];
                };
            };
            /**
             * @description `invalid_parameter`, `invalid_json`, `not_supported` (a scheduling
             *     field), or `invalid_request` (a `broadcast_reply` campaign with no
             *     agent).
             */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            /** @description `number_not_found`, `template_not_found` or `agent_not_found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            500: components["responses"]["WhatsappServerError"];
        };
    };
    getWhatsappCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of a WhatsApp campaign, from `listWhatsappCampaigns`. */
                campaign_id: components["parameters"]["WhatsappCampaignId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The campaign with analytics. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappCampaign"] & {
                        analytics?: components["schemas"]["WhatsappCampaignAnalytics"];
                    };
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    listWhatsappCampaignContacts: {
        parameters: {
            query?: {
                /** @description Show only contacts in this state. */
                status?: "pending" | "sent" | "delivered" | "read" | "replied" | "failed" | "skipped" | "opted_out";
                /** @description Rows per page. */
                limit?: number;
                /** @description The `next_cursor` from the previous page. */
                cursor?: string;
            };
            header?: never;
            path: {
                /** @description Id of a WhatsApp campaign, from `listWhatsappCampaigns`. */
                campaign_id: components["parameters"]["WhatsappCampaignId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description One page of contacts. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data?: components["schemas"]["WhatsappCampaignContact"][];
                        has_more?: boolean;
                        next_cursor?: string | null;
                    };
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            500: components["responses"]["WhatsappServerError"];
        };
    };
    addWhatsappCampaignContacts: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of a WhatsApp campaign, from `listWhatsappCampaigns`. */
                campaign_id: components["parameters"]["WhatsappCampaignId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                /**
                 * @example [
                 *       {
                 *         "phone_number": "+15551234567",
                 *         "contact_name": "Demo User"
                 *       },
                 *       {
                 *         "phone_number": "+15557654321",
                 *         "contact_name": "Second User"
                 *       }
                 *     ]
                 */
                "application/json": components["schemas"]["WhatsappCampaignContactInput"] | components["schemas"]["WhatsappCampaignContactInput"][];
            };
        };
        responses: {
            /** @description What happened to each contact. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappContactImportResult"];
                };
            };
            /** @description `invalid_json`: the body is not one contact object or an array of 1 to 500. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            /** @description `invalid_transition`: the campaign is paused, completed, failed or canceled, and takes no new contacts. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            500: components["responses"]["WhatsappServerError"];
        };
    };
    launchWhatsappCampaign: {
        parameters: {
            query?: never;
            header: {
                /**
                 * @description A unique string you choose, up to 255 characters. Required on this
                 *     route. The same key with the same body replays the first answer for
                 *     24 hours instead of acting twice. A different body with the same key
                 *     answers `409`.
                 */
                "Idempotency-Key": components["parameters"]["WhatsappIdempotencyKey"];
            };
            path: {
                /** @description Id of a WhatsApp campaign, from `listWhatsappCampaigns`. */
                campaign_id: components["parameters"]["WhatsappCampaignId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The campaign, with the number of contacts queued. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappCampaign"] & {
                        enqueued?: number;
                    };
                };
            };
            /** @description `idempotency_key_missing` or `invalid_idempotency_key`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            401: components["responses"]["WhatsappUnauthorized"];
            402: components["responses"]["WhatsappPaymentRequired"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            /**
             * @description `invalid_transition` (not a draft), `no_contacts` (nothing to send),
             *     or `idempotency_key_reused`.
             */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            500: components["responses"]["WhatsappServerError"];
        };
    };
    pauseWhatsappCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of a WhatsApp campaign, from `listWhatsappCampaigns`. */
                campaign_id: components["parameters"]["WhatsappCampaignId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The paused campaign. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappCampaign"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            /** @description `invalid_transition`: only an in-progress campaign can be paused. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            500: components["responses"]["WhatsappServerError"];
        };
    };
    resumeWhatsappCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of a WhatsApp campaign, from `listWhatsappCampaigns`. */
                campaign_id: components["parameters"]["WhatsappCampaignId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The resumed campaign. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappCampaign"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            402: components["responses"]["WhatsappPaymentRequired"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            /** @description `invalid_transition`: only a paused campaign can be resumed. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            500: components["responses"]["WhatsappServerError"];
        };
    };
    cancelWhatsappCampaign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Id of a WhatsApp campaign, from `listWhatsappCampaigns`. */
                campaign_id: components["parameters"]["WhatsappCampaignId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The canceled campaign. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappCampaign"];
                };
            };
            400: components["responses"]["WhatsappBadRequest"];
            401: components["responses"]["WhatsappUnauthorized"];
            403: components["responses"]["WhatsappForbidden"];
            404: components["responses"]["WhatsappNotFound"];
            /** @description `invalid_transition`: the campaign is completed or already canceled. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WhatsappError"];
                };
            };
            500: components["responses"]["WhatsappServerError"];
        };
    };
}
