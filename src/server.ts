/**
 * Orbit MCP server — stdio JSON-RPC 2.0 (Model Context Protocol, 2025-03-26 spec subset).
 * Zero runtime dependencies; runs under Bun or Node >= 18.
 *
 * Capabilities:
 *  - tools/list, tools/call      : framework knowledge + code generation + security review
 *  - resources/list, resources/read : documentation entries as orbit://knowledge/<id>
 *  - prompts/list, prompts/get   : ready-made task prompts for AI agents
 */

import { TOOLS, executeTool } from './tools';
import { readFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { KNOWLEDGE } from './knowledge';

function packageVersion(): string {
  try {
    const path = fileURLToPath(new URL('../package.json', import.meta.url));
    const parsed = JSON.parse(readFileSync(path, 'utf8')) as { version?: unknown };
    return typeof parsed.version === 'string' && parsed.version.length > 0 ? parsed.version : '0.0.0';
  } catch {
    return '0.0.0';
  }
}

export const PROTOCOL_VERSION = '2025-03-26';
export const SERVER_INFO = {
  name: '@galaxy-stack/orbit-mcp',
  version: packageVersion(),
};

type JsonRpcId = string | number | null;

interface JsonRpcRequest {
  jsonrpc: '2.0';
  id?: JsonRpcId;
  method: string;
  params?: any;
}

const PROMPTS = [
  {
    name: 'build_orbit_feature',
    description: 'Design and implement a new Orbit feature module end-to-end (module, controller, service, validation, tests).',
    arguments: [
      { name: 'feature', description: 'Feature name, e.g. "orders"', required: true },
      { name: 'storage', description: 'Storage choice: memory | sqlite | none', required: false },
    ],
  },
  {
    name: 'harden_graphql_api',
    description: 'Audit and harden an Orbit GraphQL API: introspection, depth/complexity/alias limits, auth guards.',
    arguments: [
      { name: 'code', description: 'Current GraphQL module code', required: true },
    ],
  },
  {
    name: 'migrate_from_nestjs',
    description: 'Map NestJS concepts/decorators to Orbit equivalents and produce a migration plan.',
    arguments: [
      { name: 'nest_code', description: 'NestJS source to migrate', required: true },
    ],
  },
];

function promptText(name: string, args: Record<string, string>): string {
  switch (name) {
    case 'build_orbit_feature':
      return `Build an Orbit feature module named "${args.feature}"${args.storage ? ` using ${args.storage} storage` : ''}.

Requirements:
1. Create module, controller, service (orbit_scaffold_module tool can draft the skeleton).
2. Validate all inputs with a Zod schema bound at method level: @UsePipes(new ZodValidationPipe(schema, 'body')) — @Body takes only a field name. On orbit-core 0.3.0+ an inline pipe works too: @Body(undefined, new ZodValidationPipe(schema)).
3. Add auth guards to mutating routes: @UseGuards(AuthGuard) (or the DI-provided JwtAuthGuard) from @galaxy-stack/orbit-auth with AuthModule.forRoot({ jwt: { secret } }). On orbit-auth 0.1.11 the default extractToken reads the Web Authorization: Bearer header and UnauthorizedException already maps to 401 with no filter; on 0.1.10 pass guard.extractToken and add a @UseFilters filter that tests instanceof and returns undefined for other errors. A filter written as @Catch() + instanceof + return undefined is correct on orbit-core 0.3.0 (which matches @Catch(T) via instanceof) and on 0.2.4 and earlier (which ignored @Catch metadata and ran every filter).
4. Wire the module into AppModule.
5. Include unit tests (bun:test) and an e2e test that boots the app with OrbitFactory.create(AppModule, { port: 0 }); await app.listen(0); and fetches http://127.0.0.1:\${app.port} — OrbitApplication has no handle() method.
6. Run bun test to verify. Read the orbit://knowledge/* resources and the orbit_recipe results for verified wiring; do not trust package READMEs. If the feature needs versioned routes, call app.enableVersioning() (orbit-core 0.3.2+) and annotate @Controller({ version: '1' }); for CQRS use CqrsModule.forRoot() with handlers/sagas as providers; for large responses consider createCompressionMiddleware({ stream: true }).`;
    case 'harden_graphql_api':
      return `Harden this Orbit GraphQL module:

${args.code}

Use the orbit_security_review tool (context: graphql) for the checklist, then apply fixes: disable introspection and the playground outside production, add security { maxDepth, maxComplexity, maxAliases }, guard protected resolvers, and remember that GraphQLModule builds the schema but does NOT mount HTTP — resolve GraphQLHandler in main.ts and forward /graphql requests with app.use(...).

On orbit-graphql 0.1.16 resolvers listed in GraphQLModule.forRoot({ resolvers: [...] }) are DI providers, so constructor injection works (on 0.1.15 and earlier they were constructed with new Resolver()); @ResolveField is wired for fields declared with @Field() on the object type (args are not added to the schema, @Parent()/@Loader() work); the exported ID/Int/Float symbols work in @Field type functions and @InputType() keeps the class name (0.1.15 appended Input and crashed on the symbols). Use AuthGuard or JwtAuthGuard from @galaxy-stack/orbit-auth.

Also verify that every public query/mutation route has auth or is intentionally public.`;
    case 'migrate_from_nestjs':
      return `Map this NestJS code to Orbit:

${args.nest_code}

Concept mapping: @nestjs/common route/DI decorators and API-versioning symbols (Version/VERSION_NEUTRAL/VersioningType/VersioningOptions) -> @galaxy-stack/orbit-core; parameter and method decorators (Body/Param/Query/HttpCode/UsePipes/UseGuards/UseFilters/Catch) and exceptions -> @galaxy-stack/orbit-common (re-exported from orbit-core on 0.3.0); class-validator DTOs -> Zod schemas + orbit-validation (ZodValidationPipe); @nestjs/graphql -> orbit-graphql (mount GraphQLHandler yourself); @nestjs/swagger -> orbit-swagger and its PartialType/PickType/OmitType/IntersectionType -> @galaxy-stack/orbit-mapped-types; @nestjs/cqrs -> @galaxy-stack/orbit-cqrs (plain classes implementing ICommand/IQuery; @Saga() + ofType() supported; Command/Query base classes, AsyncContext, Publishable and WithAggregateRoot do not exist); Bull queues -> @galaxy-stack/orbit-queue (QueueModule/QueueService, memory or Redis driver); EventEmitter2 -> @galaxy-stack/orbit-event-bus (EventBusModule/OnEvent); @nestjs/microservices -> orbit-microservices + a transport package such as orbit-microservices-tcp. Global pipes/guards/interceptors/filters map to app.useGlobalGuards/Pipes/Interceptors/Filters or the APP_* provider tokens on orbit-core 0.3.0 (on 0.2.4 and earlier use a shared base controller). app.setGlobalPrefix() has no equivalent (put the prefix in @Controller); app.enableVersioning() exists on orbit-core 0.3.2+; @nestjs/typeorm -> Drizzle with orbit-database 0.1.13+ (DatabaseModule.forRoot + forFeature + constructor @InjectRepository). Read the orbit://knowledge/* resources (topics versioning-pattern, cqrs-pattern, compression-pattern, mapped-types-pattern) for detailed patterns. Produce: 1) mapping table, 2) migrated files, 3) test plan.`;
    default:
      return `Unknown prompt: ${name}`;
  }
}
function ok(id: JsonRpcId, result: unknown) {
  return { jsonrpc: '2.0', id, result };
}

function err(id: JsonRpcId, code: number, message: string) {
  return { jsonrpc: '2.0', id, error: { code, message } };
}

export function handleRequest(req: JsonRpcRequest): any {
  const { id = null, method, params = {} } = req;

  switch (method) {
    case 'initialize':
      return ok(id, {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: {
          tools: {},
          resources: {},
          prompts: {},
        },
        serverInfo: SERVER_INFO,
      });

    case 'ping':
      return ok(id, {});

    case 'tools/list':
      return ok(id, { tools: TOOLS });

    case 'tools/call': {
      const { name, arguments: args } = params;
      try {
        const result = executeTool(name, args || {});
        return ok(id, result);
      } catch (e: any) {
        return ok(id, {
          content: [{ type: 'text', text: `Tool error: ${e.message}` }],
          isError: true,
        });
      }
    }

    case 'resources/list':
      return ok(id, {
        resources: KNOWLEDGE.map(k => ({
          uri: `orbit://knowledge/${k.id}`,
          name: k.title,
          description: k.summary,
          mimeType: 'text/markdown',
        })),
      });

    case 'resources/read': {
      const uri: string = params.uri || '';
      const idPart = uri.replace('orbit://knowledge/', '');
      const entry = KNOWLEDGE.find(k => k.id === idPart);
      if (!entry) return err(id, -32602, `Unknown resource: ${uri}`);
      return ok(id, {
        contents: [{
          uri,
          mimeType: 'text/markdown',
          text: `# ${entry.title}\n\n${entry.content}`,
        }],
      });
    }

    case 'prompts/list':
      return ok(id, { prompts: PROMPTS });

    case 'prompts/get': {
      const prompt = PROMPTS.find(p => p.name === params.name);
      if (!prompt) return err(id, -32602, `Unknown prompt: ${params.name}`);
      const promptArgs = (params.arguments || {}) as Record<string, string>;
      const missing = prompt.arguments
        .filter((arg: { required?: boolean }) => arg.required)
        .map((arg: { name: string }) => arg.name)
        .filter((argName: string) => typeof promptArgs[argName] !== 'string' || promptArgs[argName].trim().length === 0);
      if (missing.length > 0) {
        return err(id, -32602, `Missing required prompt argument(s) for ${params.name}: ${missing.join(', ')}`);
      }
      return ok(id, {
        messages: [{
          role: 'user',
          content: {
            type: 'text',
            text: promptText(params.name, promptArgs),
          },
        }],
      });
    }

    default:
      return err(id, -32601, `Method not found: ${method}`);
  }
}

/** Read newline-delimited JSON-RPC from stdin, write responses to stdout. */
export async function serveStdio(
  input: NodeJS.ReadableStream = process.stdin,
  output: NodeJS.WritableStream = process.stdout
): Promise<void> {
  let buffer = '';
  const out = output as NodeJS.WriteStream;

  const handleLine = (raw: string) => {
    const line = raw.trim();
    if (!line) return;
    let response: unknown;
    try {
      const req = JSON.parse(line) as JsonRpcRequest;
      if (req === null || typeof req !== 'object' || req.jsonrpc !== '2.0' || typeof req.method !== 'string') {
        response = err(req?.id ?? null, -32600, 'Invalid Request');
      } else if (req.id === undefined) {
        // Notifications produce no response
        return;
      } else {
        response = handleRequest(req);
      }
    } catch {
      response = err(null, -32700, 'Parse error');
    }
    out.write(JSON.stringify(response) + '\n');
  };

  const decoder = new TextDecoder('utf-8');
  for await (const chunk of input as any) {
    buffer += typeof chunk === 'string' ? chunk : decoder.decode(chunk, { stream: true });
    let newlineIndex: number;
    while ((newlineIndex = buffer.indexOf('\n')) !== -1) {
      handleLine(buffer.slice(0, newlineIndex));
      buffer = buffer.slice(newlineIndex + 1);
    }
  }
  buffer += decoder.decode();
  // A client that closes stdin without a trailing newline still sent a request.
  if (buffer.trim().length > 0) {
    handleLine(buffer);
    buffer = '';
  }
}

/**
 * True when this file is the process entry point. Bun exposes `import.meta.main`; Node only added
 * it in 24.2, so on Node 18-22 (which this server claims to support) fall back to comparing the
 * real path of `process.argv[1]` with this module's URL.
 */
export function isEntryPoint(
  argv1: string | undefined,
  moduleUrl: string,
  // null means the runtime did not expose import.meta.main; pass true/false to override in tests.
  mainFlag: boolean | null = (import.meta as { main?: boolean }).main ?? null,
): boolean {
  if (typeof mainFlag === 'boolean') return mainFlag;
  if (!argv1) return false;
  try {
    return realpathSync(argv1) === realpathSync(fileURLToPath(moduleUrl));
  } catch {
    return false;
  }
}

if (isEntryPoint(process.argv[1], import.meta.url)) {
  serveStdio().catch((e) => {
    console.error('orbit-mcp fatal:', e);
    process.exit(1);
  });
}
