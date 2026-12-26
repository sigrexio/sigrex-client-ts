# Sigrex API TypeScript Client

A fully-typed, isomorphic, zero-dependency TypeScript API client for the **Sigrex API** with built-in support for automatic request signing (HMAC-SHA256 and custom signers like ML-DSA44).

---

## Features

- **Fully Typed**: Generated directly from the [Sigrex OpenAPI Specification](https://docs.sigrex.io/api-reference). Every request payload and response body is strongly-typed.
- **Isomorphic**: Works in Node.js, browsers, Cloudflare Workers, Edge runtimes, and other JS environments.
- **Automatic Request Signing**: Automatically calculates and attaches required headers (`api-key`, `timestamp`, `signature`) to every request.
- **Flexible Signatures**: Supports standard **HMAC-SHA256** and provides a callback interface for custom signers (e.g., **ML-DSA44**).
- **Clean API Hierarchy**: Logical grouping of methods matching the API tag hierarchy (e.g., `client.strategies.llmSessions.list()`).

---

## Installation

```bash
# npm
npm install @sigrex/client

# Deno
deno add @sigrex/client
```

When using Deno, import directly from the JSR scope:

```typescript
import { SigrexClient } from "jsr:@sigrex/client";
```

---

## Quick Start (HMAC-SHA256)

To get started, instantiate the `SigrexClient` using your public **API key** and private **API secret**. All HTTP requests are automatically signed and sent using native `fetch`.

```typescript
import { SigrexClient } from '@sigrex/client';

const client = new SigrexClient({
  apiKey: 'YOUR_PUBLIC_API_KEY',
  apiSecret: 'YOUR_PRIVATE_API_SECRET',
});

// Example: Retrieve all exchanges
async function getExchanges() {
  try {
    const exchanges = await client.exchanges.list({ enabled: true });
    console.log('Exchanges:', exchanges);
  } catch (error) {
    console.error('Error fetching exchanges:', error);
  }
}

getExchanges();
```

---

## Advanced: Post-Quantum Signatures (ML-DSA44)

The Sigrex API supports post-quantum **ML-DSA44** signature authentication. You can provide a custom `signer` callback function to sign requests using `@oqs/liboqs-js` (or any other cryptographic engine) without adding heavy WebAssembly or native binaries to your core dependencies.

```typescript
import { SigrexClient } from '@sigrex/client';
import { createMLDSA44 } from '@oqs/liboqs-js';

const PRIVATE_KEY_B64 = 'YOUR_PRIVATE_KEY_BASE64';

const client = new SigrexClient({
  apiKey: 'YOUR_PUBLIC_API_KEY',
  signer: async (message: string) => {
    // Initialize ML-DSA44 signer
    const sig = await createMLDSA44();
  
    // Sign the message payload
    const messageBytes = new TextEncoder().encode(message);
    const signature = sig.sign(
      messageBytes,
      Uint8Array.from(Buffer.from(PRIVATE_KEY_B64, 'base64'))
    );
  
    // Convert signature to base64
    const signatureB64 = Buffer.from(signature).toString('base64');
  
    // Clean up
    sig.destroy();
  
    return signatureB64;
  }
});

// Example: Get active LLM Sessions
async function getLLMSessions() {
  const sessions = await client.strategies.llmSessions.list();
  console.log('Sessions:', sessions);
}
```

---

## API Reference

The client exposes nested namespaces to make finding endpoints easy and intuitive. Methods that return a list (or a paginated `{ total, data }` result) start with `list`, and methods that return a single item start with `get`:

### 1. Exchanges

Exposes CEX, DEX, and Prediction exchanges.

- `client.exchanges.list(queryParams?)`
- `client.exchanges.listCex()`
- `client.exchanges.listDex(chain)`
- `client.exchanges.listPrediction()`
- `client.exchanges.listWithExchangeRate()`

### 2. Strategies

Exposes LLM Sessions, Code Strategies, and Reactions (both LLM and Code).

- **LLM Sessions**:
  - `client.strategies.llmSessions.list()`
  - `client.strategies.llmSessions.create(body)`
  - `client.strategies.llmSessions.get(id)`
  - `client.strategies.llmSessions.update(id, body)`
  - `client.strategies.llmSessions.delete(id)`
  - `client.strategies.llmSessions.status(id, body)` (Enable/disable session)
  - `client.strategies.llmSessions.public(id, body)` (Set visibility)
  - `client.strategies.llmSessions.listFolder()`
  - `client.strategies.llmSessions.createFolder(body)`
- **Code Strategies**:
  - `client.strategies.code.list()`
  - `client.strategies.code.create(body)`
  - `client.strategies.code.get(id)`
  - `client.strategies.code.update(id, body)`
  - `client.strategies.code.delete(id)`
- **Reactions (LLM)**:
  - `client.strategies.reactions.llm.list()`
  - `client.strategies.reactions.llm.create(body)`
- **Reactions (Code)**:
  - `client.strategies.reactions.code.list()`
  - `client.strategies.reactions.code.create(body)`

### 3. Agents

Exposes AI agents that trade on their own within a **mandate**: what they may trade, how much they may risk and when they have to ask you. Agents are in beta. On `paper` they trade with simulated money; on `live` they place **real orders**.

- **Agent**:
  - `client.agents.list()`, `client.agents.create(body)`, `client.agents.get(id)`
  - `client.agents.update(id, body)` (Name, LLM, folder and settings), `client.agents.delete(id)`
  - `client.agents.getUsage()` (What your plan still allows)
  - `client.agents.start(id, { mandateVersion })`, `client.agents.stop(id, { closeAll, reason })`
- **Folders**:
  - `client.agents.listFolder()`, `client.agents.listFolderRoot()` (The agents in no folder), `client.agents.getFolder(id)` (With its agents)
  - `client.agents.createFolder({ name })`, `client.agents.updateFolder(id, { name })`, `client.agents.deleteFolder(id)` (Only an empty one)
  - Move an agent with `client.agents.update(id, { folderId })`; `null` takes it out of its folder
- **Chat**:
  - `client.agents.sendMessage(id, { prompt, timezone })` (Queued: the reply arrives in the chat)
  - `client.agents.getRun(id)`, `client.agents.stopRun(id)`
  - `client.agents.listMessages(id, { before, limit })`, `client.agents.listMessageSteps(id, messageId)`
  - `client.agents.listQuestions(id)` (What it asks you, with options; empty when nothing is open)
  - `client.agents.answerQuestions(id, questionId, { answers })` (One answer per question, `null` for a skipped one; starts a run), `client.agents.cancelQuestions(id, questionId)`
- **Mandate**:
  - `client.agents.updateMandate(id, { mandate, mandateVersion, reason })`, `client.agents.listMandateVersions(id)`
  - `client.agents.listChanges(id, { status })`, `client.agents.acceptChange(id, changeId)`, `client.agents.rejectChange(id, changeId, { reason })`
  - `client.agents.listDataWebhooks(id)`, `client.agents.updateDataWebhook(id, hookId, { on })`
  - `client.agents.listBotWebhooks(id)`, `client.agents.updateBotWebhook(id, hookId, { on })` (Its live trades go out as signals there)
  - `client.agents.update(id, { paperSignals: true })` (Its paper trades go there too; the bots then trade real money on them)
- **Team**:
  - `client.agents.getTeam(id)`, `client.agents.updateTeam(id, { trading, traderAgentId, maxAtRisk, maxDailyLoss, currency })`
  - `client.agents.addTeammate(id, agentId)`, `client.agents.removeTeammate(id, agentId)` (Up to 5 agents; an agent is in one team at most)
- **Requests** (Changes to your own strategies and data for your Data Webhooks, when you let it ask first):
  - `client.agents.listRequests(id)`, `client.agents.getRequest(id, requestId)` (With the old and new prompt or code, or the data)
  - `client.agents.acceptRequest(id, requestId)`, `client.agents.rejectRequest(id, requestId, { reason })`
- **Orders & Positions**:
  - `client.agents.listOrders(id, { status, before, limit })`, `client.agents.approveOrder(id, orderId)`, `client.agents.rejectOrder(id, orderId, { reason })`, `client.agents.cancelLimitOrder(id, orderId)` (one that waits for its price: status `resting`)
  - `client.agents.listPositions(id, { status })`, `client.agents.getRisk(id)`, `client.agents.getResults(id)`
  - `client.agents.closePosition(id, positionId)` (At the market, in every status; the agent won't open it again on its own), `client.agents.cancelStopOrder(id, positionId, stopId)`
- **Playbook**: `client.agents.getPlaybook(id)`, `client.agents.publishPlaybook(id, {isPublic: true})`, `client.agents.acceptPlaybook(id, versionId)`, `client.agents.rejectPlaybook(id, versionId)`
- **Code Strategies**:
  - `client.agents.listStrategies(id)`, `client.agents.getStrategy(id, strategyId)`, `client.agents.deleteStrategy(id, strategyId)`
  - `client.agents.startStrategy(id, strategyId)`, `client.agents.stopStrategy(id, strategyId, { reason })`
  - `client.agents.acceptStrategyVersion(id, strategyId, versionId)`, `client.agents.rejectStrategyVersion(id, strategyId, versionId, { reason })`
- **Wake-ups**: `client.agents.listWakes(id, { all: '1' })`, `client.agents.confirmWake(id, wakeId)`, `client.agents.cancelWake(id, wakeId)`
- **Activity & Memory**: `client.agents.listEvents(id, { before, limit })`, `client.agents.getStorage(id)`, `client.agents.clearStorage(id)`

```typescript
// Example: Set up an agent by talking to it, then start it on the mandate you checked
const agent = await client.agents.create({ name: 'BTC agent', llmApiKeyId: 7 });

await client.agents.sendMessage(agent.id!, {
  prompt: 'Trade BTC only, on paper. Max €500 at risk. Stop if I lose €100 in a day. Ask me above €200 per trade.',
  timezone: 'Europe/Berlin',
});

const waitForReply = async () => {
  while ((await client.agents.getRun(agent.id!)).running) {
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }
};
await waitForReply();

// It asks for what is missing: let your user answer each question
// with { choices: [0] }, { custom: 'Their own words' }, or null to skip it
const [questions] = await client.agents.listQuestions(agent.id!);
if (questions) {
  const answers = [];
  for (const step of questions.steps!) answers.push(await askYourUser(step));
  await client.agents.answerQuestions(agent.id!, questions.id!, { answers });
  await waitForReply();
}

// Read what it drafted
const { mandate, mandateVersion } = await client.agents.get(agent.id!);
console.log(mandate?.mode, mandate?.risk);

// It trades on its own from here on
await client.agents.start(agent.id!, { mandateVersion });
```

### 4. Signal Bots

- **CEX Bots**: `client.bots.cex.list()`, `client.bots.cex.create()`, etc.
- **DEX Bots**: `client.bots.dex.list()`, `client.bots.dex.create()`, etc.
- **Prediction Bots**: `client.bots.prediction.list()`, `client.bots.prediction.create()`, etc.

### 5. Webhooks

- **Bot Hooks**: `client.webhooks.bot.list()`, `client.webhooks.bot.create()`, etc.
- **Data Hooks**: `client.webhooks.data.list()`, `client.webhooks.data.create()`, etc.

### 6. API Keys Management

Exposes key endpoints for managing third-party LLM and CEX keys securely.

- **Exchange Keys**: `client.apiKeys.exchange.list()`, `client.apiKeys.exchange.create()`, etc.
- **LLM Keys**: `client.apiKeys.llm.list()`, `client.apiKeys.llm.create()`, etc.
- **Prediction Keys**: `client.apiKeys.prediction.list()`, `client.apiKeys.prediction.create()`, etc.

### 7. Account

Exposes the authenticated user's account and friendships.

- `client.account.getMe()` (Account with package and subscription details)
- `client.account.listAllFriend(status)` (All friendships, sent and received)
- `client.account.listFriend(status, side, { page, limit })` (Paginated)
- `client.account.listFriendRejected({ page, limit })` (Paginated, received requests that were rejected)

`status` is one of `'pending' | 'accepted' | 'rejected'`; `side` is one of `'sent' | 'received' | 'both'`.

### 8. Logs

Exposes signal, transaction, data, and error logs. Every method except `get(id)` is paginated: `page` (starting at 1) and `limit` are required (`limit` is capped at 100), and the response is `{ total, data }`.

- **Signal Logs**:
  - `client.logs.signal.list({ page, limit })`
  - `client.logs.signal.listHook(hookId, { page, limit })` (Bot hook)
  - `client.logs.signal.listBySource(source, { page, limit })`
  - `client.logs.signal.listBySourceAndId(source, id, { page, limit })`
  - `source`: `'webhook' | 'email' | 'telegram' | 'llm-session' | 'code-strategy' | 'llm-reaction' | 'code-reaction' | 'mcp' | 'agent'`
- **Transaction Logs**:
  - `client.logs.transaction.list({ page, limit })`
  - `client.logs.transaction.listSignalBot(type, service, id, { page, limit })` (Signal bot)
  - `client.logs.transaction.get(id)`
  - `type`: `'cex' | 'dex'`; `service`: `'spot' | 'futures' | 'stock' | 'prediction'`
- **Data Logs**:
  - `client.logs.data.list({ page, limit })`
  - `client.logs.data.listHook(hookId, { page, limit })` (Data hook)
- **Error Logs**:
  - `client.logs.error.list({ page, limit })`
  - `client.logs.error.listBySourceAndId(source, id, { page, limit })`
  - `client.logs.error.get(id)`
  - `source`: `'llm-session' | 'code-strategy' | 'llm-reaction' | 'code-reaction' | 'data-hook' | 'bot-hook' | 'invoice' | 'cex-signal-bot' | 'dex-signal-bot' | 'prediction-signal-bot'`

```typescript
// Example: Page through the signal logs of an LLM session
const { total, data } = await client.logs.signal.listBySourceAndId('llm-session', 'SESSION_ID', {
  page: 1,
  limit: 50,
});
console.log(`Showing ${data?.length} of ${total} signal logs`);
```

---

## Error Handling

All failed HTTP requests (status code outside `2xx`) throw a `SigrexError`. You can inspect the error's status code, status message, and API-returned error details:

```typescript
import { SigrexError } from '@sigrex/client';

try {
  await client.strategies.llmSessions.delete('non-existent-id');
} catch (error) {
  if (error instanceof SigrexError) {
    console.error(`API Error [${error.status}]: ${error.message}`);
    console.error('Raw Body:', error.body);
  } else {
    console.error('Network or other error:', error);
  }
}
```

---

## License

MIT
