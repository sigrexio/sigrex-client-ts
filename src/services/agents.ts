import { SigrexBaseClient } from '../client.js';
import { paths } from '../types.js';

export class AgentsService {
  constructor(private client: SigrexBaseClient) {}

  /**
   * Get all agents
   */
  async list(): Promise<paths['/api/v2/agents']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents`,
      
      
    });
  }
      

  /**
   * Create an agent
   *
   * A new agent is a draft: describe its mandate in its chat (/messages) or set it yourself (/mandate), then start it.
   */
  async create(body: NonNullable<paths['/api/v2/agents']['post']['requestBody']>['content']['application/json']): Promise<paths['/api/v2/agents']['post']['responses']['201']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents']['post']['responses']['201']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents`,
      body,
      
    });
  }
      

  /**
   * Get what your agents may still create
   *
   * Code strategies are shared between you and your agents under your plan; price wake-ups share your plan's price alerts.
   */
  async getUsage(): Promise<paths['/api/v2/agents/usage']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/usage']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/usage`,
      
      
    });
  }
      

  /**
   * Get all agent folders
   */
  async listFolder(): Promise<paths['/api/v2/agents/folder']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/folder']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/folder`,
      
      
    });
  }
      

  /**
   * Create an agent folder
   *
   * Without a name it gets a random one. Put an agent in it with folderId when you create or update the agent.
   */
  async createFolder(body?: NonNullable<paths['/api/v2/agents/folder']['post']['requestBody']>['content']['application/json']): Promise<paths['/api/v2/agents/folder']['post']['responses']['201']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/folder']['post']['responses']['201']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/folder`,
      body,
      
    });
  }
      

  /**
   * Get the agents that are in no folder
   */
  async listFolderRoot(): Promise<paths['/api/v2/agents/folder/root']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/folder/root']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/folder/root`,
      
      
    });
  }
      

  /**
   * Get an agent folder with its agents
   */
  async getFolder(id: string | number): Promise<paths['/api/v2/agents/folder/{id}']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/folder/{id}']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/folder/${id}`,
      
      
    });
  }
      

  /**
   * Rename an agent folder
   */
  async updateFolder(id: string | number, body?: NonNullable<paths['/api/v2/agents/folder/{id}']['put']['requestBody']>['content']['application/json']): Promise<paths['/api/v2/agents/folder/{id}']['put']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/folder/{id}']['put']['responses']['200']['content']['application/json']>({
      method: 'PUT',
      path: `/api/v2/agents/folder/${id}`,
      body,
      
    });
  }
      

  /**
   * Delete an agent folder
   *
   * Only an empty one: move or delete its agents first.
   */
  async deleteFolder(id: string | number): Promise<paths['/api/v2/agents/folder/{id}']['delete']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/folder/{id}']['delete']['responses']['200']['content']['application/json']>({
      method: 'DELETE',
      path: `/api/v2/agents/folder/${id}`,
      
      
    });
  }
      

  /**
   * Get an agent by ID
   */
  async get(id: string | number): Promise<paths['/api/v2/agents/{id}']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}`,
      
      
    });
  }
      

  /**
   * Update an agent's name, LLM and folder
   *
   * Only what is sent changes. The mandate has its own route.
   */
  async update(id: string | number, body: NonNullable<paths['/api/v2/agents/{id}']['put']['requestBody']>['content']['application/json']): Promise<paths['/api/v2/agents/{id}']['put']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}']['put']['responses']['200']['content']['application/json']>({
      method: 'PUT',
      path: `/api/v2/agents/${id}`,
      body,
      
    });
  }
      

  /**
   * Delete an agent
   *
   * It stops, and what it left waiting is cancelled, its stop orders included. Its positions stay open at the exchange: stop it with closeAll first to close them.
   *
   * WARNING: positions the agent holds stay open at the exchange WITHOUT their stop orders. Stop it with closeAll first to close them.
   */
  async delete(id: string | number): Promise<paths['/api/v2/agents/{id}']['delete']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}']['delete']['responses']['200']['content']['application/json']>({
      method: 'DELETE',
      path: `/api/v2/agents/${id}`,
      
      
    });
  }
      

  /**
   * Start an agent
   *
   * Sets it to work under its current mandate, from a draft or any stopped, halted or expired status. Send the mandateVersion you looked at: if the agent drafted another one since, nothing starts. A loss limit still reached is raised in the mandate first.
   *
   * WARNING: the agent then trades ON ITS OWN within its mandate; in live mode this trades with REAL funds.
   */
  async start(id: string | number, body?: NonNullable<paths['/api/v2/agents/{id}/start']['post']['requestBody']>['content']['application/json']): Promise<paths['/api/v2/agents/{id}/start']['post']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/start']['post']['responses']['200']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/start`,
      body,
      
    });
  }
      

  /**
   * Stop an agent
   *
   * It opens nothing more until you start it again: its run ends, its approvals are withdrawn, its code strategies and wake-ups wait. Stop orders on its positions stay on. closeAll also closes every position it holds, also on an agent that is already stopped.
   *
   * WARNING: with closeAll it closes every position the agent holds at market.
   */
  async stop(id: string | number, body?: NonNullable<paths['/api/v2/agents/{id}/stop']['post']['requestBody']>['content']['application/json']): Promise<paths['/api/v2/agents/{id}/stop']['post']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/stop']['post']['responses']['200']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/stop`,
      body,
      
    });
  }
      

  /**
   * Get an agent's chat
   *
   * A page of messages, oldest first. For older ones, send the first message's id as before.
   */
  async listMessages(id: string | number, queryParams?: paths['/api/v2/agents/{id}/messages']['get']['parameters']['query']): Promise<paths['/api/v2/agents/{id}/messages']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/messages']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/messages`,
      
      queryParams,
    });
  }
      

  /**
   * Send a message to an agent
   *
   * The message is saved and a run is queued for it: a draft sets itself up from it, any other agent acts on it as its status and mandate allow. The reply arrives in the chat; follow it with /run.
   *
   * WARNING: a running agent acts on the message within its mandate, which can place orders; in live mode this trades with REAL funds.
   */
  async sendMessage(id: string | number, body: NonNullable<paths['/api/v2/agents/{id}/messages']['post']['requestBody']>['content']['application/json']): Promise<paths['/api/v2/agents/{id}/messages']['post']['responses']['202']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/messages']['post']['responses']['202']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/messages`,
      body,
      
    });
  }
      

  /**
   * Get what the run behind a reply did
   *
   * The model's thinking, its remarks, and each tool it used with its arguments and result.
   */
  async listMessageSteps(id: string | number, messageId: string | number): Promise<paths['/api/v2/agents/{id}/messages/{messageId}/steps']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/messages/{messageId}/steps']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/messages/${messageId}/steps`,
      
      
    });
  }
      

  /**
   * Get the run in progress
   *
   * Whether it is running, whether the agent service picked the run up yet, and its steps so far.
   */
  async getRun(id: string | number): Promise<paths['/api/v2/agents/{id}/run']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/run']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/run`,
      
      
    });
  }
      

  /**
   * Stop the run in progress
   *
   * Ends the current run (a reply or a run of its own). The agent itself goes on.
   */
  async stopRun(id: string | number): Promise<paths['/api/v2/agents/{id}/run/stop']['post']['responses']['202']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/run/stop']['post']['responses']['202']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/run/stop`,
      
      
    });
  }
      

  /**
   * Set an agent's mandate
   *
   * Your own edit of the whole mandate: it applies as sent, with more freedom or less. It is checked against your connections and plan. Once it has traded, its currency can't change.
   *
   * WARNING: it applies as sent, also when it gives the agent MORE freedom (higher limits, fewer approvals, live mode with real funds).
   */
  async updateMandate(id: string | number, body: NonNullable<paths['/api/v2/agents/{id}/mandate']['put']['requestBody']>['content']['application/json']): Promise<paths['/api/v2/agents/{id}/mandate']['put']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/mandate']['put']['responses']['200']['content']['application/json']>({
      method: 'PUT',
      path: `/api/v2/agents/${id}/mandate`,
      body,
      
    });
  }
      

  /**
   * Get an agent's mandate history
   *
   * Newest first, up to 50.
   */
  async listMandateVersions(id: string | number): Promise<paths['/api/v2/agents/{id}/mandate/versions']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/mandate/versions']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/mandate/versions`,
      
      
    });
  }
      

  /**
   * Get the mandate changes an agent proposed
   *
   * Newest first, up to 50. A change that only makes the mandate stricter may apply on its own, as its autonomy allows; any other waits for you.
   */
  async listChanges(id: string | number, queryParams?: paths['/api/v2/agents/{id}/changes']['get']['parameters']['query']): Promise<paths['/api/v2/agents/{id}/changes']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/changes']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/changes`,
      
      queryParams,
    });
  }
      

  /**
   * Accept a mandate change
   *
   * It becomes the agent's mandate, checked like any other. Only on top of the version it was proposed against.
   *
   * WARNING: the agent's proposed change can give it MORE freedom (higher limits, fewer approvals). Look at its diff first.
   */
  async acceptChange(id: string | number, changeId: string | number): Promise<paths['/api/v2/agents/{id}/changes/{changeId}/accept']['post']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/changes/{changeId}/accept']['post']['responses']['200']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/changes/${changeId}/accept`,
      
      
    });
  }
      

  /**
   * Reject a mandate change
   */
  async rejectChange(id: string | number, changeId: string | number, body?: NonNullable<paths['/api/v2/agents/{id}/changes/{changeId}/reject']['post']['requestBody']>['content']['application/json']): Promise<paths['/api/v2/agents/{id}/changes/{changeId}/reject']['post']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/changes/{changeId}/reject']['post']['responses']['200']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/changes/${changeId}/reject`,
      body,
      
    });
  }
      

  /**
   * Get the Data Webhooks that can wake an agent
   *
   * All your Data Webhooks; on marks the ones whose data starts a run of this agent.
   */
  async listDataWebhooks(id: string | number): Promise<paths['/api/v2/agents/{id}/data-webhooks']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/data-webhooks']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/data-webhooks`,
      
      
    });
  }
      

  /**
   * Add a Data Webhook to an agent, or remove it
   *
   * Changes only this in its mandate. Its data then starts a run, at most every cadence.agentWakes.minMinutes.
   */
  async updateDataWebhook(id: string | number, hookId: string | number, body: NonNullable<paths['/api/v2/agents/{id}/data-webhooks/{hookId}']['put']['requestBody']>['content']['application/json']): Promise<paths['/api/v2/agents/{id}/data-webhooks/{hookId}']['put']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/data-webhooks/{hookId}']['put']['responses']['200']['content']['application/json']>({
      method: 'PUT',
      path: `/api/v2/agents/${id}/data-webhooks/${hookId}`,
      body,
      
    });
  }
      

  /**
   * Get an agent's orders
   *
   * Newest first. Orders waiting for you have the status pending_approval.
   */
  async listOrders(id: string | number, queryParams?: paths['/api/v2/agents/{id}/orders']['get']['parameters']['query']): Promise<paths['/api/v2/agents/{id}/orders']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/orders']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/orders`,
      
      queryParams,
    });
  }
      

  /**
   * Approve an order
   *
   * The agent places it. Its mandate is checked again then, so an approval can't get past a halt or a limit reached meanwhile.
   *
   * WARNING: the order is placed; in live mode this trades with REAL funds.
   */
  async approveOrder(id: string | number, orderId: string | number): Promise<paths['/api/v2/agents/{id}/orders/{orderId}/approve']['post']['responses']['202']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/orders/{orderId}/approve']['post']['responses']['202']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/orders/${orderId}/approve`,
      
      
    });
  }
      

  /**
   * Reject an order
   */
  async rejectOrder(id: string | number, orderId: string | number, body?: NonNullable<paths['/api/v2/agents/{id}/orders/{orderId}/reject']['post']['requestBody']>['content']['application/json']): Promise<paths['/api/v2/agents/{id}/orders/{orderId}/reject']['post']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/orders/{orderId}/reject']['post']['responses']['200']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/orders/${orderId}/reject`,
      body,
      
    });
  }
      

  /**
   * Get an agent's positions
   */
  async listPositions(id: string | number, queryParams?: paths['/api/v2/agents/{id}/positions']['get']['parameters']['query']): Promise<paths['/api/v2/agents/{id}/positions']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/positions']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/positions`,
      
      queryParams,
    });
  }
      

  /**
   * Get where an agent stands against its limits
   */
  async getRisk(id: string | number): Promise<paths['/api/v2/agents/{id}/risk']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/risk']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/risk`,
      
      
    });
  }
      

  /**
   * Get an agent's results over time
   *
   * Its result per day in its mandate's mode, and how many closed positions won and lost.
   */
  async getResults(id: string | number): Promise<paths['/api/v2/agents/{id}/results']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/results']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/results`,
      
      
    });
  }
      

  /**
   * Get an agent's playbook
   *
   * Its own strategy, in its words, with its history. Edits it proposed wait as status proposed.
   */
  async getPlaybook(id: string | number): Promise<paths['/api/v2/agents/{id}/playbook']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/playbook']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/playbook`,
      
      
    });
  }
      

  /**
   * Accept a playbook edit
   */
  async acceptPlaybook(id: string | number, versionId: string | number): Promise<paths['/api/v2/agents/{id}/playbook/{versionId}/accept']['post']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/playbook/{versionId}/accept']['post']['responses']['200']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/playbook/${versionId}/accept`,
      
      
    });
  }
      

  /**
   * Reject a playbook edit
   */
  async rejectPlaybook(id: string | number, versionId: string | number): Promise<paths['/api/v2/agents/{id}/playbook/{versionId}/reject']['post']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/playbook/{versionId}/reject']['post']['responses']['200']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/playbook/${versionId}/reject`,
      
      
    });
  }
      

  /**
   * Get an agent's code strategies
   *
   * Code the agent wrote, or copied from yours, that trades on its own between its runs, within the same mandate.
   */
  async listStrategies(id: string | number): Promise<paths['/api/v2/agents/{id}/strategies']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/strategies']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/strategies`,
      
      
    });
  }
      

  /**
   * Get a code strategy with its code
   */
  async getStrategy(id: string | number, strategyId: string | number): Promise<paths['/api/v2/agents/{id}/strategies/{strategyId}']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/strategies/{strategyId}']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/strategies/${strategyId}`,
      
      
    });
  }
      

  /**
   * Delete a code strategy
   *
   * Its open position, if any, is yours to manage from then on.
   */
  async deleteStrategy(id: string | number, strategyId: string | number): Promise<paths['/api/v2/agents/{id}/strategies/{strategyId}']['delete']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/strategies/{strategyId}']['delete']['responses']['200']['content']['application/json']>({
      method: 'DELETE',
      path: `/api/v2/agents/${id}/strategies/${strategyId}`,
      
      
    });
  }
      

  /**
   * Accept code the agent wrote
   *
   * It replaces the code that runs. A strategy that had none yet starts; one that can't start says why and stays stopped.
   *
   * WARNING: the code then runs and places orders on its own; in live mode this trades with REAL funds.
   */
  async acceptStrategyVersion(id: string | number, strategyId: string | number, versionId: string | number, body?: NonNullable<paths['/api/v2/agents/{id}/strategies/{strategyId}/versions/{versionId}/accept']['post']['requestBody']>['content']['application/json']): Promise<paths['/api/v2/agents/{id}/strategies/{strategyId}/versions/{versionId}/accept']['post']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/strategies/{strategyId}/versions/{versionId}/accept']['post']['responses']['200']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/strategies/${strategyId}/versions/${versionId}/accept`,
      body,
      
    });
  }
      

  /**
   * Reject code the agent wrote
   */
  async rejectStrategyVersion(id: string | number, strategyId: string | number, versionId: string | number, body?: NonNullable<paths['/api/v2/agents/{id}/strategies/{strategyId}/versions/{versionId}/reject']['post']['requestBody']>['content']['application/json']): Promise<paths['/api/v2/agents/{id}/strategies/{strategyId}/versions/{versionId}/reject']['post']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/strategies/{strategyId}/versions/{versionId}/reject']['post']['responses']['200']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/strategies/${strategyId}/versions/${versionId}/reject`,
      body,
      
    });
  }
      

  /**
   * Start a code strategy
   *
   * WARNING: the code runs and places orders on its own; in live mode this trades with REAL funds.
   */
  async startStrategy(id: string | number, strategyId: string | number): Promise<paths['/api/v2/agents/{id}/strategies/{strategyId}/start']['post']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/strategies/{strategyId}/start']['post']['responses']['200']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/strategies/${strategyId}/start`,
      
      
    });
  }
      

  /**
   * Stop a code strategy
   *
   * Its code stops at its next run. A position it holds stays open, for the agent to manage. The agent can't start it again.
   */
  async stopStrategy(id: string | number, strategyId: string | number, body?: NonNullable<paths['/api/v2/agents/{id}/strategies/{strategyId}/stop']['post']['requestBody']>['content']['application/json']): Promise<paths['/api/v2/agents/{id}/strategies/{strategyId}/stop']['post']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/strategies/{strategyId}/stop']['post']['responses']['200']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/strategies/${strategyId}/stop`,
      body,
      
    });
  }
      

  /**
   * Get an agent's wake-ups
   *
   * The ones still to come; with all=1 the past ones too.
   */
  async listWakes(id: string | number, queryParams?: paths['/api/v2/agents/{id}/wakes']['get']['parameters']['query']): Promise<paths['/api/v2/agents/{id}/wakes']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/wakes']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/wakes`,
      
      queryParams,
    });
  }
      

  /**
   * Confirm a wake-up the agent proposed
   */
  async confirmWake(id: string | number, wakeId: string | number): Promise<paths['/api/v2/agents/{id}/wakes/{wakeId}/confirm']['post']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/wakes/{wakeId}/confirm']['post']['responses']['200']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/wakes/${wakeId}/confirm`,
      
      
    });
  }
      

  /**
   * Cancel a wake-up
   */
  async cancelWake(id: string | number, wakeId: string | number): Promise<paths['/api/v2/agents/{id}/wakes/{wakeId}/cancel']['post']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/wakes/{wakeId}/cancel']['post']['responses']['200']['content']['application/json']>({
      method: 'POST',
      path: `/api/v2/agents/${id}/wakes/${wakeId}/cancel`,
      
      
    });
  }
      

  /**
   * Get an agent's activity
   *
   * What happened, newest first: starts and stops, orders, approvals, halts, changes. For older ones, send the last event's id as before.
   */
  async listEvents(id: string | number, queryParams?: paths['/api/v2/agents/{id}/events']['get']['parameters']['query']): Promise<paths['/api/v2/agents/{id}/events']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/events']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/events`,
      
      queryParams,
    });
  }
      

  /**
   * Get an agent's memory
   *
   * What the agent keeps between its runs.
   */
  async getStorage(id: string | number): Promise<paths['/api/v2/agents/{id}/storage']['get']['responses']['200']['content']['application/json']> {
    return this.client.request<paths['/api/v2/agents/{id}/storage']['get']['responses']['200']['content']['application/json']>({
      method: 'GET',
      path: `/api/v2/agents/${id}/storage`,
      
      
    });
  }
      

  /**
   * Clear an agent's memory
   */
  async clearStorage(id: string | number): Promise<void> {
    return this.client.request<void>({
      method: 'DELETE',
      path: `/api/v2/agents/${id}/storage`,
      
      
    });
  }
      
}
