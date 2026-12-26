import test from 'node:test';
import assert from 'node:assert';
import crypto from 'crypto';
import { generateHmacSignature, SigrexClient, SigrexError } from '../src/index.js';

test('Signature Generation', async (t) => {
  await t.test('should correctly sign a GET request (no body)', () => {
    const secret = 'your_private_api_secret';
    const method = 'GET';
    const path = '/api/v2/strategy/llm-session';
    const timestamp = '1700000000';

    const actual = generateHmacSignature(secret, method, path, timestamp);

    // Manually compute HMAC SHA256 to compare
    const expectedMessage = 'GET/api/v2/strategy/llm-session1700000000';
    const expected = crypto
      .createHmac('sha256', secret)
      .update(expectedMessage)
      .digest('hex');

    assert.strictEqual(actual, expected);
  });

  await t.test('should correctly sign a POST request with body', () => {
    const secret = 'your_private_api_secret';
    const method = 'POST';
    const path = '/api/v2/strategy/llm-session';
    const timestamp = '1700000000';
    const body = {
      name: 'My Strategy',
      cron_interval: '15M'
    };

    const actual = generateHmacSignature(secret, method, path, timestamp, body);

    const expectedMessage = 'POST/api/v2/strategy/llm-session{"name":"My Strategy","cron_interval":"15M"}1700000000';
    const expected = crypto
      .createHmac('sha256', secret)
      .update(expectedMessage)
      .digest('hex');

    assert.strictEqual(actual, expected);
  });
});

test('SigrexClient HTTP and Signing Middleware', async (t) => {
  await t.test('should inject appropriate headers for HMAC-SHA256 request', async () => {
    let mockFetchCalled = false;
    let requestUrl = '';
    let requestHeaders: Record<string, string> = {};
    let requestBody = '';

    const mockFetch = (async (url: string, options: any) => {
      mockFetchCalled = true;
      requestUrl = url;
      requestHeaders = options.headers;
      requestBody = options.body;

      return {
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Map([['content-type', 'application/json']]),
        json: async () => ({ message: 'Success' })
      } as any;
    }) as typeof fetch;

    const client = new SigrexClient({
      apiKey: 'test-api-key',
      apiSecret: 'test-api-secret',
      fetch: mockFetch
    });

    const result = await client.exchanges.list({ enabled: true });

    assert.ok(mockFetchCalled);
    assert.strictEqual(result.message, 'Success');
    assert.ok(requestUrl.includes('/api/v2/exchange?enabled=true'));
    assert.strictEqual(requestHeaders['api-key'], 'test-api-key');
    assert.ok(requestHeaders['timestamp']);
    assert.ok(requestHeaders['signature']);

    // Verify signature matches the HMAC of our request URL search path
    const urlObj = new URL(requestUrl);
    const signaturePath = urlObj.pathname + urlObj.search;
    const expectedSig = generateHmacSignature(
      'test-api-secret',
      'GET',
      signaturePath,
      requestHeaders['timestamp']
    );
    assert.strictEqual(requestHeaders['signature'], expectedSig);
  });

  await t.test('should invoke custom signer callback if provided', async () => {
    let customSignerCalled = false;
    let signedMessage = '';

    const customSigner = (message: string) => {
      customSignerCalled = true;
      signedMessage = message;
      return 'custom-signature-token-1234';
    };

    const mockFetch = (async (url: string, options: any) => {
      return {
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Map([['content-type', 'application/json']]),
        json: async () => ({ status: 'ACTIVE' })
      } as any;
    }) as typeof fetch;

    const client = new SigrexClient({
      apiKey: 'test-api-key',
      signer: customSigner,
      fetch: mockFetch
    });

    const result = await client.strategies.llmSessions.status(5, { status: 'ACTIVE' });

    assert.ok(customSignerCalled);
    assert.strictEqual(result.status, 'ACTIVE');
    assert.ok(signedMessage.startsWith('PUT/api/v2/strategy/llm-session/5/status'));
    assert.ok(signedMessage.includes('ACTIVE'));
  });

  await t.test('should throw SigrexError on unsuccessful HTTP response', async () => {
    const mockFetch = (async (url: string, options: any) => {
      return {
        ok: false,
        status: 400,
        statusText: 'Bad Request',
        headers: new Map([['content-type', 'application/json']]),
        json: async () => ({ error: 'Invalid parameters provided' })
      } as any;
    }) as typeof fetch;

    const client = new SigrexClient({
      apiKey: 'test-api-key',
      apiSecret: 'test-api-secret',
      fetch: mockFetch
    });

    await assert.rejects(
      async () => {
        await client.strategies.code.create({
          name: 'Invalid strategy',
          triggers: []
        } as any);
      },
      (err: any) => {
        assert.ok(err instanceof SigrexError);
        assert.strictEqual(err.status, 400);
        assert.strictEqual(err.message, 'Invalid parameters provided');
        assert.strictEqual(err.body.error, 'Invalid parameters provided');
        return true;
      }
    );
  });
});

test('Account and Logs routes', async (t) => {
  const requests: { method: string; url: string }[] = [];

  const mockFetch = (async (url: string, options: any) => {
    requests.push({ method: options.method, url });
    return {
      ok: true,
      status: 200,
      statusText: 'OK',
      headers: new Map([['content-type', 'application/json']]),
      json: async () => ({ total: 0, data: [] })
    } as any;
  }) as typeof fetch;

  const client = new SigrexClient({
    apiKey: 'test-api-key',
    apiSecret: 'test-api-secret',
    fetch: mockFetch
  });

  const cases: [string, () => Promise<unknown>, string][] = [
    ['account.getMe', () => client.account.getMe(), '/api/v2/account/me'],
    ['account.listAllFriend', () => client.account.listAllFriend('accepted'), '/api/v2/account/friend/all/accepted'],
    ['account.listFriend', () => client.account.listFriend('pending', 'received', { page: 1, limit: 20 }), '/api/v2/account/friend/pending/received?page=1&limit=20'],
    ['account.listFriendRejected', () => client.account.listFriendRejected({ page: 2, limit: 10 }), '/api/v2/account/friend/rejected?page=2&limit=10'],
    ['logs.signal.list', () => client.logs.signal.list({ page: 1, limit: 50 }), '/api/v2/log/signal/paginated?page=1&limit=50'],
    ['logs.signal.listHook', () => client.logs.signal.listHook('hook-1', { page: 1, limit: 50 }), '/api/v2/log/signal/hook/hook-1/paginated?page=1&limit=50'],
    ['logs.signal.listBySource', () => client.logs.signal.listBySource('telegram', { page: 1, limit: 50 }), '/api/v2/log/signal/telegram/paginated?page=1&limit=50'],
    ['logs.signal.listBySourceAndId', () => client.logs.signal.listBySourceAndId('llm-session', 'abc', { page: 1, limit: 50 }), '/api/v2/log/signal/llm-session/abc/paginated?page=1&limit=50'],
    ['logs.transaction.list', () => client.logs.transaction.list({ page: 1, limit: 50 }), '/api/v2/log/transaction?page=1&limit=50'],
    ['logs.transaction.listSignalBot', () => client.logs.transaction.listSignalBot('cex', 'futures', 'bot-1', { page: 1, limit: 50 }), '/api/v2/log/transaction/bot/signal/cex/futures/bot-1?page=1&limit=50'],
    ['logs.transaction.get', () => client.logs.transaction.get('tx-1'), '/api/v2/log/transaction/tx-1'],
    ['logs.data.list', () => client.logs.data.list({ page: 1, limit: 50 }), '/api/v2/log/data/paginated?page=1&limit=50'],
    ['logs.data.listHook', () => client.logs.data.listHook('hook-2', { page: 1, limit: 50 }), '/api/v2/log/data/hook/hook-2/paginated?page=1&limit=50'],
    ['logs.error.list', () => client.logs.error.list({ page: 1, limit: 50 }), '/api/v2/log/error/paginated?page=1&limit=50'],
    ['logs.error.listBySourceAndId', () => client.logs.error.listBySourceAndId('bot-hook', 'hook-3', { page: 1, limit: 50 }), '/api/v2/log/error/bot-hook/hook-3?page=1&limit=50'],
    ['logs.error.get', () => client.logs.error.get('err-1'), '/api/v2/log/error/err-1'],
  ];

  for (const [name, call, expectedPath] of cases) {
    await t.test(`${name} should GET ${expectedPath}`, async () => {
      await call();
      const last = requests[requests.length - 1];
      assert.strictEqual(last.method, 'GET');
      assert.strictEqual(last.url, `https://api.sigrex.io${expectedPath}`);
    });
  }
});

test('Webhook share routes', async (t) => {
  for (const kind of ['bot', 'data'] as const) {
    await t.test(`webhooks.${kind}.createShare should POST /api/v2/webhook/${kind}/share/{id} with a signed body`, async () => {
      let requestUrl = '';
      let requestOptions: any;

      const mockFetch = (async (url: string, options: any) => {
        requestUrl = url;
        requestOptions = options;
        return {
          ok: true,
          status: 201,
          statusText: 'Created',
          headers: new Map([['content-type', 'application/json']]),
          json: async () => ({})
        } as any;
      }) as typeof fetch;

      const client = new SigrexClient({
        apiKey: 'test-api-key',
        apiSecret: 'test-api-secret',
        fetch: mockFetch
      });

      await client.webhooks[kind].createShare('hook-1', { userId: 'user-1' });

      assert.strictEqual(requestOptions.method, 'POST');
      assert.strictEqual(requestUrl, `https://api.sigrex.io/api/v2/webhook/${kind}/share/hook-1`);
      assert.strictEqual(requestOptions.body, '{"userId":"user-1"}');
      const expectedSig = generateHmacSignature(
        'test-api-secret',
        'POST',
        `/api/v2/webhook/${kind}/share/hook-1`,
        requestOptions.headers['timestamp'],
        { userId: 'user-1' }
      );
      assert.strictEqual(requestOptions.headers['signature'], expectedSig);
    });
  }
});

test('Agents routes', async (t) => {
  const requests: { url: string; options: any }[] = [];

  const mockFetch = (async (url: string, options: any) => {
    requests.push({ url, options });
    return {
      ok: true,
      status: 200,
      statusText: 'OK',
      headers: new Map([['content-type', 'application/json']]),
      json: async () => ({})
    } as any;
  }) as typeof fetch;

  const { agents } = new SigrexClient({ apiKey: 'test-api-key', apiSecret: 'test-api-secret', fetch: mockFetch });
  const mandate = {} as any;

  // method name -> call, request, body
  const cases: [keyof typeof agents, () => Promise<unknown>, string, string?][] = [
    ['list', () => agents.list(), 'GET /api/v2/agents'],
    ['create', () => agents.create({ name: 'BTC', llmApiKeyId: 7 }), 'POST /api/v2/agents', '{"name":"BTC","llmApiKeyId":7}'],
    ['getUsage', () => agents.getUsage(), 'GET /api/v2/agents/usage'],
    ['listFolder', () => agents.listFolder(), 'GET /api/v2/agents/folder'],
    ['createFolder', () => agents.createFolder({ name: 'swing' }), 'POST /api/v2/agents/folder', '{"name":"swing"}'],
    ['listFolderRoot', () => agents.listFolderRoot(), 'GET /api/v2/agents/folder/root'],
    ['getFolder', () => agents.getFolder(2), 'GET /api/v2/agents/folder/2'],
    ['updateFolder', () => agents.updateFolder(2, { name: 'trend' }), 'PUT /api/v2/agents/folder/2', '{"name":"trend"}'],
    ['deleteFolder', () => agents.deleteFolder(2), 'DELETE /api/v2/agents/folder/2'],
    ['get', () => agents.get(5), 'GET /api/v2/agents/5'],
    ['update', () => agents.update(5, { name: 'ETH', folderId: 2, paperSignals: true }), 'PUT /api/v2/agents/5', '{"name":"ETH","folderId":2,"paperSignals":true}'],
    ['delete', () => agents.delete(5), 'DELETE /api/v2/agents/5'],
    ['start', () => agents.start(5, { mandateVersion: 3 }), 'POST /api/v2/agents/5/start', '{"mandateVersion":3}'],
    ['stop', () => agents.stop(5, { closeAll: true }), 'POST /api/v2/agents/5/stop', '{"closeAll":true}'],
    ['listMessages', () => agents.listMessages(5, { before: 90, limit: 20 }), 'GET /api/v2/agents/5/messages?before=90&limit=20'],
    ['sendMessage', () => agents.sendMessage(5, { prompt: 'Be more patient' }), 'POST /api/v2/agents/5/messages', '{"prompt":"Be more patient"}'],
    ['listMessageSteps', () => agents.listMessageSteps(5, 91), 'GET /api/v2/agents/5/messages/91/steps'],
    ['listQuestions', () => agents.listQuestions(5), 'GET /api/v2/agents/5/questions'],
    ['answerQuestions', () => agents.answerQuestions(5, 'q1', { answers: [{ choices: [0] }, { custom: 'SOL' }, null] }), 'POST /api/v2/agents/5/questions/q1/answer', '{"answers":[{"choices":[0]},{"custom":"SOL"},null]}'],
    ['cancelQuestions', () => agents.cancelQuestions(5, 'q1'), 'POST /api/v2/agents/5/questions/q1/cancel', '{}'],
    ['getRun', () => agents.getRun(5), 'GET /api/v2/agents/5/run'],
    ['stopRun', () => agents.stopRun(5), 'POST /api/v2/agents/5/run/stop', '{}'],
    ['updateMandate', () => agents.updateMandate(5, { mandate, reason: 'Less risk' }), 'PUT /api/v2/agents/5/mandate', '{"mandate":{},"reason":"Less risk"}'],
    ['listMandateVersions', () => agents.listMandateVersions(5), 'GET /api/v2/agents/5/mandate/versions'],
    ['listChanges', () => agents.listChanges(5, { status: 'pending' }), 'GET /api/v2/agents/5/changes?status=pending'],
    ['acceptChange', () => agents.acceptChange(5, 'c1'), 'POST /api/v2/agents/5/changes/c1/accept', '{}'],
    ['rejectChange', () => agents.rejectChange(5, 'c1', { reason: 'No' }), 'POST /api/v2/agents/5/changes/c1/reject', '{"reason":"No"}'],
    ['listDataWebhooks', () => agents.listDataWebhooks(5), 'GET /api/v2/agents/5/data-webhooks'],
    ['updateDataWebhook', () => agents.updateDataWebhook(5, 12, { on: true }), 'PUT /api/v2/agents/5/data-webhooks/12', '{"on":true}'],
    ['listBotWebhooks', () => agents.listBotWebhooks(5), 'GET /api/v2/agents/5/bot-webhooks'],
    ['updateBotWebhook', () => agents.updateBotWebhook(5, 3, { on: true }), 'PUT /api/v2/agents/5/bot-webhooks/3', '{"on":true}'],
    ['getTeam', () => agents.getTeam(5), 'GET /api/v2/agents/5/team'],
    ['updateTeam', () => agents.updateTeam(5, { trading: 'one', traderAgentId: 6 }), 'PUT /api/v2/agents/5/team', '{"trading":"one","traderAgentId":6}'],
    ['addTeammate', () => agents.addTeammate(5, 6), 'PUT /api/v2/agents/5/team/members/6', '{}'],
    ['removeTeammate', () => agents.removeTeammate(5, 6), 'DELETE /api/v2/agents/5/team/members/6'],
    ['listRequests', () => agents.listRequests(5), 'GET /api/v2/agents/5/requests'],
    ['getRequest', () => agents.getRequest(5, 'r1'), 'GET /api/v2/agents/5/requests/r1'],
    ['acceptRequest', () => agents.acceptRequest(5, 'r1'), 'POST /api/v2/agents/5/requests/r1/accept', '{}'],
    ['rejectRequest', () => agents.rejectRequest(5, 'r1'), 'POST /api/v2/agents/5/requests/r1/reject', '{}'],
    ['listOrders', () => agents.listOrders(5, { status: 'pending_approval' }), 'GET /api/v2/agents/5/orders?status=pending_approval'],
    ['approveOrder', () => agents.approveOrder(5, 'o1'), 'POST /api/v2/agents/5/orders/o1/approve', '{}'],
    ['rejectOrder', () => agents.rejectOrder(5, 'o1'), 'POST /api/v2/agents/5/orders/o1/reject', '{}'],
    ['listPositions', () => agents.listPositions(5, { status: 'open' }), 'GET /api/v2/agents/5/positions?status=open'],
    ['closePosition', () => agents.closePosition(5, 21), 'POST /api/v2/agents/5/positions/21/close', '{}'],
    ['cancelLimitOrder', () => agents.cancelLimitOrder(5, 'o1'), 'POST /api/v2/agents/5/orders/o1/cancel', '{}'],
    ['cancelStopOrder', () => agents.cancelStopOrder(5, 21, 's1'), 'DELETE /api/v2/agents/5/positions/21/stop-orders/s1'],
    ['getRisk', () => agents.getRisk(5), 'GET /api/v2/agents/5/risk'],
    ['getResults', () => agents.getResults(5), 'GET /api/v2/agents/5/results'],
    ['getPlaybook', () => agents.getPlaybook(5), 'GET /api/v2/agents/5/playbook'],
    ['acceptPlaybook', () => agents.acceptPlaybook(5, 8), 'POST /api/v2/agents/5/playbook/8/accept', '{}'],
    ['publishPlaybook', () => agents.publishPlaybook(5, {isPublic: true}), 'PUT /api/v2/agents/5/playbook/public', '{"isPublic":true}'],
    ['rejectPlaybook', () => agents.rejectPlaybook(5, 8), 'POST /api/v2/agents/5/playbook/8/reject', '{}'],
    ['listStrategies', () => agents.listStrategies(5), 'GET /api/v2/agents/5/strategies'],
    ['getStrategy', () => agents.getStrategy(5, 40), 'GET /api/v2/agents/5/strategies/40'],
    ['deleteStrategy', () => agents.deleteStrategy(5, 40), 'DELETE /api/v2/agents/5/strategies/40'],
    ['startStrategy', () => agents.startStrategy(5, 40), 'POST /api/v2/agents/5/strategies/40/start', '{}'],
    ['stopStrategy', () => agents.stopStrategy(5, 40), 'POST /api/v2/agents/5/strategies/40/stop', '{}'],
    ['acceptStrategyVersion', () => agents.acceptStrategyVersion(5, 40, 2), 'POST /api/v2/agents/5/strategies/40/versions/2/accept', '{}'],
    ['rejectStrategyVersion', () => agents.rejectStrategyVersion(5, 40, 2, { reason: 'No' }), 'POST /api/v2/agents/5/strategies/40/versions/2/reject', '{"reason":"No"}'],
    ['listWakes', () => agents.listWakes(5, { all: '1' }), 'GET /api/v2/agents/5/wakes?all=1'],
    ['confirmWake', () => agents.confirmWake(5, 'w1'), 'POST /api/v2/agents/5/wakes/w1/confirm', '{}'],
    ['cancelWake', () => agents.cancelWake(5, 'w1'), 'POST /api/v2/agents/5/wakes/w1/cancel', '{}'],
    ['listEvents', () => agents.listEvents(5, { limit: 10 }), 'GET /api/v2/agents/5/events?limit=10'],
    ['getStorage', () => agents.getStorage(5), 'GET /api/v2/agents/5/storage'],
    ['clearStorage', () => agents.clearStorage(5), 'DELETE /api/v2/agents/5/storage'],
  ];

  await t.test('covers every method', () => {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(agents)).filter((name) => name !== 'constructor');
    assert.deepStrictEqual(cases.map(([name]) => name as string).sort(), methods.sort());
  });

  for (const [name, call, request, body] of cases) {
    await t.test(`agents.${name} should ${request}`, async () => {
      await call();
      const { url, options } = requests[requests.length - 1];
      const path = url.replace('https://api.sigrex.io', '');
      assert.strictEqual(`${options.method} ${path}`, request);
      assert.strictEqual(options.body, body);
      // The API signs what it parsed, so a POST without a body is signed and sent as {}
      const expected = crypto
        .createHmac('sha256', 'test-api-secret')
        .update(options.method + path + (body ?? '') + options.headers['timestamp'])
        .digest('hex');
      assert.strictEqual(options.headers['signature'], expected);
    });
  }

  await t.test('should give a custom signer the same {} body', async () => {
    let signed = '';
    const client = new SigrexClient({
      apiKey: 'test-api-key',
      signer: (message) => { signed = message; return 'signature'; },
      fetch: mockFetch
    });
    await client.agents.approveOrder(5, 'o1');
    assert.ok(signed.startsWith('POST/api/v2/agents/5/orders/o1/approve{}'));
  });
});
