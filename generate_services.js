const fs = require('fs');
const path = require('path');

const spec = JSON.parse(fs.readFileSync('sigrex_patched.json', 'utf8'));

const groups = {
  exchanges: {
    prefix: '/api/v2/exchange',
    className: 'ExchangesService',
    fileName: 'exchanges.ts'
  },
  llmSessions: {
    prefix: '/api/v2/strategy/llm-session',
    className: 'LlmSessionsService',
    fileName: 'llmSessions.ts'
  },
  llmReactions: {
    prefix: '/api/v2/strategy/reaction/llm',
    className: 'LlmReactionsService',
    fileName: 'llmReactions.ts'
  },
  codeReactions: {
    prefix: '/api/v2/strategy/reaction/code',
    className: 'CodeReactionsService',
    fileName: 'codeReactions.ts'
  },
  codeStrategies: {
    prefix: '/api/v2/strategy/code',
    className: 'CodeStrategiesService',
    fileName: 'codeStrategies.ts'
  },
  cexBots: {
    prefix: '/api/v2/bot/signal/cex',
    className: 'CexBotsService',
    fileName: 'cexBots.ts'
  },
  predictionBots: {
    prefix: '/api/v2/bot/signal/prediction',
    className: 'PredictionBotsService',
    fileName: 'predictionBots.ts'
  },
  dexBots: {
    prefix: '/api/v2/bot/signal/dex',
    className: 'DexBotsService',
    fileName: 'dexBots.ts'
  },
  botWebhooks: {
    prefix: '/api/v2/webhook/bot',
    className: 'BotWebhooksService',
    fileName: 'botWebhooks.ts'
  },
  dataWebhooks: {
    prefix: '/api/v2/webhook/data',
    className: 'DataWebhooksService',
    fileName: 'dataWebhooks.ts'
  },
  exchangeApiKeys: {
    prefix: '/api/v2/api/exchange',
    className: 'ExchangeApiKeysService',
    fileName: 'exchangeApiKeys.ts'
  },
  llmApiKeys: {
    prefix: '/api/v2/api/llm',
    className: 'LlmApiKeysService',
    fileName: 'llmApiKeys.ts'
  },
  predictionApiKeys: {
    prefix: '/api/v2/api/prediction',
    className: 'PredictionApiKeysService',
    fileName: 'predictionApiKeys.ts'
  },
  account: {
    prefix: '/api/v2/account',
    className: 'AccountService',
    fileName: 'account.ts'
  },
  signalLogs: {
    prefix: '/api/v2/log/signal',
    className: 'SignalLogsService',
    fileName: 'signalLogs.ts'
  },
  transactionLogs: {
    prefix: '/api/v2/log/transaction',
    className: 'TransactionLogsService',
    fileName: 'transactionLogs.ts'
  },
  dataLogs: {
    prefix: '/api/v2/log/data',
    className: 'DataLogsService',
    fileName: 'dataLogs.ts'
  },
  errorLogs: {
    prefix: '/api/v2/log/error',
    className: 'ErrorLogsService',
    fileName: 'errorLogs.ts'
  },
  agents: {
    prefix: '/api/v2/agents',
    className: 'AgentsService',
    fileName: 'agents.ts',
    // Bodies the spec doesn't require (a reason, a mandate version) are optional arguments
    optionalBodies: true,
    // Add the operation's description and its warning to the method's comment
    fullDocs: true,
    // Agent routes nest too deep for the naming rules below, so every method that isn't plain CRUD is named here
    methodNames: {
      'get /folder': 'listFolder',
      'post /folder': 'createFolder',
      'get /folder/root': 'listFolderRoot',
      'get /folder/{id}': 'getFolder',
      'put /folder/{id}': 'updateFolder',
      'delete /folder/{id}': 'deleteFolder',
      'post /{id}/start': 'start',
      'post /{id}/stop': 'stop',
      'get /{id}/messages': 'listMessages',
      'post /{id}/messages': 'sendMessage',
      'get /{id}/messages/{messageId}/steps': 'listMessageSteps',
      'get /{id}/questions': 'listQuestions',
      'post /{id}/questions/{questionId}/answer': 'answerQuestions',
      'post /{id}/questions/{questionId}/cancel': 'cancelQuestions',
      'get /{id}/run': 'getRun',
      'post /{id}/run/stop': 'stopRun',
      'put /{id}/mandate': 'updateMandate',
      'get /{id}/mandate/versions': 'listMandateVersions',
      'get /{id}/changes': 'listChanges',
      'post /{id}/changes/{changeId}/accept': 'acceptChange',
      'post /{id}/changes/{changeId}/reject': 'rejectChange',
      'get /{id}/data-webhooks': 'listDataWebhooks',
      'put /{id}/data-webhooks/{hookId}': 'updateDataWebhook',
      'get /{id}/bot-webhooks': 'listBotWebhooks',
      'put /{id}/bot-webhooks/{hookId}': 'updateBotWebhook',
      'get /{id}/team': 'getTeam',
      'put /{id}/team': 'updateTeam',
      'put /{id}/team/members/{agentId}': 'addTeammate',
      'delete /{id}/team/members/{agentId}': 'removeTeammate',
      'get /{id}/requests': 'listRequests',
      'get /{id}/requests/{requestId}': 'getRequest',
      'post /{id}/requests/{requestId}/accept': 'acceptRequest',
      'post /{id}/requests/{requestId}/reject': 'rejectRequest',
      'get /{id}/orders': 'listOrders',
      'post /{id}/orders/{orderId}/approve': 'approveOrder',
      'post /{id}/orders/{orderId}/reject': 'rejectOrder',
      'get /{id}/positions': 'listPositions',
      'post /{id}/positions/{positionId}/close': 'closePosition',
      'post /{id}/orders/{orderId}/cancel': 'cancelLimitOrder',
      'delete /{id}/positions/{positionId}/stop-orders/{stopId}': 'cancelStopOrder',
      'get /{id}/risk': 'getRisk',
      'get /{id}/results': 'getResults',
      'get /{id}/playbook': 'getPlaybook',
      'post /{id}/playbook/{versionId}/accept': 'acceptPlaybook',
      'post /{id}/playbook/{versionId}/reject': 'rejectPlaybook',
      'put /{id}/playbook/public': 'publishPlaybook',
      'get /{id}/strategies': 'listStrategies',
      'get /{id}/strategies/{strategyId}': 'getStrategy',
      'delete /{id}/strategies/{strategyId}': 'deleteStrategy',
      'post /{id}/strategies/{strategyId}/start': 'startStrategy',
      'post /{id}/strategies/{strategyId}/stop': 'stopStrategy',
      'post /{id}/strategies/{strategyId}/versions/{versionId}/accept': 'acceptStrategyVersion',
      'post /{id}/strategies/{strategyId}/versions/{versionId}/reject': 'rejectStrategyVersion',
      'get /{id}/wakes': 'listWakes',
      'post /{id}/wakes/{wakeId}/confirm': 'confirmWake',
      'post /{id}/wakes/{wakeId}/cancel': 'cancelWake',
      'get /{id}/events': 'listEvents',
      'get /{id}/storage': 'getStorage',
      'delete /{id}/storage': 'clearStorage'
    }
  }
};

// Ensure services directory exists
const servicesDir = path.join(__dirname, 'src', 'services');
if (!fs.existsSync(servicesDir)) {
  fs.mkdirSync(servicesDir, { recursive: true });
}

// Map each path to its group
const pathsByGroup = {};
for (const key of Object.keys(groups)) {
  pathsByGroup[key] = [];
}

const allPaths = Object.keys(spec.paths);

// Sort paths by length descending to match the most specific prefix first
const sortedGroupKeys = Object.keys(groups).sort((a, b) => groups[b].prefix.length - groups[a].prefix.length);

for (const apiPath of allPaths) {
  let matched = false;
  for (const groupKey of sortedGroupKeys) {
    if (apiPath.startsWith(groups[groupKey].prefix)) {
      pathsByGroup[groupKey].push(apiPath);
      matched = true;
      break;
    }
  }
  if (!matched) {
    console.warn(`Unmapped path: ${apiPath}`);
  }
}

// Generate code for each group
for (const [groupKey, group] of Object.entries(groups)) {
  const groupPaths = pathsByGroup[groupKey];
  const methodsCode = [];
  const usedNames = new Set();

  for (const apiPath of groupPaths) {
    const pathObj = spec.paths[apiPath];
    const fullRelativePath = apiPath.substring(group.prefix.length) || '/';
    // A trailing /paginated is named like the route without it, e.g. /hook/{hookId}/paginated -> listHook
    const isPaginated = fullRelativePath.endsWith('/paginated');
    const relativePath = isPaginated ? fullRelativePath.slice(0, -'/paginated'.length) || '/' : fullRelativePath;

    for (const [httpMethod, opObj] of Object.entries(pathObj)) {
      if (['get', 'post', 'put', 'delete', 'patch'].indexOf(httpMethod) === -1) continue;

      // Determine method name
      let methodName = '';
      if (relativePath === '/') {
        methodName = httpMethod === 'get' ? 'list' : 'create';
      } else if (relativePath === '/total' && httpMethod === 'get') {
        methodName = 'getTotal';
      } else if (relativePath === '/duplicate' && httpMethod === 'post') {
        methodName = 'duplicate';
      } else if (relativePath === '/{id}') {
        if (httpMethod === 'get') methodName = 'get';
        else if (httpMethod === 'put') methodName = 'update';
        else if (httpMethod === 'delete') methodName = 'delete';
      } else if (relativePath === '/{chainId}/{address}') {
        methodName = 'getByChainAndAddress';
      } else if (relativePath === '/factory/{chainId}/{exchangeId}') {
        methodName = 'getFactory';
      } else {
        // Construct dynamic method name
        // E.g., /folder/root -> getRootFolders
        // E.g., /{id}/reset -> reset
        // E.g., /folder/{id} -> getFolder/updateFolder/deleteFolder
        const parts = relativePath.split('/').filter(p => p);
        let prefixName = '';
        let suffixName = '';
        let hasIdParam = false;
        const paramNames = [];

        for (const part of parts) {
          if (part.startsWith('{') && part.endsWith('}')) {
            hasIdParam = true;
            paramNames.push(part.charAt(1).toUpperCase() + part.slice(2, -1));
          } else {
            const camelPart = part.replace(/[-_]([a-z])/g, (_, g) => g.toUpperCase());
            const capitalized = camelPart.charAt(0).toUpperCase() + camelPart.slice(1);
            if (!prefixName) {
              prefixName = camelPart;
            } else {
              suffixName += capitalized;
            }
          }
        }

        if (parts[parts.length - 1].startsWith('{') && parts[parts.length - 1].endsWith('}')) {
          // Ends with an ID, like /folder/{id}
          // Only params, like /{source}/{id} -> getBySourceAndId
          const target = prefixName
            ? suffixName + prefixName.charAt(0).toUpperCase() + prefixName.slice(1)
            : 'By' + paramNames.join('And');
          if (httpMethod === 'get') methodName = 'get' + target;
          else if (httpMethod === 'post') methodName = 'create' + target;
          else if (httpMethod === 'put') methodName = 'update' + target;
          else if (httpMethod === 'delete') methodName = 'delete' + target;
        } else if (parts.length > 1 && parts[0].startsWith('{') && parts[0].endsWith('}')) {
          // Starts with ID, like /{id}/reset
          methodName = prefixName || suffixName;
        } else {
          // Standard path, like /folder/root or /cex
          if (httpMethod === 'get') {
            methodName = 'list' + prefixName.charAt(0).toUpperCase() + prefixName.slice(1) + suffixName;
          } else {
            methodName = httpMethod + prefixName.charAt(0).toUpperCase() + prefixName.slice(1) + suffixName;
          }
        }
      }

      // GET methods are named by what they return: list* for arrays and paginated results, get* for a single item
      if (httpMethod === 'get') {
        const okResponse = opObj.responses['200'] || opObj.responses['201'];
        let schema = okResponse && okResponse.content && okResponse.content['application/json'] && okResponse.content['application/json'].schema;
        if (schema && schema.$ref) {
          schema = spec.components.schemas[schema.$ref.split('/').pop()];
        }
        const hasPageParam = (opObj.parameters || []).some(p => p.in === 'query' && p.name === 'page');
        const returnsList = hasPageParam || !!schema && (
          schema.type === 'array' ||
          !!(schema.properties && schema.properties.data && schema.properties.data.type === 'array')
        );
        const baseName = methodName.replace(/^(get|list)/, '');
        methodName = (returnsList ? 'list' : 'get') + baseName.charAt(0).toUpperCase() + baseName.slice(1);
      }

      // Format method name
      methodName = methodName.charAt(0).toLowerCase() + methodName.slice(1);

      if (group.methodNames) {
        const isCrud = ['/', '/usage', '/{id}'].includes(relativePath);
        const named = group.methodNames[`${httpMethod} ${relativePath}`];
        if (!named && !isCrud) {
          throw new Error(`Name ${httpMethod.toUpperCase()} ${apiPath} in methodNames of ${groupKey}`);
        }
        methodName = named || methodName;
      }

      // A second method of the same name would silently replace the first
      if (usedNames.has(methodName)) {
        throw new Error(`${group.className}.${methodName} is generated twice (${httpMethod.toUpperCase()} ${apiPath})`);
      }
      usedNames.add(methodName);

      // Extract path parameters
      const pathParams = [];
      const matches = apiPath.match(/\{([^}]+)\}/g);
      if (matches) {
        for (const match of matches) {
          pathParams.push(match.substring(1, match.length - 1));
        }
      }

      // Path parameters with an enum schema get their typed union instead of string | number
      const enumPathParams = new Set(
        (opObj.parameters || [])
          .filter(p => p.in === 'path' && p.schema && p.schema.enum)
          .map(p => p.name)
      );

      // Check if there is query parameters
      const hasQuery = opObj.parameters && opObj.parameters.some(p => p.in === 'query');
      // Check if there is requestBody
      const hasBody = !!opObj.requestBody;

      // Build method signature arguments
      const args = [];
      for (const param of pathParams) {
        if (enumPathParams.has(param)) {
          args.push(`${param}: paths['${apiPath}']['${httpMethod}']['parameters']['path']['${param}']`);
        } else {
          args.push(`${param}: string | number`);
        }
      }

      if (hasBody) {
        const bodyOptional = group.optionalBodies && !opObj.requestBody.required ? '?' : '';
        args.push(`body${bodyOptional}: NonNullable<paths['${apiPath}']['${httpMethod}']['requestBody']>['content']['application/json']`);
      }

      if (hasQuery) {
        // Query parameters are optional if they don't have required parameters
        const requiredQuery = opObj.parameters.filter(p => p.in === 'query' && p.required);
        const queryOptional = requiredQuery.length === 0 ? '?' : '';
        args.push(`queryParams${queryOptional}: paths['${apiPath}']['${httpMethod}']['parameters']['query']`);
      }

      // Construct path template literal
      // e.g., `/api/v2/exchange/dex/${chain}`
      const pathTemplate = apiPath.replace(/\{([^}]+)\}/g, '${$1}');

      // Return Type
      const has200 = opObj.responses['200'] && opObj.responses['200'].content && opObj.responses['200'].content['application/json'];
      const has201 = opObj.responses['201'] && opObj.responses['201'].content && opObj.responses['201'].content['application/json'];
      const has202 = opObj.responses['202'] && opObj.responses['202'].content && opObj.responses['202'].content['application/json'];
      let returnType = 'any';
      if (has200) {
        returnType = `paths['${apiPath}']['${httpMethod}']['responses']['200']['content']['application/json']`;
      } else if (has201) {
        returnType = `paths['${apiPath}']['${httpMethod}']['responses']['201']['content']['application/json']`;
      } else if (has202) {
        returnType = `paths['${apiPath}']['${httpMethod}']['responses']['202']['content']['application/json']`;
      } else if (opObj.responses['204']) {
        returnType = 'void';
      }

      // Generate description
      let desc = opObj.summary || opObj.description || `Endpoint: ${httpMethod.toUpperCase()} ${apiPath}`;
      if (group.fullDocs) {
        if (opObj.summary && opObj.description) desc += `\n   *\n   * ${opObj.description}`;
        if (opObj['x-mcp-warning']) desc += `\n   *\n   * WARNING: ${opObj['x-mcp-warning']}`;
      }

      methodsCode.push(`
  /**
   * ${desc}
   */
  async ${methodName}(${args.join(', ')}): Promise<${returnType}> {
    return this.client.request<${returnType}>({
      method: '${httpMethod.toUpperCase()}',
      path: \`${pathTemplate}\`,
      ${hasBody ? 'body,' : ''}
      ${hasQuery ? 'queryParams,' : ''}
    });
  }
      `);
    }
  }

  const fileContent = `import { SigrexBaseClient } from '../client.js';
import { paths } from '../types.js';

export class ${group.className} {
  constructor(private client: SigrexBaseClient) {}
${methodsCode.join('\n')}
}
`;

  fs.writeFileSync(path.join(servicesDir, group.fileName), fileContent, 'utf8');
  console.log(`Generated service: ${group.className} -> ${group.fileName}`);
}
