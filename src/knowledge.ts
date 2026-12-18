/**
 * Orbit framework knowledge base served to AI coding agents over MCP.
 * Content is curated from the official Orbit documentation.
 */

import { API_SURFACE_CONTENT, API_SURFACE_PACKAGES } from './generated/api-surface';

export interface KnowledgeEntry {
  id: string;
  title: string;
  summary: string;
  content: string;
}

export const KNOWLEDGE: KnowledgeEntry[] = [
  {
    id: 'module-pattern',
    title: 'Module pattern',
    summary: 'Organize features into @Module classes with imports/providers/controllers/exports.',
    content: `Every Orbit feature lives in a class decorated with @Module(). The module wires up its own controllers, providers, and child modules:

\`\`\`ts
import { Module } from '@galaxy-stack/orbit-core';
import { UserController } from './user.controller';
import { UserService } from './user.service';

@Module({
  imports: [DatabaseModule.forRoot({ type: 'sqlite', database: './app.db' })],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
\`\`\`

Rules:
- providers list everything the module instantiates (services, repositories).
- exports must list providers that other modules may inject.
- imports list other modules (or dynamic modules such as CacheModule.forRoot(...)).
- The root AppModule imports every feature module and nothing else.
- Dynamic modules built from the same module class each compile independently on **orbit-core 0.3.2+** (they collided through 0.3.1): the scanner caches dynamic modules by object identity and static modules by metatype, so \`DatabaseModule.forRoot()\` + \`DatabaseModule.forFeature()\`, two \`forFeature()\` calls and \`CqrsModule.forRoot()\` + \`GraphQLModule.forRoot()\` all keep their own providers. The same \`DynamicModule\` object is still compiled once. On orbit-core <= 0.3.1 only the first dynamic module of a class was compiled (see topic "pitfalls").
- \`@Global()\` on a module class (from @galaxy-stack/orbit-core), or \`global: true\` on a dynamic module, exports its providers to every module in the tree transitively (measured on 0.3.0: a \`@Global()\` helper imported by a feature module resolved in the root module). Global enhancer providers use the \`APP_GUARD\` / \`APP_PIPE\` / \`APP_INTERCEPTOR\` / \`APP_FILTER\` tokens from orbit-core (see topic "recipes").
- **Module encapsulation is opt-in on orbit-core 0.3.2+:** the default container is flat (one instance per token, shared across modules, imports/exports are metadata). Pass \`OrbitFactory.create(AppModule, { strictModuleBoundaries: true })\` to fail fast at bootstrap when a provider, controller or module injects a token that is not declared locally, exported by its imports (including transitive re-exports), provided by a global module, a framework token (\`REQUEST\`, \`Container\`, \`APP_*\`) or \`@Optional()\`; every violation is collected into one \`ModuleBoundaryError\` (\`error.violations\`) exported from \`@galaxy-stack/orbit-core\` alongside \`validateModuleBoundaries\`.`,
  },
  {
    id: 'controller-pattern',
    title: 'Controller and route decorators',
    summary: '@Controller for the path prefix; @Get/@Post/@Put/@Patch/@Delete for routes; @Body/@Param/@Query from orbit-common for inputs.',
    content: `Controllers declare REST routes. Method argument decorators extract request data:

\`\`\`ts
import { Controller, Get, Post } from '@galaxy-stack/orbit-core';
import { Body, Param, Query, HttpCode } from '@galaxy-stack/orbit-common';

@Controller('users')
export class UserController {
  constructor(private readonly users: UserService) {}

  @Get()
  list(@Query('page') page = '1') {
    return this.users.list(Number(page));
  }

  @Get(':id')
  find(@Param('id') id: string) {
    return this.users.find(id);
  }

  @Post()
  @HttpCode(201)
  create(@Body() body: CreateUserDto) {
    return this.users.create(body);
  }
}
\`\`\`

- Route and DI decorators (\`Controller/Get/Post/Put/Patch/Delete/Module/Injectable/Inject/Optional/Scope\`) come from @galaxy-stack/orbit-core. Parameter/method decorators (\`Body/Param/Query/Headers/Req/Res/HttpCode/UsePipes/UseGuards/UseFilters/UseInterceptors/Catch\`) come from @galaxy-stack/orbit-common; on orbit-core 0.3.0 they are ALSO re-exported from @galaxy-stack/orbit-core (measured: \`core.Body === common.Body\`), so either import works there. On 0.2.4 and earlier importing \`Body\` from orbit-core throws \`Export named 'Body' not found\` — importing from orbit-common works on all versions.
- Both \`@Controller('users')\` and \`@Controller('/users')\` match \`/users\`. Prefixing belongs on the controller path; Orbit has no \`app.setGlobalPrefix()\`.
- Return values are serialized to JSON automatically. Throwing an HttpException subclass (or a common exception such as NotFoundException) sets the status code; see topic "pitfalls" for @HttpCode version differences.
- \`@Res() res\` injects an \`OrbitResponse\` controller (\`status(code)\`, \`header(name, value)\`, \`setHeader\`, \`getHeader\`, \`removeHeader\`, \`json(body)\`, \`send(body)\`, \`end()\`, \`redirect(url, status?)\`, \`sent\`). Returning \`undefined\` after \`res.status(202)\` answers 202; returning a JSON object with \`@Res()\` answers 200 and only the headers set on \`res\` are merged (measured on 0.3.0). Method decorators \`@HttpCode(n)\`, \`@Header(name, value)\`, \`@Redirect(url?, statusCode?)\` and \`@Render(template)\` are re-exported from orbit-core on 0.3.0; \`@Render\` answers 501 unless a view engine is configured.
- Use \`@Req() request: Request\` (orbit-common) plus \`@Inject(DATA_SOURCE)\` when a handler needs raw request data or the database.`,
  },
  {
    id: 'di-pattern',
    title: 'Dependency injection',
    summary: '@Injectable classes are resolved by constructor; scopes are DEFAULT, REQUEST and TRANSIENT — since orbit-core 0.3.0 REQUEST is per HTTP request (shared within one request, fresh across requests) and @Inject(REQUEST) resolves the Web Request.',
    content: `Mark providers with @Injectable() and inject them through constructor parameters, or with @Inject(token) for string/symbol tokens:

\`\`\`ts
import { Injectable, Inject, Scope } from '@galaxy-stack/orbit-core';
import { DATA_SOURCE, BunDataSource } from '@galaxy-stack/orbit-database';

@Injectable({ scope: Scope.DEFAULT }) // default: one instance per container
export class UserService {
  constructor(@Inject(DATA_SOURCE) private readonly db: BunDataSource) {}
}
\`\`\`

Scope semantics measured on the published @galaxy-stack/orbit-core@0.3.2 (0.3.0/0.3.1 differences called out):
- \`Scope.DEFAULT\` — one instance per container; repeated \`resolve()\` returns the same object. A DEFAULT provider that injects the \`REQUEST\` token or depends (directly or transitively) on a REQUEST-scoped provider becomes effectively REQUEST-scoped.
- \`Scope.REQUEST\` — inside an HTTP request the container uses a per-request store (\`AsyncLocalStorage\`, entered by \`RequestHandler\`): the controller, its injected providers and \`@Inject(REQUEST)\` share one instance, and the next request gets a fresh one. Outside a request scope \`container.resolve()\` creates a fresh instance on each call.
- \`Scope.TRANSIENT\` — a fresh instance on every injection / resolve.
- **Fixed in 0.3.1 (not in 0.3.0):** (a) a provider or controller that injects \`REQUEST\` is automatically request-scoped — no \`@Injectable({ scope: Scope.REQUEST })\` needed; on 0.3.0 it stayed a DEFAULT singleton and leaked the first request's instance; (b) a \`useExisting\` alias inherits its target's effective scope (on 0.3.0 an alias of a REQUEST provider was cached as a singleton — this broke \`{ provide: APP_GUARD, useExisting: RequestScopedGuard }\`); (c) \`Container.getEffectiveScope(token)\` is public and returns \`Scope.REQUEST\` / \`DEFAULT\` / \`TRANSIENT\`, or \`undefined\` for an unknown token (on 0.3.0 it was private); (d) \`OrbitFactory.create\` registers the \`OrbitApplication\` instance in the container (\`container.has(OrbitApplication) === true\`, \`await container.resolve(OrbitApplication) === app\`), so non-HTTP handlers can read imperative globals.

\`@Inject(REQUEST)\` works on 0.3.0+: inside a request it resolves to the Web \`Request\` object (measured: \`request instanceof Request === true\` and the URL matched the request); outside a request scope resolving \`REQUEST\` throws "The REQUEST token is only available inside a request scope.". On 0.2.4 and earlier there was no per-request store — two \`resolve()\` calls in the same request returned different \`Scope.REQUEST\` instances — so keep request data as method arguments if the app must also run on those versions. On 0.3.1 the REQUEST token can also be bound manually with \`container.runWithRequestScope(async () => { container.setRequestValue(REQUEST, request); ... })\`.

- Constructor parameter types come from \`emitDecoratorMetadata\`. A project without that compiler option must use explicit \`@Inject(token)\` decorators.
- \`@Optional()\` marks a parameter whose missing provider resolves to \`undefined\` (measured: no boot error for an unregistered optional dependency).
- An unregistered class decorated with \`@Injectable()\` is auto-registered on first resolution (measured on 0.3.0: a controller injecting an unregistered \`@Injectable()\` service answered 200). An unregistered class WITHOUT \`@Injectable()\`, or an unknown token, throws \`No provider found for ...\` (measured: 500 / boot error). Register providers in a module and export them to share them across modules.
- \`@Global()\` class modules (and dynamic modules with \`global: true\`) are visible transitively: a provider exported by a \`@Global()\` module resolves from any module in the tree (verified on 0.3.0).`,
  },
  {
    id: 'graphql-pattern',
    title: 'GraphQL resolvers and security',
    summary: '@Resolver/@Query/@Mutation build the schema; GraphQLModule provides GraphQLHandler but does not mount HTTP. orbit-graphql 0.1.17 executes guards/interceptors and Orbit parameter decorators for every field; 0.1.16 fixed resolver DI, @ResolveField, @InputType naming and ID/Int/Float symbols; 0.1.15 and earlier had those traps.',
    content: `GraphQLModule.forRoot() builds an executable schema and registers a \`GraphQLHandler\` provider. It does NOT attach HTTP routes itself — resolve the handler and forward \`/graphql\` requests from \`main.ts\`:

\`\`\`ts
// app.module.ts
import { Module } from '@galaxy-stack/orbit-core';
import { GraphQLModule } from '@galaxy-stack/orbit-graphql';
import { AppResolver } from './app.resolver';

@Module({
  imports: [
    GraphQLModule.forRoot({
      path: '/graphql',
      playground: process.env.NODE_ENV !== 'production',
      introspection: process.env.NODE_ENV !== 'production',
      security: { maxDepth: 10, maxComplexity: 1000, maxAliases: 30 },
      resolvers: [AppResolver],
    }),
  ],
})
export class AppModule {}
\`\`\`

\`\`\`ts
// main.ts — GraphQLModule does not mount itself
import { OrbitFactory } from '@galaxy-stack/orbit-core';
import type { GraphQLHandler } from '@galaxy-stack/orbit-graphql';
import { AppModule } from './app.module';

const app = await OrbitFactory.create(AppModule, { port: 3000, logger: true });
const handler = await app.getContainer().resolve<GraphQLHandler>('GraphQLHandler');
app.use(async (request, next) => {
  if (new URL(request.url).pathname !== '/graphql') return next();
  return handler.handle(request);
});
await app.listen();
\`\`\`

Resolver shape that works on published orbit-graphql@0.1.16:

\`\`\`ts
import { Resolver, Query, Mutation, Args, ObjectType, Field, InputType, ID } from '@galaxy-stack/orbit-graphql';

@ObjectType()
export class Greeting {
  @Field(() => ID) id: string;   // exported ID/Int/Float symbols work on 0.1.16
  @Field() message: string;
}

@InputType()                       // bare @InputType() keeps the class name: CreateGreetingInput
export class CreateGreetingInput {
  @Field() message: string;
}

@Resolver()
export class AppResolver {
  private readonly items: Greeting[] = [{ id: '1', message: 'Hello' }];

  @Query(() => [Greeting])
  greetings() { return this.items; }

  @Mutation(() => Greeting)
  createGreeting(@Args('input', { type: () => CreateGreetingInput }) input: CreateGreetingInput) {
    const greeting = { id: String(this.items.length + 1), message: input.message };
    this.items.push(greeting);
    return greeting;
  }
}
\`\`\`

Measured behaviour and traps (orbit-graphql@0.1.16):
- **HTTP is not mounted for you.** POST /graphql with \`{ query, variables }\` works only after the \`GraphQLHandler\` mount above. GET /graphql serves the GraphQL Playground HTML (200) while \`playground\` is enabled and answers 405 when it is false.
- **Introspection off returns 400** \`"GraphQL introspection is disabled."\` when \`introspection: false\`.
- **Defaults:** introspection true, playground true, secureHeaders true, and \`DEFAULT_GRAPHQL_SECURITY = { maxDepth: 10, maxComplexity: 1000, maxAliases: 30 }\`. Limits run during validation before any resolver executes: \`depthLimit\`, \`complexityLimit\` (list fan-out multiplier), \`aliasLimit\`, \`blockIntrospection\`.
- **Resolver DI works on 0.1.16 when resolvers are listed in \`GraphQLModule.forRoot({ resolvers: [...] })\`:** forRoot registers every entry as a provider, injects the resolved instances into the schema factory, and passes instances to \`buildSchema\` (a plain class you pass yourself to \`buildSchema\` is constructed with \`new\`, but forRoot-provided resolvers are container instances). Constructor injection resolved services from the resolver's own module and from imported modules (measured: resolver in forRoot + \`ProductModule\` exporting the service → \`listProduct\` returned the service-backed rows). Keep the \`= new Service()\` default if the resolver may also be instantiated outside DI. On 0.1.15 and earlier resolvers were constructed with \`new Resolver()\` and constructor DI was NOT injected.
- **\`@ResolveField\` is wired on 0.1.16 for fields DECLARED on the \`@ObjectType\` with \`@Field()\`:** the resolver method replaces that field's resolver (measured: declared nullable \`label\` returned \`resolved:<id>\`). An undeclared field name is ignored. Resolver arguments are NOT added to the schema (querying \`args\` fails with \`Unknown argument\`), but \`@Parent()\` and \`@Loader()\` work. On 0.1.15 and earlier \`@ResolveField\` was not wired at all.
- **\`@Field()\` without a type function:** on 0.1.16 \`design:type\` IS read — \`string\` → String, \`number\` → Float, \`boolean\` → Boolean, \`Date\` → DateTime (serialized ISO-8601, measured \`"2024-01-02T03:04:05.000Z"\`). Array properties are NOT turned into lists by \`design:type\` (measured: \`@Field() tags: string[]\` typed as String and failed on a list value) — write \`@Field(() => [String])\` or \`@Field(() => [SomeObjectType])\` explicitly. On 0.1.15 and earlier \`design:type\` was ignored and every untyped \`@Field()\` was String.
- **Type functions:** \`() => SomeObjectType\`, \`() => [SomeObjectType]\`, \`() => ID\` / \`Int\` / \`Float\` (exported symbols work on 0.1.16), \`() => 'ID'\` / \`'Int'\` / \`'Float'\` string literals also work, and \`String\` / \`Number\` (Float) / \`Boolean\`. Passing the exported \`ID\` / \`Int\` / \`Float\` symbols crashed schema building on 0.1.15 (\`Reflect.getMetadata\` TypeError) — use the literals only if you must support <= 0.1.15.
- **\`@InputType()\` naming on 0.1.16:** bare \`@InputType()\` keeps the class name (\`CreateGreetingInput\` → \`CreateGreetingInput\`), and \`@InputType('CreateGreeting')\` exposes exactly \`CreateGreeting\` (no suffix added). On 0.1.15 and earlier both appended \`Input\` (\`@InputType()\` on \`CreateXInput\` became \`CreateXInputInput\`, \`@InputType('CreateX')\` became \`CreateXInput\`).
- **\`@Args('input', { type: () => CreateGreetingInput })\`** is required to expose an input object; \`@Args('id', { type: () => ID })\` is ID. \`@Args('text')\` with no type infers from \`design:paramtypes\` (String when unknown).
- **Never give a resolver instance property the same name as a query/mutation method.** The builder dispatches \`resolver[metadata.methodName]\`; a same-named array property breaks the call. Keep storage under a different name (e.g. \`items\`).
- **DataLoader:** use \`createDataLoader(batchFn)\` in \`loaders\` and \`@Loader('name') loader: DataLoader\`. The exported \`DataLoader\` class constructor expects an options object (\`new DataLoader({ batchFn })\`), so \`new DataLoader(batchFn)\` inside a loader factory does not work. Loader factories run per request.
- **\`@Context()\`** receives \`{ request, loaders }\` (measured keys: \`request\`, \`loaders\`); \`@Loader\` resolves from that per-request context.
Guards, interceptors and parameter decorators on orbit-graphql@0.1.17 (measured):
- **Guards and interceptors are executed for every resolver field** (queries, mutations, \`@ResolveField\`, subscriptions and raw \`graphql()\`/\`subscribe()\`): \`APP_GUARD\`/\`APP_INTERCEPTOR\` providers, \`app.useGlobalGuards()\`/\`useGlobalInterceptors()\`, module options \`guards\`/\`interceptors\`, resolver class decorators, then method decorators. On 0.1.16 and earlier \`@UseGuards()\` was metadata only — authorization had to live in resolvers or the context factory.
- **Auth works unchanged:** \`AuthModule.forRoot({ jwt: { secret } })\` + \`{ provide: APP_GUARD, useExisting: JwtAuthGuard }\` and \`@Public()\` / \`@Roles('admin')\` / \`@CurrentUser()\` on resolvers (\`@Public()\` beats \`@Roles()\`; \`@Roles('user','admin')\` is any-of). Raw \`graphql()\` and WebSocket subscriptions need a \`request\` in the context (\`contextValue: { request }\` / \`onConnect\` returning \`{ request: new Request(...) }\`); without it an auth guard rejects with \`No token provided\`.
- **Throttling works unchanged:** \`ThrottlerModule\` + \`{ provide: APP_GUARD, useExisting: ThrottlerGuard }\` or \`@UseGuards(ThrottlerGuard)\`, \`@Throttle(limit, ttl)\` / named map / \`@SkipThrottle()\` on resolvers; headers \`X-RateLimit-*\` and \`Retry-After\` are written on the GraphQL HTTP response and a rejected field carries \`extensions: { code: 'TOO_MANY_REQUESTS', statusCode: 429, retryAfter, throttler }\`. Each field has its own key.
- **Errors stay HTTP 200 with an \`errors\` array.** Guard/interceptor \`HttpException\` errors map to \`extensions\`: 401 \`UNAUTHENTICATED\`, 403 \`FORBIDDEN\`, 404 \`NOT_FOUND\`, 409 \`CONFLICT\`, 418 \`HTTP_418\`, 429 \`TOO_MANY_REQUESTS\` (+ \`retryAfter\`, \`throttler\`). Root \`@Query\` fields are non-null by default, so a rejected root field yields \`data: null\`; a nullable field (\`@Field({ nullable: true })\`) yields partial data with the field null. A resolver-thrown plain \`Error\` has no \`extensions\`; pre-set \`extensions\` (e.g. a \`GraphQLError\` code) are preserved verbatim.
- **ExecutionContext for guards/interceptors:** \`getType() === 'graphql'\`, \`getClass()\`/\`getHandler()\` are the resolver class/method, \`getRequest()\` is the HTTP \`Request\`, \`getResponse()\` is the per-request \`OrbitResponse\` (headers merge into the response), \`switchToRpc()\` exposes \`getData()\`/\`getContext()\`, \`switchToWs()\` exposes the subscription field name as \`getPattern()\`.
- **Orbit parameter decorators resolve on resolvers:** \`@Req()\`, \`@Res()\`, \`@Headers()\` / \`@Headers('X-Foo')\`, \`@Ip()\` (first \`X-Forwarded-For\` else \`'unknown'\`), \`@HostParam()\`/\`'host'\` (URL hostname), \`'hostname'\` (\`Host\` header), \`'sub'\` (first hostname label), \`@Session()\` (fresh per request; a guard may seed \`request.__session\`), \`createParamDecorator(fn)\` (\`(data, executionContext)\`), and \`@CurrentUser()\` after auth guards. \`@Body\`/\`@Query\`/\`@Param\` have no GraphQL equivalent — use \`@Args()\`.
- **Request-scoped resolvers (needs orbit-core >= 0.3.1):** a resolver injecting \`REQUEST\` or depending on a \`Scope.REQUEST\` provider makes \`GraphQLHandler\` resolve a fresh handler per request. The router opens the request scope when the handler is mounted on a controller route (\`@Controller('graphql')\` + \`@Post() handle(@Req() request) { return this.handler.handle(request); }\`); from custom middleware wrap the call in \`container.runWithRequestScope(...)\` + \`setRequestValue(REQUEST, request)\`. On core 0.3.0 the handler falls back to the startup-resolved instance (\`The REQUEST token is only available inside a request scope.\` becomes a 500 if a REQUEST-scoped resolver is called from plain middleware).
- **\`app.useGlobalGuards()\` / \`useGlobalInterceptors()\` on GraphQL require orbit-core >= 0.3.1** (0.3.1 registers \`OrbitApplication\` in the container so the handler can read imperative globals); \`APP_GUARD\` providers, module options and resolver decorators work on 0.3.0 too.
- Exported for advanced use: \`GraphQLExecutionContext\`, \`createGraphQLExecutionContext\`, \`GraphQLEnhancerRuntime\`, \`resolveGraphQLEnhancerRuntime\`, \`registerGraphQLRuntime\`, \`getRegisteredGraphQLRuntime\`, \`attachGraphQLRuntime\`, \`enrichGraphQLError\`, \`normalizeGraphQLEnhancerError\`, \`graphQLStatusCodeToErrorCode\`, \`applyCommonParameterDecorators\`, \`GRAPHQL_RUNTIME_KEY\`.`,

  },
  {
    id: 'validation-pattern',
    title: 'Validation with Zod',
    summary: 'Bind a Zod schema with ZodValidationPipe (or ValidationPipe) via @UsePipes or an inline parameter pipe; @HttpCode masking is fixed since orbit-core 0.2.4.',
    content: `Validate request payloads with Zod. The CLI installs zod@4; both pipes accept the Zod v4 \`issues\` and the legacy v3 \`errors\` shape.

Import sources: route decorators \`Controller/Get/Post/Module\` and the pipe classes \`ValidationPipe/ZodValidationPipe\` come from @galaxy-stack/orbit-core; parameter and method decorators \`Body/Param/Query/HttpCode/UsePipes/UseGuards/UseFilters/Catch\` come from @galaxy-stack/orbit-common. On orbit-core 0.3.0 those decorators are also re-exported from @galaxy-stack/orbit-core, so importing \`Body\` from core works there; on 0.2.4 and earlier only @galaxy-stack/orbit-common exports them (\`Export named 'Body' not found\` from core). Importing from orbit-common works on every version.

Simple handler — bind the schema to the pipe at method level:

\`\`\`ts
import { Controller, Post, ZodValidationPipe } from '@galaxy-stack/orbit-core';
import { Body, UsePipes } from '@galaxy-stack/orbit-common';
import { z } from 'zod';

const CreateMemberSchema = z.object({ name: z.string().min(2), email: z.string().email() });

@Controller('members')
export class MembersController {
  @Post()
  @UsePipes(new ZodValidationPipe(CreateMemberSchema, 'body'))
  create(@Body() dto: z.infer<typeof CreateMemberSchema>) { return this.members.create(dto); }
}
\`\`\`

Two pipes accept Zod schemas:
- \`new ZodValidationPipe(schema, scope?)\` — throws \`BadRequestException("Validation failed: <path>: <message>")\`. \`scope\` is optional (\`'body' | 'query' | 'param' | 'custom'\` or an array); only argument kinds matching the scope are transformed.
- \`new ValidationPipe({ schema, scope?, transform?, ... })\` — reads \`options.schema\` or \`metadata.metatype?.schema\` (\`createZodDto(schema)\` attaches \`.schema\`); \`transform\` defaults to true.

Rules:
- **Inline parameter pipes work on orbit-core 0.3.0 + orbit-common 0.2.0:** the parameter decorators take \`(data?, ...pipes)\`. \`@Body(undefined, new ZodValidationPipe(schema))\`, \`@Body('name', new ZodValidationPipe(nameSchema))\` and \`@Param('id', new ZodValidationPipe(idSchema))\` all validated correctly (measured: 200 valid, 400 \`Validation failed: ...\` invalid; \`@Body('name', pipe)\` received the property value, not the body). On 0.2.4 and earlier the parameter decorators accepted only the field name, so \`@Body(new ZodValidationPipe(...))\` passed the pipe instance as the data selector and silently disabled validation (measured on 0.3.0: the handler ran with \`undefined\`). Use \`@UsePipes\` at method/class level if the app must run on <= 0.2.4.
- Do NOT write \`@Body(new ZodValidationPipe(schema))\`: the first argument is the field selector — a pipe there is treated as a field name and validation is skipped. To validate the whole body inline write \`@Body(undefined, new ZodValidationPipe(schema))\`.
- \`@UsePipes\` is method/class level and runs for EVERY argument. When a handler mixes a validated body with \`@Param\`/\`@Query\` strings, pass the scope (\`new ZodValidationPipe(schema, 'body')\`) or write one pipe that checks \`metadata.type === 'body'\` and returns other kinds untouched.
- **\`@HttpCode(n)\` masked failure statuses in @galaxy-stack/orbit-core <= 0.2.3:** the shipped build used \`status: httpCode || response.status\`, so a handler decorated \`@HttpCode(201)\` answered 201 even when a pipe rejected the body or \`ThrottlerGuard\` rejected the request. Measured on 0.2.3: a rejecting pipe without \`@HttpCode\` answered 400; the same handler with \`@HttpCode(201)\` answered 201; throttling answered \`200,200,429,429\` without \`@HttpCode\` and 201,201,201 with it.
  **Fixed in 0.2.4 (still fixed in 0.3.0):** published \`orbit-core/dist/index.js\` computes \`const status = response.status >= 400 ? response.status : httpCode || response.status;\` — verify your install with \`orbit_environment\`. On 0.2.4+ use \`@HttpCode(201)\` normally; if you must support 0.2.3 or older, keep \`@HttpCode\` off any handler that can fail and return an explicit \`Response\` with the success status. Do not conclude that \`ZodValidationPipe\` or \`ValidationPipe\` is broken — it is not; the earlier "unreliable on Bun" note was a misdiagnosis of exactly this symptom.
- Invalid input returns 400 through \`BadRequestException\`.`,
  },
  {
    id: 'security-checklist',
    title: 'Security checklist',
    summary: 'Built-in secure headers, SecurityModule caveats, rate limiting, validation, GraphQL limits, AuthGuard wiring, sanitizers — verified against orbit-core@0.3.2, orbit-security@0.1.11, orbit-throttler@0.1.12 and orbit-auth@0.1.11.',
    content: `Minimum hardening for an Orbit backend, verified against orbit-core@0.3.2, orbit-security@0.1.11, orbit-throttler@0.1.12 and orbit-auth@0.1.11 (0.1.x/0.2.4-era differences called out where a package changed):

1. **Secure headers are already on by default.** \`OrbitFactory.create(AppModule, { security: false })\` disables them; \`OrbitFactory.create(AppModule, { security: { frameguard: 'DENY', hsts: { maxAge: 31536000 } } })\` customizes them. Defaults: \`X-Frame-Options: SAMEORIGIN\`, \`Strict-Transport-Security: max-age=15552000; includeSubDomains\`, \`X-Content-Type-Options: nosniff\`, \`Referrer-Policy: no-referrer\`, \`Cross-Origin-Opener-Policy: same-origin\`, \`Cross-Origin-Resource-Policy: same-origin\`, \`X-Permitted-Cross-Domain-Policies: none\`, \`X-DNS-Prefetch-Control: off\`, \`Origin-Agent-Cluster: ?1\`. This option uses \`SecureHeaderOptions\` from orbit-common, where \`frameguard\` is the string \`'DENY' | 'SAMEORIGIN' | false\` — passing \`{ action: 'deny' }\` (the Helmet shape) writes the literal \`[object Object]\` header. Keep \`frameguard\` a string here.
2. **SecurityModule.forRoot(...) does not apply middleware for you.** It only registers providers (\`SECURITY_MODULE_OPTIONS\`, \`CryptoUtils\`, \`HelmetMiddleware\`, \`CsrfMiddleware\`). Nothing calls \`HelmetMiddleware.use\` or \`CsrfMiddleware.use\`, so passing \`helmet\` or \`csrf\` options changes no response until you mount the middleware yourself. \`helmet\` and \`csrf\` take an options object or \`false\`, never \`true\` (\`helmet?: HelmetOptions | false\`, \`csrf?: CsrfOptions | false\`). Option members are in the generated surface: \`{ symbol: 'SecurityModuleOptions' }\`, \`{ symbol: 'CsrfOptions' }\`, \`{ symbol: 'HelmetOptions' }\`, \`{ symbol: 'CorsOptions' }\`.
3. **\`HelmetMiddleware\` and \`CsrfMiddleware\` still cannot be mounted as-is in 0.1.11.** Both implement a 3-argument \`use(req, res, next)\`, but the core middleware pipeline calls middleware as \`(request, next)\` and expects a \`Response\`. \`app.use(new HelmetMiddleware())\` and \`consumer.apply(HelmetMiddleware).forRoutes('*')\` throw \`TypeError: next is not a function\` and answer **500** (measured on 0.1.11). The built-in core secure headers above already cover the OWASP headers; for extra headers write a 2-arg middleware (a class with \`use(request, next)\` or a function \`(request, next) => Promise<Response>\`), which does work via \`app.use\` and \`consumer.apply\`.
4. **App-level rate limiting works through \`rateLimit()\`.** \`const limiter = rateLimit({ windowMs: 60_000, maxRequests: 100 })\` then \`app.use(limiter.createMiddleware())\` or \`consumer.apply(limiter.createMiddleware()).forRoutes('*')\` — both verified. Without a key it returns 429 \`{ statusCode: 429, message: 'Too many requests, please try again later.', error: 'Too Many Requests' }\` with \`Retry-After\`. \`tokenBucket()\` exposes the same \`createMiddleware()\`.
5. **Per-route throttling:** \`ThrottlerModule.forRoot({ ttl: 60, limit: 100 })\` (global) plus \`@UseGuards(ThrottlerGuard)\` and \`@Throttle(limit, ttl)\` from @galaxy-stack/orbit-throttler. **On 0.1.11 \`ThrottlerException\` extends \`HttpException\` (status 429), so the pipeline maps it automatically:** measured 429 \`{"statusCode":429,"message":"Too Many Requests"}\` with no filter. A \`@UseFilters\` filter is optional and only needed for a custom 429 body; with one, keep the shape \`@Catch()\` catch-all + \`instanceof ThrottlerException\` + \`return undefined\` (that works both on 0.3.0, which matches \`@Catch(T)\` via \`instanceof\`, and on 0.2.4 and earlier, which ignored \`@Catch\` metadata and ran every attached filter). On throttler 0.1.10 \`ThrottlerException\` extended \`Error\`, so a filter was mandatory to avoid a 500. The default tracker on 0.1.11 reads Web \`Request\` \`Headers\` and the first \`x-forwarded-for\` IP (then \`x-real-ip\`) — measured: different \`X-Forwarded-For\` clients get separate buckets, same IP hits 429, and \`X-RateLimit-Limit\`, \`X-RateLimit-Remaining\`, \`X-RateLimit-Reset\` and \`Retry-After\` are written on the response (0.1.10's tracker read \`headers['x-forwarded-for']\` on a \`Headers\` object, so every client shared one \`'unknown'\` bucket). Pass \`getTracker\` only for a custom key.
6. **Validation:** \`@UsePipes(new ZodValidationPipe(schema, 'body'))\` or \`new ValidationPipe({ schema, scope: 'body' })\` on every write handler, or an inline parameter pipe \`@Body(undefined, new ZodValidationPipe(schema))\` on orbit-core 0.3.0. Never \`@Body(new ZodValidationPipe(schema))\` — the first argument is the field selector, so validation is skipped. Details in topic \`validation-pattern\`.
7. **GraphQL:** introspection and playground off in production, \`security: { maxDepth: 10, maxComplexity: 1000, maxAliases: 30 }\`, and mount the handler explicitly (see topic \`graphql-pattern\`). On orbit-graphql 0.1.17 guards and interceptors run for every resolver field — register \`{ provide: APP_GUARD, useExisting: JwtAuthGuard }\` / \`ThrottlerGuard\` and use \`@Public()\`, \`@Roles()\`, \`@CurrentUser()\`, \`@Throttle()\` on resolvers instead of hand-rolling auth inside them (raw \`graphql()\` and WebSocket subscriptions need a \`request\` in the context).
8. **JWT auth on orbit-auth@0.1.11:** \`AuthModule.forRoot({ jwt: { secret: process.env.JWT_SECRET } })\`, then \`@UseGuards(AuthGuard)\` (or the DI-provided \`JwtAuthGuard\`, both exported by orbit-auth 0.1.11; the strategy subclasses \`LocalAuthGuard\` / \`GoogleAuthGuard\` do not exist). **The default \`extractToken\` now reads Web \`Request\` headers** (\`Authorization: Bearer <token>\` worked with no custom extractor — measured 200 on a protected route; on 0.1.10 the default returned \`'No token provided'\`, so a custom \`extractToken\` was needed there). \`UnauthorizedException\` and \`ForbiddenException\` from orbit-auth extend core \`HttpException\` on 0.1.11, so the pipeline maps them to 401/403 with no filter (measured; on 0.1.10 they extended \`Error\` and answered 500 without a filter). \`@Public()\` and \`@Roles('admin')\` work (verified: public 200, admin 200, wrong role 403 "Insufficient permissions", bad token 401 "Invalid token", no token 401). \`@CurrentUser()\` resolves \`request.user\` on 0.1.11 (measured: the decoded payload arrived in the handler; on 0.1.10 it was metadata-only and \`undefined\`). \`jose\` is a peer dependency of @galaxy-stack/orbit-auth and must be installed.
9. **Never log secrets; store JWT secrets in env (\`ConfigModule\` / \`process.env\`).**
10. **Sanitize stored HTML with orbit-security functions:** \`sanitizeHtml(input, options)\`, \`stripHtml(input)\`, \`escapeHtml\`, \`sanitizeString\`, \`sanitizeObject\`, or the pipes \`SanitizationPipe\`, \`XssPipe\`, \`SqlInjectionPipe\`. Measured: \`new SanitizationPipe().transform('<script>alert(1)</script>hello')\` returns \`'hello'\`; \`SqlInjectionPipe\` throws \`'SQL injection attempt detected'\`. There is no \`Sanitizer\` export and no \`ApiKeyGuard\`; API keys use \`createApiKeyManager().createMiddleware()\` (see the recipes topic).`,
  },
  {
    id: 'database-pattern',
    title: 'Database and repository',
    summary: 'DatabaseModule (Drizzle) with BunDataSource, DrizzleRepository, @InjectRepository constructor DI and @Transactional — forRoot + forFeature works on orbit-core 0.3.2+ and orbit-database 0.1.13+ (the module-cache trap is fixed there).',
    content: `Orbit database is a Drizzle data source wrapped in \`BunDataSource\`. \`drizzle-orm\` is a peer dependency and is required at runtime even for SQLite (without it: \`SQLite initialization failed: Cannot find package 'drizzle-orm'\`). Install \`@galaxy-stack/orbit-database drizzle-orm\`.

\`\`\`ts
// app.module.ts
import { Module } from '@galaxy-stack/orbit-core';
import { DatabaseModule } from '@galaxy-stack/orbit-database';

@Module({
  imports: [DatabaseModule.forRoot({ type: 'sqlite', database: './app.db' })],
  controllers: [MembersController],
  providers: [MembersService, MemberRepository],
})
export class AppModule {}
\`\`\`

\`\`\`ts
// member.entity.ts — decorators describe the entity; the Drizzle table drives the queries
import { Entity, PrimaryGeneratedColumn, Column } from '@galaxy-stack/orbit-database';
import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';

export const membersTable = sqliteTable('members', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
});

@Entity('members')
export class Member {
  @PrimaryGeneratedColumn('increment') id!: number;
  @Column() name!: string;
}
\`\`\`

\`\`\`ts
// member.repository.ts — preferred concrete repository shape
import { Inject, Injectable } from '@galaxy-stack/orbit-core';
import { DATA_SOURCE, DrizzleRepository, type BunDataSource } from '@galaxy-stack/orbit-database';
import { Member, membersTable } from './member.entity';

@Injectable()
export class MemberRepository extends DrizzleRepository<Member> {
  constructor(@Inject(DATA_SOURCE) ds: BunDataSource) {
    super(ds.getDrizzle(), membersTable, Member);
  }
}
\`\`\`

**Dynamic modules + repository DI were broken through orbit-core 0.3.1 / orbit-database 0.1.12 and are fixed in orbit-core 0.3.2 + orbit-database 0.1.13.** Through 0.3.1 the scanner cached compiled modules by their \`module\` metatype, so every \`DatabaseModule\` dynamic module shared one compiled module and only the first one's providers existed: \`forRoot()\` + \`forFeature([Member], map)\` answered \`No provider found\` for \`'REPOSITORY_Member'\` (also when \`forFeature\` lived in an imported feature module), two \`forFeature\` calls lost both repositories, \`forFeature\` alone missed \`Symbol(DATA_SOURCE)\`, and \`@InjectRepository(Member)\` was metadata-only (\`Cannot resolve dependency at index 0\`). **On orbit-core 0.3.2+ and orbit-database 0.1.13+ the complete shape works:** dynamic modules are cached by object identity (static modules still by metatype), so each dynamic module compiles with its own providers; \`@InjectRepository(Member)\` is a constructor-parameter decorator that writes the core DI token \`REPOSITORY_Member\` (\`getRepositoryToken(Member)\` returns the same string); and \`DatabaseModule.forFeature([Member], new Map([[Member, membersTable]]))\` provides it. Verified end to end through \`OrbitFactory\`: \`forRoot\` + \`forFeature\` + \`constructor(@InjectRepository(RepoUser) repo: Repository<RepoUser>)\` boots, resolves the repository and returns rows over HTTP.

\`\`\`ts
// members.module.ts — orbit-database 0.1.13 + orbit-core 0.3.2
@Module({
  imports: [
    DatabaseModule.forRoot({ type: 'sqlite', database: './app.db' }),
    DatabaseModule.forFeature([Member], new Map([[Member, membersTable]])),
  ],
  controllers: [MembersController],
  providers: [MembersService], // constructor(@InjectRepository(Member) private readonly repo: Repository<Member>)
})
export class MembersModule {}
\`\`\`

- \`@InjectRepository(Entity)\` on a **property** only records \`REPOSITORY_METADATA\` for reflection and does NOT inject; use a constructor parameter, or \`@Inject(getRepositoryToken(Entity))\` / \`@Inject('REPOSITORY_Entity')\` for explicit wiring.
- \`DatabaseModule.forFeature(entities, tableMapping)\` still requires a \`Map\` (a plain object fails on \`.get\`).
- **On older versions (orbit-core <= 0.3.1 or orbit-database <= 0.1.12)** work around the cache trap: register the repository with a factory provider \`{ provide: 'REPOSITORY_Member', useFactory: (ds: BunDataSource) => { ds.registerTable(Member, membersTable); return ds.getRepository(Member); }, inject: [DATA_SOURCE] }\` — verified end to end (resolve, \`create\`, \`update\`, \`findOne\`, HTTP list) — or inject \`DATA_SOURCE\` and construct \`new DrizzleRepository(ds.getDrizzle(), membersTable, Member)\` yourself (verified \`findAll\` / \`create\`).

Other verified facts:
- \`DatabaseModule.forRoot({ type: 'sqlite', database: './app.db' })\` — SQLite uses \`database\` (or \`url\`), not \`filename\`; \`':memory:'\` works. Types: \`'postgres' | 'mysql' | 'sqlite' | 'libsql' | 'mongodb'\`, each lazy-loading its driver (\`pg\`/\`postgres\`, \`mysql2\`, \`@libsql/client\`, \`mongodb\`).
- \`BunDataSource\` methods: \`isInitialized\`, \`initialize()\`, \`destroy()\`, \`registerTable(entity, table)\`, \`getRepository(entity)\` (requires a registered table, else \`No table registered for entity\`), \`transaction(fn, options)\`, \`query(sql, params)\`, \`getDrizzle()\`, \`getClient()\`. Inject with \`@Inject(DATA_SOURCE)\`; \`BunDataSource\` is registered as \`useExisting: DATA_SOURCE\`.
- \`ds.transaction(fn, options)\` creates a separate \`BunDataSource\` wrapping the Drizzle transaction (verified: \`tx !== ds\`, \`tx.getDrizzle()\` exists) and passes it to \`fn\`; \`options\` supports \`isolationLevel\` and \`readOnly\`.
- \`@Transactional()\` on a service method reads \`this.dataSource || this._dataSource\`, opens a transaction and swaps \`this.dataSource\` to the tx datasource for the duration of the method. You must inject \`DATA_SOURCE\` and assign it to \`this.dataSource\` yourself — verified (\`@Transactional() async createTwice()\` returned the rows).
- \`DrizzleRepository<T>\` extends \`BaseRepository<T>\`: constructor \`(db, table, entityClass)\`; methods \`findAll/findOne/findBy/create/update/delete/count\` plus \`getQueryBuilder()\`, \`getRawDb()\`, \`getTable()\`. \`BaseRepository\`'s own constructor takes only \`entityClass\` and its \`db\` / \`table\` are abstract.
- Entities: \`@Entity('members')\` (or options), \`@PrimaryGeneratedColumn('increment' | 'uuid')\`, \`@PrimaryKey()\`, \`@Column(options)\`. Metadata keys \`ENTITY_METADATA\`, \`COLUMN_METADATA\`, \`PRIMARY_KEY_METADATA\`, \`REPOSITORY_METADATA\`, \`TRANSACTIONAL_METADATA\`.
- There is no \`DatabaseService\` export. \`Repository<T>\` is a type-only interface (not an injectable class): inject the repository with \`@InjectRepository(Entity)\` on 0.1.13+, or the \`REPOSITORY_<Entity>\` token / \`DATA_SOURCE\` on older versions. \`createDataSource(options)\` returns a \`BunDataSource\` directly.
- Migrations are not automatic; see the migrations recipe in the recipes topic.`,
  },
  {
    id: 'testing-pattern',
    title: 'Testing',
    summary: 'OrbitFactory.create(AppModule, { port: 0 }) boots a real HTTP server; bun:test for unit tests, fetch on app.port for e2e. OrbitApplication has no handle().',
    content: `Unit-test providers directly; integration-test through a REAL HTTP server. There is no separate test factory and \`OrbitApplication\` has no \`handle()\` — OrbitFactory boots Bun.serve and you fetch it on the ephemeral port:

\`\`\`ts
import { describe, test, expect, afterAll } from 'bun:test';
import { OrbitFactory } from '@galaxy-stack/orbit-core';

const app = await OrbitFactory.create(AppModule, { port: 0, logger: false });
await app.listen(0);
const base = 'http://127.0.0.1:' + app.port;
afterAll(async () => { await app.close(); });

test('GET /users', async () => {
  const res = await fetch(base + '/users');
  expect(res.status).toBe(200);
});
\`\`\`

- \`app.port\` is the OS-assigned port after \`listen(0)\` (the constructor's \`port: 0\` alone does not start the server).
- Resolve providers with \`app.getContainer().resolve(Token)\`, e.g. \`JwtService\` to sign tokens or \`DATA_SOURCE\` to prepare tables.
- GraphQL e2e: mount \`GraphQLHandler\` with \`app.use(...)\` before \`listen\` (see topic graphql-pattern), then POST \`{ query, variables }\` to \`/graphql\`.
- Microservice e2e: import the transport package, create \`TcpServer\` via \`MicroserviceFactory.create\` on a FIXED port, bind handlers, and use \`TcpClient.send\` / \`emit\`. Close the client and server when done.
- Any script or test that boots a server or opens SQLite must call \`app.close()\` / \`server.close()\` and (for scripts) \`process.exit()\`, or the process stays alive.
- **Live integration suites are opt-in and stay hermetic by default.** orbit-database: \`ORBIT_TEST_LIVE_DB=1 bun test packages/database/src/datasource/datasource-live.test.ts\` (or explicit \`ORBIT_TEST_PG_URL\`, \`ORBIT_TEST_MYSQL_URL\`, \`ORBIT_TEST_MONGO_URL\`, \`ORBIT_TEST_LIBSQL_URL\`; local defaults are PG 55432 / MySQL 33306 / Mongo 27017, SQLite and LibSQL local files always run) — verified against PostgreSQL 17, MySQL 9.6, MongoDB standalone, SQLite and LibSQL (33 pass / 298 assertions). orbit-cache and orbit-throttler Redis suites: \`ORBIT_TEST_REDIS_URL=redis://...\` (default \`redis://127.0.0.1:6379/15\`; set \`ORBIT_TEST_REDIS=0\` to force-skip or \`=1\` to force-run) — verified 47 pass / 240 assertions. Without reachable services the live tests skip cleanly.
- A dev server is not verification evidence: test through \`fetch\` against \`app.port\` in the test process.`,
  },
  {
    id: 'package-map',
    title: 'Package map',
    summary: 'Orbit packages and what they provide; generated export inventory lives in the api-surface topic.',
    content: `Export surface: see the **api-surface** topic — it carries the declarations of the 12 indexed packages: orbit-core, orbit-common, orbit-database, orbit-security, orbit-throttler, orbit-graphql, orbit-validation, orbit-microservices, orbit-swagger, orbit-cqrs, orbit-compression and orbit-mapped-types, so \`node_modules\` does not have to be opened for them.

Core: orbit-core (DI, modules, controllers, pipeline, OrbitFactory, OrbitApplication, built-in secure headers, API versioning), orbit-common (parameter/method decorators, exceptions, guards/pipes/filters/interceptors metadata, secure-header helpers), orbit-platform-bun (Bun adapter), orbit-config (env/config loader), orbit-validation (Zod DTO helpers/transforms).

Data: orbit-database (Drizzle data source + repositories, SQLite/Postgres/MySQL/LibSQL/Mongo drivers), orbit-cache (in-memory/Redis cache manager).

API: orbit-graphql (schema builder, GraphQLHandler, security rules, DataLoader context), orbit-graphql-federation, orbit-swagger (OpenAPI UI), orbit-websockets (gateway + pubsub), orbit-compression (brotli/gzip/deflate response compression middleware, buffered and streaming), orbit-mapped-types (PartialType/PickType/OmitType/IntersectionType DTO derivation).

CQRS: orbit-cqrs (CommandBus, QueryBus, EventBus, EventPublisher, AggregateRoot, @Saga + ofType, CqrsModule.forRoot()).

Microservices: orbit-microservices (Server/ClientProxy/ClientsModule/MicroserviceFactory, @MessagePattern/@EventPattern) plus transports orbit-microservices-{tcp,redis,nats,rmq,kafka,grpc}.

Quality: orbit-auth (AuthModule, JwtService, AuthGuard, @Public/@Roles/@CurrentUser; jose peer), orbit-security (SecurityModule providers, Helmet/Csrf middleware, rateLimit, tokenBucket, ApiKeyManager, sanitizers), orbit-throttler, orbit-terminus (health), orbit-schedule (cron), orbit-logger, orbit-telemetry (OTel), orbit-observability (metrics/tracing), orbit-queue (job queue, memory + Redis drivers), orbit-event-bus (@OnEvent in-process bus, wildcards, priorities).

Tooling: orbit-cli (scaffold/generate/migrate), orbit-testing, orbit-devtools (dashboard), orbit-mcp (this AI guidance server), orbit-docs, vscode-snippets.

Note: only the packages listed in the api-surface topic have generated declaration sections; call \`orbit_knowledge_read({ symbol: "..." })\` to confirm whether a name is exported, and treat any package absent from the surface as a knowledge gap rather than guessing.`,
  },
  {
    id: 'microservices-pattern',
    title: 'Microservices transports',
    summary: 'MessagePattern/EventPattern handlers on a Server; ClientsModule + ClientProxy for TCP and 5 other transports. No Nest MessageHandler/EventHandler.',
    content: `Server side — decorators come from @galaxy-stack/orbit-microservices, and the transport package must be imported first so it registers itself:

\`\`\`ts
import 'reflect-metadata';
import '@galaxy-stack/orbit-microservices-tcp';
import { Injectable } from '@galaxy-stack/orbit-core';
import { MessagePattern, EventPattern, Payload, Ctx } from '@galaxy-stack/orbit-microservices';

@Injectable()
export class AppHandler {
  @MessagePattern('user.get')
  async getUser(data: { id: string }, @Ctx() context: any) {
    return { id: data.id };
  }

  @EventPattern('user.created')
  async onCreated(data: { id: string }) { console.log('created', data.id); }
}
\`\`\`

\`\`\`ts
// main.ts — there is no Orbit DI bootstrap for microservices (through orbit-microservices 0.1.11)
import '@galaxy-stack/orbit-microservices-tcp';
import { MicroserviceFactory, Transport } from '@galaxy-stack/orbit-microservices';
import type { TcpServer } from '@galaxy-stack/orbit-microservices-tcp';
import { AppHandler } from './app.handler';

const server = MicroserviceFactory.create({
  transport: Transport.TCP,
  options: { host: process.env.HOST ?? '0.0.0.0', port: Number(process.env.PORT ?? 3001) },
}) as TcpServer;

// bindHandlers is protected on Server; cast until Orbit bootstraps microservices.
(server as unknown as { bindHandlers(instance: unknown): void }).bindHandlers(new AppHandler());

await new Promise<void>((resolve) => server.listen(resolve));
console.log('TCP microservice listening on ' + server.getHost() + ':' + server.getPort());
\`\`\`

Client side:

\`\`\`ts
import { Module } from '@galaxy-stack/orbit-core';
import { ClientsModule, Transport, ClientProxy } from '@galaxy-stack/orbit-microservices';

@Module({
  imports: [
    ClientsModule.register([
      { name: 'USER_CLIENT', transport: Transport.TCP, options: { host: '127.0.0.1', port: 3001 } },
    ]),
  ],
})
export class ClientsModuleHost {}

@Injectable()
export class UsersClient {
  constructor(@Inject('USER_CLIENT') private readonly client: ClientProxy) {}
  get(id: string) { return this.client.send('user.get', { id }); } // RPC, resolves the handler result
  emitCreated(data: { id: string }) { return this.client.emit('user.created', data); } // fire-and-forget
}
\`\`\`

Measured on published orbit-microservices@0.1.11 and orbit-microservices-tcp@0.1.10 (0.1.10/0.1.9 behaviour unchanged for the items below):
- **Register the transport before creating a server/client:** \`MicroserviceFactory.create\` and \`ClientsModule.register\` resolve from a transport registry populated by importing \`@galaxy-stack/orbit-microservices-<transport>\`. Without that import they throw \`Transport TCP is not registered\`.
- **\`bindHandlers\` is protected** on \`Server\` and no Orbit module wires handlers automatically (the root module is not booted for microservices). Cast to call it, or call \`server.addHandler(pattern, fn)\` directly. \`Server\` public methods are \`addHandler/getHandlers/getHandlerByPattern/handleMessage\`.
- **\`@Payload()\` and \`@Ctx()\` are metadata-only:** \`Server.handleMessage\` invokes the bound handler positionally as \`handler(data, context)\` where \`context = { getPattern(), getData(), getArgs() }\`. A plain first parameter already receives the payload; the context object is the second argument.
- **Use fixed ports.** \`MicroserviceFactory.create({ options: { port: 0 } })\` records \`getPort() === 0\` (the configured port, not the bound one) and a client cannot connect (EADDRNOTAVAIL). Fixed ports work end to end (verified \`send\` response and \`emit\` delivery).
- **\`TcpClient\`** from @galaxy-stack/orbit-microservices-tcp is the direct alternative to \`ClientsModule\`: \`new TcpClient({ host, port })\`, \`send(pattern, data)\`, \`emit(pattern, data)\`, \`close()\`.
- Transports: TCP (zero deps), Redis, NATS, RabbitMQ, Kafka, gRPC — each in its own @galaxy-stack/orbit-microservices-* package. There is no \`MessageHandler\`, \`EventHandler\` or \`TcpTransport\` export in Orbit.`,
  },
  {
    id: 'versioning-pattern',
    title: 'API versioning (orbit-core 0.3.2+)',
    summary: 'Opt-in NestJS-compatible versioning: app.enableVersioning(), @Controller({ version })/@Version(), VERSION_NEUTRAL, URI/HEADER/MEDIA_TYPE/CUSTOM, defaultVersion and prefix — probe-verified on orbit-core 0.3.2.',
    content: `API versioning is built into orbit-core 0.3.2+ and is **opt-in**: with no \`app.enableVersioning()\` call, \`app.getVersioningManager()\` and \`app.getVersioningOptions()\` return \`null\`, and controllers carrying \`@Version(...)\` are simply not routed (their plain paths 404). Call \`app.enableVersioning(options?)\` before or after \`listen()\` — it returns the app, so it chains.

\`\`\`ts
import { OrbitFactory, Module, Controller, Get, Version, VERSION_NEUTRAL, VersioningType } from '@galaxy-stack/orbit-core';

@Controller('users')
@Version('1')
export class UsersV1Controller { @Get() list() { return { v: 1 }; } }

@Controller('users')
@Version('2')
export class UsersV2Controller { @Get() list() { return { v: 2 }; } }

@Controller('health')
@Version(VERSION_NEUTRAL)
export class HealthController { @Get() check() { return { ok: true }; } }

@Module({ controllers: [UsersV1Controller, UsersV2Controller, HealthController] })
export class AppModule {}

const app = await OrbitFactory.create(AppModule);
app.enableVersioning();                    // URI, prefix "v": /v1/users, /v2/users
// app.enableVersioning({ type: VersioningType.HEADER, header: 'X-API-Version' });
await app.listen(3000);
\`\`\`

### Options and defaults

| Option | Type | Default | Notes |
|---|---|---|---|
| \`type\` | \`'uri' \\| 'header' \\| 'media' \\| 'custom'\` | \`'uri'\` | \`VersioningType\` is a constant object (\`URI\`, \`HEADER\`, \`MEDIA_TYPE\`, \`CUSTOM\`); string literals are accepted too. |
| \`defaultVersion\` | \`string \\| string[]\` | — | Version applied to routes with no explicit metadata. In URI mode the plain path then answers 404 and the versioned path serves it. |
| \`prefix\` | \`string \\| false\` | \`'v'\` | URI segment prefix; \`false\` registers bare numeric segments (\`/2/users\`, and \`/v2/users\` 404s). |
| \`header\` | \`string\` | \`'X-API-Version'\` | Header inspected in \`header\` mode (read through the Web \`Headers\` API, case-insensitive). |
| \`key\` | \`string\` | \`'version'\` | Media-type parameter in \`media\` mode. Nest-style \`'v='\` is accepted and means key \`v\`. |
| \`extractor\` | \`(request: Request) => string \\| string[] \\| null \\| undefined\` | — | Custom mode; a throwing extractor answers 500 through the error pipeline (server keeps running). |

Resolved options always contain \`type\`, \`prefix\`, \`header\` and \`key\`; read them with \`app.getVersioningOptions()\`.

### Declaring versions

- \`@Controller({ path: 'users', version: '1' })\` or a class-level \`@Version('1')\` applies to every route in the controller; a handler-level \`@Version()\` overrides the controller version for that route.
- Versions can be an array: \`@Version(['2', '3'])\` registers every listed version.
- \`VERSION_NEUTRAL\` (a Symbol) matches any version and, in URI mode, stays at the base path. In an array, neutral entries accept requests **without** a version and explicit entries match supplied versions: \`['1', VERSION_NEUTRAL]\` answers both \`/v1/...\` and the base path in URI mode (and in header mode both header 1 and no header; header 2 still 404s).
- \`@Version('')\` is treated as unversioned (URI: plain path 200, \`/v1/...\` 404). \`@Version([])\` registers no path in URI mode and never matches in header/media/custom mode (404).
- \`@Version\` and \`VERSION_NEUTRAL\` are exported by both \`orbit-core\` and \`orbit-common\`; \`VersioningType\` / \`VersioningOptions\` / \`VersioningManager\` only from \`orbit-core\`.

### Behaviour by type (probe-verified on orbit-core 0.3.2)

- **URI (\`'uri'\`, default):** \`@Version('1')\` + \`@Controller('users')\` registers \`/v1/users\`. The version is part of the registered path, so unknown versions are ordinary 404s. With \`defaultVersion: '1'\`, a controller declared with no version is promoted to \`/v1/...\` and the plain path 404s; \`VERSION_NEUTRAL\` stays at the base path (\`/v1/neutral\` is 404). Enabling versioning **after** \`listen()\` still registers the versioned paths.
- **Header (\`'header'\`):** one route path, matched per request. \`X-API-Version: 1\` selects \`@Version('1')\`; a missing header selects nothing for explicitly versioned routes (404) — \`defaultVersion\` does not fill in a missing request version in this mode, it only assigns an effective version to unversioned routes. An unversioned controller (no version metadata) matches any request version or none; \`VERSION_NEUTRAL\` matches every header value; an unknown version 404s.
- **Media type (\`'media'\`):** reads the \`Accept\` header. With the default \`key: 'version'\`, \`Accept: application/json; version=1\` and the legacy compact form \`application/json; version1\` both match 1; with \`key: 'v='\`, \`; v=1\` and \`; v1\` match and \`; version=1\` does not. Missing \`Accept\` behaves like a missing version.
- **Custom (\`'custom'\`):** \`extractor(request)\` receives the Web \`Request\` and returns a version string/array (or null/undefined for none).
- **No fallback:** an unknown or non-matching version is 404; it never falls back to another version. \`VERSION_NEUTRAL\` and unversioned routes are the only routes that answer without a matching version.

### Inspecting and standalone use

- \`app.getRoutes()\` returns the controllers' paths **without** the URI version prefix; \`route.version\` is the explicit version from \`@Version()\` / \`@Controller({ version })\` (\`undefined\` when only \`defaultVersion\` applies).
- Middleware registered with \`app.use(mw, { forRoutes, exclude })\` matches both the raw pathname and the version-stripped pathname while URI versioning is active.
- The \`VersioningManager\` class and \`versioningManager\` singleton are exported for standalone use: \`configure(options)\`, \`getOptions()\`, \`extractVersion(request)\`, \`extractRequestVersion(request)\`, \`stripVersionFromUri(request)\`, \`stripVersionFromPath(pathname)\`, \`matchVersion(requestVersion, handlerVersion)\`, \`matchesRequestVersion(...)\`, \`buildVersionedPath(basePath, version)\`. Helpers: \`normalizeRequestVersion\`, \`resolveEffectiveVersion\`, \`expandVersionedRoutePaths\`.

### Differences from NestJS

- **No \`app.setGlobalPrefix()\`** — mount routes under a controller path (\`@Controller('api/users')\`); \`prefix\` only affects version segments.
- **No host-based route filtering** — \`@Controller({ host })\` is metadata only; versioning does not gate on \`Host\`.
- No \`app.get()\`: resolve \`VersioningManager\` or anything else via \`app.getContainer().resolve(Token)\`; the router owns its manager once versioning is enabled (use \`app.getVersioningManager()\`).
- Migrating NestJS code: \`Version\`, \`VERSION_NEUTRAL\`, \`VersioningType\` and \`VersioningOptions\` are all exported by \`@galaxy-stack/orbit-core\` (orbit-common exports \`Version\` and \`VERSION_NEUTRAL\` only), so route those \`@nestjs/common\` imports to orbit-core.`,
  },
  {
    id: 'cqrs-pattern',
    title: 'CQRS: commands, queries, events and sagas',
    summary: 'CommandBus/QueryBus (Promise), EventBus as RxJS Observable, @CommandHandler/@QueryHandler/@EventsHandler, @Saga + ofType with singleton hosts, UnhandledExceptionBus, AggregateRoot/EventPublisher — verified on orbit-cqrs 0.2.0.',
    content: `Commands, queries and events are plain classes; handlers are decorated classes (or methods) discovered from Orbit DI. CommandBus.execute and QueryBus.execute are async (Promise), and EventBus is an RxJS Observable so sagas and manual subscribers share one event stream. Verified end to end on the published orbit-cqrs@0.2.0 + orbit-core@0.3.2.

### Install and wiring

\`\`\`sh
bun add @galaxy-stack/orbit-cqrs @galaxy-stack/orbit-core @galaxy-stack/orbit-common rxjs
\`\`\`

\`rxjs ^7.8.2\` is a direct dependency of orbit-cqrs (used by EventBus, \`ofType()\` and \`@Saga()\`). Register the module with **\`CqrsModule.forRoot()\`** (global by default; \`forRootAsync\` exists too). A bare \`imports: [CqrsModule]\` happens to resolve the buses through the flat container, but it carries no \`CQRS_MODULE_OPTIONS\`, so \`forRoot({ handlers, sagas })\` options are lost — use \`forRoot()\` in new code.

\`\`\`ts
import { Module, Controller, Post, Body, Get, Param } from '@galaxy-stack/orbit-core';
import {
  CqrsModule, CommandBus, QueryBus, EventBus,
  CommandHandler, QueryHandler, EventsHandler,
  type ICommand, type IQuery, type IEvent,
  type ICommandHandler, type IQueryHandler, type IEventHandler,
} from '@galaxy-stack/orbit-cqrs';

export class CreateUser implements ICommand { constructor(public readonly email: string) {} }
export class GetUser implements IQuery { constructor(public readonly id: number) {} }
export class UserCreated implements IEvent { constructor(public readonly id: number, public readonly email: string) {} }

@CommandHandler(CreateUser)
export class CreateUserHandler implements ICommandHandler<CreateUser, { id: number }> {
  constructor(private readonly users: UsersService, private readonly eventBus: EventBus) {}
  async execute(command: CreateUser) {
    const user = await this.users.create(command.email);
    await this.eventBus.publish(new UserCreated(user.id, user.email));
    return { id: user.id };
  }
}

@QueryHandler(GetUser)
export class GetUserHandler implements IQueryHandler<GetUser, User | null> {
  constructor(private readonly users: UsersService) {}
  execute(query: GetUser) { return this.users.findById(query.id); }
}

@EventsHandler(UserCreated)
export class SendWelcomeEmail implements IEventHandler<UserCreated> {
  async handle(event: UserCreated) { await this.mail.sendWelcome(event.email); }
}

@Controller('users')
export class UsersController {
  constructor(private readonly commandBus: CommandBus, private readonly queryBus: QueryBus) {}
  @Post() create(@Body() body: { email: string }) { return this.commandBus.execute(new CreateUser(body.email)); }
  @Get(':id') get(@Param('id') id: string) { return this.queryBus.execute(new GetUser(Number(id))); }
}

@Module({
  imports: [CqrsModule.forRoot()],
  controllers: [UsersController],
  providers: [UsersService, CreateUserHandler, GetUserHandler, SendWelcomeEmail, MailService],
})
export class AppModule {}
\`\`\`

**Handlers MUST be registered as providers** in a module visible to the app (or passed explicitly in \`CqrsModule.forRoot({ handlers: [...] })\` / \`bus.register([...])\`). Discovery scans the DI container's providers on first dispatch; a decorated handler class that is not in any \`providers\` array is never found and the call rejects with \`CommandHandlerNotFoundException\` (through HTTP this surfaces as 500 unless mapped). Verified: \`forRoot({ handlers: [HandlerClass] })\` works without listing it in \`providers\`.

\`@CommandHandler()\` / \`@QueryHandler()\` / \`@EventsHandler()\` work on a class (calls \`execute()\` / \`handle()\`) or on a method of a provider (calls that method instead).

### Commands and queries

- \`await commandBus.execute<TResult>(new CreateUser('a@b.c'))\` / \`await queryBus.execute<TResult>(new GetUser(1))\`. Both return a Promise (NestJS 12 also returns Promise; earlier Nest versions returned Observable).
- Unknown message → \`CommandHandlerNotFoundException\` / \`QueryHandlerNotFoundException\` (with \`commandName\` / \`queryName\`; message \`No handler found for command "<ClassName>"\`).
- Handler missing \`execute()\` → \`InvalidCommandHandlerException\` / \`InvalidQueryHandlerException\`.
- \`bus.hasHandler(MessageClass)\` is \`false\` before the first dispatch (bindings are lazily discovered; \`register()\`/first \`execute()\` populate it), then \`true\`. \`bus.reset()\` clears the cache; the next \`execute()\` rediscovers providers, while handlers added via \`register()\` are dropped.
- **Discriminators:** \`@CommandHandler(SyncUsers, { id: 'full' })\` and \`{ id: 'delta' }\` pick between handlers for one class; dispatch with \`commandBus.execute(Object.assign(new SyncUsers(), { commandId: 'delta' }))\` (the field is \`commandId\`/\`queryId\`, NOT Nest's \`id\`). Without a discriminator the first matching handler wins.
- **Manual registration:** \`commandBus.register([HandlerClassOrInstance])\` only binds handlers that carry decorator metadata; the entry must be a \`@CommandHandler\`-decorated class/instance (a plain \`{ execute }\` object or bare function is ignored for command dispatch — verified). Prefer module providers or \`forRoot({ handlers })\`.
- Handler errors propagate to the caller (\`execute()\` rejects with the original error). When \`UnhandledExceptionBus\` has listeners, the error is also forwarded to them (except \`CommandHandlerNotFoundException\`).

### Events, UnhandledExceptionBus and the RxJS stream

- \`await eventBus.publish(new UserCreated(...))\` runs \`@EventsHandler\` handlers sequentially in discovery order and resolves after they finish. **Errors:** with no \`UnhandledExceptionBus\` listener the \`publish()\` call rejects with the handler error; with a listener the error is delivered to listeners and \`publish()\` resolves. \`publishAll([...])\` and \`await eventBus.handlerCount(EventClass)\` (returns 0 before discovery, the real count after) also exist.
- \`EventBus extends ObservableBus<IEvent>\`, i.e. it is an RxJS \`Observable\`: every \`publish()\` also pushes the event into its Subject, so \`eventBus.pipe(ofType(UserCreated)).subscribe(...)\` receives it (verified \`ofType\` subscription fired). \`ofType(...classes)\` filters by native \`instanceof\` and narrows the type; combine with any RxJS operator.
- \`UnhandledExceptionBus\`: \`subscribe((error: Error) => ...)\` returns an unsubscribe function, \`hasListeners()\` reports whether anyone is attached, and \`publish(error)\` **throws the error when there are no listeners**. Listeners receive the \`Error\` itself, not Nest's \`{ cause, exception }\` wrapper. Resolve it with \`app.getContainer().resolve(UnhandledExceptionBus)\`.

### Sagas

A saga listens to the event stream and emits commands. Decorate a provider method or arrow-function property with \`@Saga()\`; the host **must be a singleton** provider, and it must be registered as a provider (or in \`forRoot({ sagas: [...] })\`).

\`\`\`ts
import { Injectable } from '@galaxy-stack/orbit-core';
import { Saga, ofType, type IEvent } from '@galaxy-stack/orbit-cqrs';
import { Observable, map, filter } from 'rxjs';

@Injectable()
export class OrderSaga {
  @Saga()
  orderCreated = (events$: Observable<IEvent>) =>
    events$.pipe(
      ofType(OrderCreated),
      filter((event) => event.total > 100),
      map((event) => new RequestApproval(event.orderId)),
    );

  @Saga()
  orderCancelled(events$: Observable<IEvent>) {
    return events$.pipe(ofType(OrderCancelled), map((event) => new NotifyCustomer(event.orderId)));
  }
}

@Module({
  imports: [CqrsModule.forRoot()],
  providers: [OrderStore, RequestApprovalHandler, NotifyCustomerHandler, OrderSaga],
})
export class AppModule {}
\`\`\`

- **Discovery and lifecycle:** sagas are discovered from DI providers during \`onModuleInit\` (app start) and lazily on the first \`publish()\` when buses are resolved without \`listen()\`. \`EventBus.onModuleDestroy()\` unsubscribes every saga stream; \`app.close()\` tears them down.
- **What a saga may emit:** truthy values emitted by the returned Observable are executed as commands through \`CommandBus.execute()\`; falsy values (\`null\`/\`undefined\`) are ignored. The command result is not re-emitted. Returning a non-Observable throws \`InvalidSagaException\` (lazily during discovery: the host is logged and skipped so the app keeps booting; explicit \`registerSaga\`/\`registerSagas\` throws synchronously).
- **Timing:** commands emitted by a saga run asynchronously relative to \`publish()\` — \`publish()\` resolves after event handlers finish, not after saga commands complete. In tests wait for the side effect (poll or short delay). Verified: after \`publish(UserCreated)\`, the saga-emitted command ran within ~120 ms.
- **Errors:** a command emitted by a saga that fails is forwarded to \`UnhandledExceptionBus\` when it has listeners (the listener received \`Error: fail cmd exploded\`); without a listener the error is logged and the saga stream stays subscribed.
- **Scope:** saga hosts must be static singletons. Request/transient-scoped hosts — including providers that transitively depend on a REQUEST-scoped provider — throw \`UnsupportedSagaScopeException\` when registered, and lazy auto-discovery logs and skips them so the rest of the app keeps working.
- **Explicit registration:** \`eventBus.registerSagas([...])\` accepts Nest-style wrappers (\`{ metatype, instance, isDependencyTreeStatic?() }\`), saga classes and saga instances; class-only hosts resolve through DI. \`eventBus.registerSaga(fn, context?)\` registers a single function. \`eventBus.reset()\` clears cached handlers and re-subscribes sagas on the next publish.
- \`CqrsModule.forRoot({ sagas: [...] })\` and \`forRoot({ handlers: [...] })\` register explicit handlers/sagas without listing them in \`providers\`.

### EventPublisher and AggregateRoot

\`\`\`ts
class Order extends AggregateRoot {
  constructor(public readonly id: string) { super(); }
  confirm() { this.apply(new OrderConfirmed(this.id)); }
}

const order = eventPublisher.mergeObjectContext(new Order('o-1'));
order.confirm();
const events = order.getUncommittedEvents(); // copy of applied events
await order.publishAll(events);               // publishes through EventBus
order.commit();                               // clears uncommitted
\`\`\`

\`AggregateRoot\` API: \`apply(event)\`, \`getUncommittedEvents()\`, \`hasUncommittedEvents()\`, \`commit()\`. \`EventPublisher.mergeClassContext(Class)\` bakes publish helpers into a class. There is no Nest-style \`Publishable\`/ \`WithAggregateRoot\` decorator export.

### Differences from NestJS

| NestJS | Orbit |
|---|---|
| \`Command\` / \`Query\` base classes (Nest 12) | Plain classes implementing the marker interfaces \`ICommand\` / \`IQuery\` |
| \`CommandBus.execute\` returns \`Observable\` (Nest <= 11) | returns Promise (use \`await\`; Nest 12 also returns Promise) |
| \`ModuleRef\` DI resolution | Orbit \`Container\` (auto-injected into the explorer) |
| \`@Saga()\` + \`ofType()\` | Included — same decorator and operator; host resolved from Orbit DI |
| \`EventBus\` as RxJS Observable | Included — \`EventBus extends ObservableBus<IEvent>\` |
| \`UnhandledExceptionBus\` payload \`{ cause, exception }\` | Listener receives the \`Error\` itself |
| \`rethrowUnhandled\`, \`eventIdProvider\`, publisher options | No equivalents: options are \`{ handlers?, sagas?, global? }\` |
| \`AsyncContext\` / async-context scope | No equivalent; pass data on the message |
| \`InvalidEventsHandlerException\` | \`InvalidEventHandlerException\` (singular) |
| Request-scoped saga host | \`UnsupportedSagaScopeException\` |

Do not import \`Command\`, \`Query\`, \`CommandResult\`, \`QueryResult\`, \`IQueryResult\`, \`Publishable\`, \`WithAggregateRoot\`, \`AsyncContext\`, \`InvalidEventsHandlerException\` or the \`I*Bus\`/\`I*Publisher\` interfaces from \`@galaxy-stack/orbit-cqrs\` — they are not exported (see topic \`absent\`).
`,
  },
  {
    id: 'compression-pattern',
    title: 'Response compression (buffered and streaming)',
    summary: 'orbit-compression 0.2.0 middleware: createCompressionMiddleware/CompressionMiddleware/compression, threshold, encodings, q-values, stream: true chunked mode, filter and helpers — probe-verified.',
    content: `Response compression middleware for Orbit (brotli, gzip, deflate) with a buffered default and an opt-in streaming mode. Verified end to end on the published orbit-compression@0.2.0 with orbit-core@0.3.2.

### Install and mount

\`\`\`sh
bun add @galaxy-stack/orbit-compression
\`\`\`

\`\`\`ts
import { OrbitFactory, Module, Controller, Get } from '@galaxy-stack/orbit-core';
import { createCompressionMiddleware, CompressionMiddleware, compression } from '@galaxy-stack/orbit-compression';

@Controller('reports')
class ReportsController {
  @Get()
  get() { return { data: 'x'.repeat(20_000) }; }
}

@Module({ controllers: [ReportsController] })
class AppModule {}

const app = await OrbitFactory.create(AppModule);
app.use(createCompressionMiddleware({ threshold: 1024 }));   // add AFTER other middleware
await app.listen(3000);
\`\`\`

\`compression\` is an alias of \`createCompressionMiddleware\`; \`new CompressionMiddleware(options)\` is the class form (implements 2-arg \`use(request, next)\`). Both are fetch-style middleware, so they work with \`app.use()\` and \`consumer.apply(...)\` — unlike the 3-arg Helmet/Csrf middleware from orbit-security 0.1.11.

### Options

| Option | Type | Default | Notes |
|---|---|---|---|
| \`threshold\` | \`number\` | \`1024\` | Minimum body size in bytes. In buffered mode applied to the buffered body; in streaming mode applied only when the upstream response declares a known \`Content-Length\` (unknown-length streams are always compressed — use \`filter\` to decide). |
| \`encodings\` | \`('br' \| 'gzip' \| 'deflate')[]\` | \`['br', 'gzip', 'deflate']\` | Server preference order. Client \`q\` values override order only when they differ; server order breaks ties; \`q=0\` rejects an encoding. |
| \`gzipLevel\` | \`number\` (0–9) | \`6\` | zlib level for gzip and deflate. |
| \`brotliQuality\` | \`number\` (0–11) | \`4\` | Brotli quality. |
| \`filter\` | \`(request: Request, response: Response) => boolean\` | content-type + status + cache-control | Return \`false\` to skip compression. |
| \`stream\` | \`boolean\` | \`false\` | Pipe the body through native zlib transforms instead of buffering. |
| \`compress\` | \`(body: Uint8Array, encoding) => Uint8Array \| Promise<Uint8Array>\` | zlib | Custom compressor; forces the buffered path because it cannot operate incrementally. |

### Buffered vs streaming (measured on 0.2.0)

- **Buffered (default):** the response is fully buffered, compressed with \`node:zlib\`, then returned with \`Content-Encoding\`, a fresh \`Content-Length\` and merged \`Vary: Accept-Encoding\`. A 20,011-byte JSON body with \`Accept-Encoding: gzip\` answered \`Content-Encoding: gzip\`, \`Content-Length: 69\`, \`Vary: Accept-Encoding\`. Responses below \`threshold\`, with \`Accept-Encoding: identity\`, \`204\`/\`304\` statuses, \`HEAD\` requests, empty bodies and already-encoded or \`Cache-Control: no-transform\` responses pass through untouched.
- **Streaming (\`stream: true\`):** pipes the body through \`createGzip()\` / \`createDeflate()\` / \`createBrotliCompress()\`. For unknown-length bodies \`Content-Length\` is removed and the response is sent chunked — a 20,011-byte JSON body with \`Accept-Encoding: br\` arrived as 29 compressed bytes with \`Content-Encoding: br\`, \`Vary: Accept-Encoding\` and no \`Content-Length\`; with \`Accept-Encoding: gzip\` it was 244 bytes over \`Transfer-Encoding: chunked\`. When a body fits one chunk or the upstream declared a known length, the server may still attach a \`Content-Length\` equal to the compressed byte count (measured: a 5,000-byte declared body answered 29 bytes with \`Content-Length: 29\` in both modes). Empty streams/bodies are left untouched; upstream stream errors propagate to the consumer when the body is read; client cancellation tears down the zlib pipeline.
- Streaming mode accepts Web \`ReadableStream\` bodies, Node \`Readable\` bodies wrapped with \`Readable.toWeb\`, and Orbit controller responses (buffered into a \`Response\` before middleware runs). Prefer it for large or unknown-length payloads; it is not a backpressure-aware replacement for a dedicated streaming pipeline.

### Helpers

\`\`\`ts
import { parseAcceptEncoding, selectEncoding, isCompressibleContentType } from '@galaxy-stack/orbit-compression';

parseAcceptEncoding('gzip;q=0, br;q=0.5, gzip;q=0.9'); // Map { 'gzip' => 0, 'br' => 0.5 }
selectEncoding('gzip;q=0, br;q=0.5, gzip;q=0.9');      // 'br' (measured; client q wins over server order)
selectEncoding('*');                                  // 'br' (first server encoding)
isCompressibleContentType('application/json; charset=utf-8'); // true
isCompressibleContentType('image/png');               // false
\`\`\`

Compressible by default: \`text/*\`, \`application/json\`, \`application/javascript\`, \`application/xml\`, \`application/xhtml+xml\`, \`application/rss+xml\`, \`application/atom+xml\`, \`application/wasm\`, \`application/graphql-response+json\`, \`image/svg+xml\`, \`font/ttf\`, \`font/otf\`. Register compression last if you want every response covered; it composes with CORS, security headers and static files. For CPU-bound servers prefer \`gzip\` only or raise \`threshold\` — brotli quality 4 is a good balance, 11 is slow.`,
  },
  {
    id: 'mapped-types-pattern',
    title: 'Mapped DTO types',
    summary: 'orbit-mapped-types 0.2.0 DTO derivation: variadic and array IntersectionType, options (decorator, inheritInitializers, skipNullProperties), metadata inheritance and the missing class-validator helpers — probe-verified.',
    content: `Type-safe DTO derivation helpers modelled on \`@nestjs/mapped-types\`: \`PartialType\`, \`PickType\`, \`OmitType\` and \`IntersectionType\` preserve Orbit metadata (\`@ApiProperty()\` from orbit-swagger, transform decorators from orbit-common, \`design:type\`) and property initializers. Verified on orbit-mapped-types@0.2.0.

### Install and use

\`\`\`sh
bun add @galaxy-stack/orbit-mapped-types
\`\`\`

\`\`\`ts
import { PartialType, PickType, OmitType, IntersectionType } from '@galaxy-stack/orbit-mapped-types';
import { ApiProperty } from '@galaxy-stack/orbit-swagger';
import { ToInt } from '@galaxy-stack/orbit-common';

export class CreateUserDto {
  @ApiProperty({ example: 'john@example.com' }) email = 'anon';
  @ApiProperty({ minLength: 8 }) password = '';
  @ApiProperty() @ToInt() age = 0;
}
export class RoleDto { role = 'user'; }

export class UpdateUserDto extends PartialType(CreateUserDto) {}
export class LoginDto extends PickType(CreateUserDto, ['email', 'password'] as const) {}
export class PublicUserDto extends OmitType(CreateUserDto, ['password'] as const) {}
export class UserWithRoleDto extends IntersectionType(CreateUserDto, RoleDto) {}       // variadic (NestJS 11 form)
export class LegacyUserWithRoleDto extends IntersectionType([CreateUserDto, RoleDto]) {} // array form
\`\`\`

Each helper returns a real class (\`Type\`) usable with \`@Body()\`, \`ValidationPipe\`/\`ZodValidationPipe\`, Swagger schema generation and transform decorators. Measured: \`new UpdateUserDto()\` carried the source defaults (\`{ name: 'anon', ... }\`), \`PickType\`/ \`OmitType\` selected the right keys, and both \`IntersectionType\` forms merged all keys.

### Signatures

\`\`\`ts
PartialType<T>(classRef: Type<T>, options?: PartialTypeOptions): MappedType<Partial<T>>
PickType<T, K extends keyof T>(classRef: Type<T>, keys: readonly K[], options?: PickTypeOptions): MappedType<Pick<T, K>>
OmitType<T, K extends keyof T>(classRef: Type<T>, keys: readonly K[], options?: OmitTypeOptions): MappedType<Omit<T, K>>
IntersectionType<T extends readonly Type[]>(classRefs: T, options?: IntersectionTypeOptions): MappedType<IntersectClasses<T>>
IntersectionType<T extends Type[]>(...classRefs: T): MappedType<IntersectClasses<T>>
IntersectionType<T extends Type[]>(...args: [...classRefs: T, options: IntersectionTypeOptions]): MappedType<IntersectClasses<T>>
\`\`\`

\`IntersectionType\` accepts **both** the NestJS 11 variadic form and the original array form; a trailing plain options object is detected automatically in either form (\`IntersectionType(A, B, { inheritInitializers: false })\` or \`IntersectionType([A, B], options)\`). Calling it with no class references or a non-class argument throws \`TypeError: IntersectionType: expected at least one class reference\`.

### Options

| Option | Type | Default | Notes |
|---|---|---|---|
| \`decorator\` | \`PropertyDecorator\` | — | Applied to every selected property on the mapped class, e.g. \`ApiProperty({ required: false })\`. Verified: the decorator ran on the mapped prototype for each selected key. |
| \`inheritInitializers\` | \`boolean\` | \`true\` | Copy default field values from the source class onto new instances. With \`false\`, \`new PartialDto()\` has no defaults. |
| \`skipNullProperties\` (\`PartialType\` only) | \`boolean\` | — | Accepted for NestJS compatibility; Orbit has no class-validator so it has no runtime effect. |

### Metadata inheritance and limits

- By default the helpers copy \`@ApiProperty()\` metadata (\`'swagger:property'\` map from orbit-swagger), Orbit transform metadata (\`TRANSFORM_METADATA\` from orbit-common) and \`design:type\`; metadata maps are cloned so mutating one class never affects the other.
- Helper exports: \`getPropertyKeys\`, \`getMetadataPropertyKeys(classRef, metadataKeys?)\`, \`inheritPropertyInitializers\`, \`inheritPropertyMetadata\`, \`inheritTransformationMetadata\` (alias), \`applyDecoratorToClass\`, \`SWAGGER_PROPERTY_METADATA\`, \`DEFAULT_INHERITED_METADATA_KEYS\`.
- \`MappedType<T>\` is \`Type<T>\` with a variadic constructor (\`new (...args: any[]) => T\`), unlike NestJS's no-arg \`new () => T\`.
- **No class-validator integration.** \`applyIsOptionalDecorator\`, \`applyValidateIfDefinedDecorator\` and \`inheritValidationMetadata\` are NOT exported; validate with Zod + \`ZodValidationPipe\`. Pass \`decorator\` to apply your own property decorator.
- Swagger's own \`PartialType\`/\`PickType\`/\`OmitType\`/\`IntersectionType\` re-exports do not exist in orbit-swagger — import them from \`@galaxy-stack/orbit-mapped-types\`. NestJS's \`DeepPartialType\` / \`DeepPartial\` have no Orbit equivalent.`,
  },
  {
    id: 'api-surface',
    title: 'API surface of every orbit package (generated)',
    summary: 'Generated inventory of every export in @galaxy-stack/orbit-*: signatures, interface members and class methods, one section per package, with the versions it was copied from.',
    content: API_SURFACE_CONTENT,
  },
  {
    id: 'recipes',
    title: 'Wiring recipes - verified against a real install',
    summary: 'How the pieces fit together: application surface, global enhancers, middleware/CORS/static, security and throttling wiring, database install and migrations, versioning, CQRS/compression/mapped-types, request pipeline contracts.',
    content: `These recipes were verified end to end against a real install (orbit-core@0.3.2, orbit-common@0.2.1, orbit-database@0.1.13, orbit-cqrs@0.2.0, orbit-compression@0.2.0, orbit-mapped-types@0.2.0, orbit-security@0.1.11, orbit-throttler@0.1.12, orbit-auth@0.1.11, orbit-graphql@0.1.17). Claims measured on earlier waves (core 0.3.0/0.3.1, throttler 0.1.11, graphql 0.1.16, database 0.1.12) stay version-qualified where behaviour changed. The generated export inventory lives in the api-surface topic; when a signature here disagrees with your installed declarations, orbit_environment tells you in one call whether your version differs.

### Application API and global registration

- \`OrbitApplication\` (from \`OrbitFactory.create\`) exposes: \`use(middleware, { forRoutes?, exclude? })\`, \`enableCors(CorsOptions?)\`, \`useStaticAssets(Partial<StaticServeOptions>)\`, \`listen(port?)\`, \`close(signal?)\`, \`enableShutdownHooks()\`, \`onShutdown(cb)\`, \`useGlobalGuards(...guards)\`, \`useGlobalPipes(...pipes)\`, \`useGlobalInterceptors(...interceptors)\`, \`useGlobalFilters(...filters)\`, \`getGlobalEnhancers()\`, \`getContainer()\`, \`getServer()\`, \`getRoutes()\`, \`setRoutes()\`, \`setModules()\`, \`setMiddlewareConfigurations()\`, \`enableVersioning(options?)\`, \`getVersioningManager()\`, \`getVersioningOptions()\`.
- **API versioning (orbit-core 0.3.2+) is opt-in:** without \`app.enableVersioning()\`, \`@Version()\` routes are not registered at all. The call is chainable; no args = URI versioning with prefix \`v\` (\`/v1/users\`). \`enableVersioning({ type: VersioningType.HEADER, header: 'X-API-Version' })\`, \`{ type: VersioningType.MEDIA_TYPE, key: 'version' }\`, \`{ type: VersioningType.CUSTOM, extractor: (req) => ... }\`, \`defaultVersion\` and \`prefix: false\` are supported; \`app.getVersioningOptions()\` returns the resolved defaults (\`type\`, \`prefix\`, \`header\`, \`key\`). Full semantics, defaults and NestJS differences: topic \`versioning-pattern\`.
- **Global enhancers are supported on orbit-core 0.3.0** (they did not exist on 0.2.4 and earlier). Two registration styles, both verified: provider tokens from @galaxy-stack/orbit-core — \`{ provide: APP_GUARD, useClass: AuthGuard }\` (also \`APP_PIPE\`, \`APP_INTERCEPTOR\`, \`APP_FILTER\`) — and the imperative \`app.useGlobalGuards(...)\` / \`useGlobalPipes(...)\` / \`useGlobalInterceptors(...)\` / \`useGlobalFilters(...)\`. Execution order is \`APP_*\` providers first, then \`useGlobal*()\` instances, then controller-level, then method-level (measured with two guards: \`APP_GUARD\` → \`useGlobalGuards\` → \`@UseGuards\`). A guard returning false from an \`APP_GUARD\` answered 403; an \`APP_PIPE\` transformed a query string; an \`APP_FILTER\` handled the exception and its \`@Catch(...)\` list was honoured.
- \`OrbitFactory.create(AppModule, { port, hostname?, logger?, cors?, security?, render?, strictModuleBoundaries? })\`: \`security\` is \`boolean | SecureHeaderOptions\` (defaults ON); \`security: false\` turns the built-in headers off; \`strictModuleBoundaries: true\` validates module encapsulation at compile time and throws \`ModuleBoundaryError\` listing every violation (default \`false\` keeps the flat shared container). \`app.listen(port?)\` starts Bun.serve and sets \`app.port\`; \`port: 0\` lets the OS pick the port.
- \`app.getContainer()\` exposes \`resolve(token)\` / \`get(token)\` / \`has(token)\` / \`getEffectiveScope(token)\`. Useful for \`JwtService\`, \`DATA_SOURCE\`, \`GraphQLHandler\`, \`BunDataSource\`. Inside a request the container also exposes \`runWithRequestScope(fn)\`, \`getRequestStore()\`, \`setRequestValue(token, value)\`, \`getRequestValue(token)\`, \`isInRequestScope()\`. On 0.3.1 the app instance itself is registered: \`container.has(OrbitApplication)\` is true and \`await container.resolve(OrbitApplication) === app\`; \`getEffectiveScope\` is public and returns \`Scope.REQUEST\` for providers injecting \`REQUEST\` or depending on a request-scoped provider, and \`useExisting\` aliases inherit that scope.
### Module boundaries and dynamic modules (orbit-core 0.3.2)

- \`OrbitFactory.create(AppModule, { strictModuleBoundaries: true })\` compiles the module tree, then validates every provider, controller and module constructor dependency before registering anything. A consumer in module M may inject only tokens declared by M, exported by a module M imports (or re-exported through the chain), provided by a global module, or from the framework set (\`REQUEST\`, \`Container\`, \`APP_GUARD\`/\`APP_PIPE\`/\`APP_INTERCEPTOR\`/\`APP_FILTER\`); \`@Optional()\` dependencies are exempt. All violations are aggregated into one \`ModuleBoundaryError\` (\`error.violations\` entries carry \`module\`, \`consumerKind\`, \`consumer\`, \`dependency\`, \`message\`). \`validateModuleBoundaries\` is exported for custom compilers.
- The default (\`false\`) remains a flat container with one instance per token shared across modules (NestJS-style shared-instance behaviour); \`imports\`/\`exports\` still drive provider collection. Strict mode adds the visibility check, not a per-module container.
- Dynamic modules are cached by object identity and static modules by metatype since orbit-core 0.3.2: multiple dynamic modules built from one class (\`DatabaseModule.forRoot()\` + \`forFeature()\`, repeated \`forFeature()\`, \`CqrsModule.forRoot()\`, \`GraphQLModule.forRoot()\`, \`ConfigModule.forRoot()\`) each compile independently, the same \`DynamicModule\` object is compiled once, \`getAllModules()\` lists every compiled instance, and \`APP_*\` enhancers are collected per compiled instance while \`configure()\` still runs once per module class. On 0.3.1 and earlier only the first dynamic module of a class was compiled (see topic "pitfalls").

### Middleware, CORS and static serving

- A module registers middleware by implementing \`NestModule\`: \`configure(consumer: MiddlewareConsumer)\` then \`consumer.apply(...).forRoutes('*')\`, narrowed with \`.exclude(...)\`. \`apply\` accepts \`MiddlewareFunction | MiddlewareClass | GalaxyMiddleware\`.
- **Working shapes (verified):** a function \`(request, next) => Promise<Response>\` (such as \`rateLimit({...}).createMiddleware()\` or \`createApiKeyManager().createMiddleware()\`), an instance/class whose \`use(request, next)\` returns a \`Response\`, or \`app.use(fn)\`. \`consumer.apply(TwoArgClass).forRoutes('*')\` resolves the class and calls \`use(request, next)\`.
- **Still broken in orbit-security 0.1.11:** \`HelmetMiddleware\` and \`CsrfMiddleware\` have \`use(req, res, next)\` — the pipeline passes \`(request, next)\`, so both throw \`TypeError: next is not a function\` and answer 500 from \`app.use(...)\` and from \`consumer.apply(...)\`. The core built-in secure headers already cover \`X-Frame-Options\`, \`HSTS\`, \`X-Content-Type-Options\`, \`Referrer-Policy\`, COOP, CORP, \`X-Permitted-Cross-Domain-Policies\` and \`X-DNS-Prefetch-Control\`; write a 2-arg middleware for anything else.
- \`CorsOptions = { origin?: string | string[] | boolean | ((origin: string) => boolean), methods?, allowedHeaders?, exposedHeaders?, credentials?, maxAge?, preflightContinue?, optionsSuccessStatus? }\`, passed as \`OrbitFactory.create(AppModule, { cors: { ... } })\` or \`app.enableCors(options)\` (which calls \`app.use(new CorsMiddleware(options))\`; the 2-arg \`CorsMiddleware\` works).
- \`StaticServeOptions = { root, prefix?, index?: string[], dotFiles?: 'allow'|'deny'|'ignore', maxAge?, immutable?, etag?, lastModified?, cacheMaxSize?, cacheTtl?, cacheDebug? }\`; \`app.useStaticAssets({ root: './public' })\`.

### Security and throttling wiring - trust the declarations, not the package READMEs

- \`orbit-security/README.md\` shows \`csrf: { enabled, tokenKey, cookieName }\`, but \`CsrfOptions\` is \`{ cookie?: { name?, path?, httpOnly?, secure?, sameSite?, maxAge? }, ignoreMethods?, getToken?, sessionKey? }\` — there is no \`enabled\` flag (omit \`csrf\` to disable) and the cookie name lives in \`cookie.name\`.
- **Throttler 0.1.12:** \`ThrottlerModuleOptions\` now accepts either the single-tier shorthand \`{ limit, ttl }\` or \`throttlers: [{ name?, limit, ttl }, ...]\` (entries require both \`limit\` and \`ttl\`; \`name\` defaults to \`'default'\`, must be unique and match \`[A-Za-z0-9_-]+\`; \`throttlers\` cannot be combined with top-level \`limit\`/\`ttl\`). Tiers are sorted by \`ttl\` ascending and the first exceeded tier rejects. \`@Throttle({ short: { limit, ttl } })\` targets named tiers, \`@SkipThrottle({ short: true })\` skips individual tiers, and flat \`@Throttle({ limit, ttl, keyGenerator?, getTracker?, skipIf?, ignoreUserAgents? })\` / \`@Throttle(limit, ttl)\` overrides the \`default\` tier (or every tier on a named-only config). \`limit\`/\`ttl\` may be functions resolved per request from the execution context; \`keyGenerator(context, suffix?)\` receives \`undefined\` for the default tier and the tier name otherwise; \`getTracker\` receives \`(request, context)\`. Per-tier headers are \`X-RateLimit-Limit-<tier>\`, \`X-RateLimit-Remaining-<tier>\`, \`X-RateLimit-Reset-<tier>\` and \`Retry-After-<tier>\` plus the standard \`Retry-After\`; \`ThrottlerException\` carries \`throttler\` and \`errorMessage(context, retryAfter, detail)\` receives \`{ throttler, limit, ttl, key, tracker, totalHits, timeToExpire, retryAfter }\`. On 0.1.11 and earlier none of those options existed. \`ThrottlerRedisStorage\` is the real export name (\`RedisThrottlerStorage\` never existed).
- \`SecurityModule.forRoot({ helmet: {...}, csrf: {...} })\` declares the option types above but **applies nothing**: the module only registers providers (\`SECURITY_MODULE_OPTIONS\`, \`CryptoUtils\`, \`HelmetMiddleware\`, \`CsrfMiddleware\`). Mounting those middlewares is broken in 0.1.11 (see above), so configure headers with the core \`security\` option and protect against CSRF with same-site cookies / an explicit 2-arg middleware.
- Guards: there is NO \`ApiKeyGuard\`. API keys are middleware: \`const manager = createApiKeyManager(); const { key } = await manager.generate('ci'); app.use(manager.createMiddleware())\` — verified 401 without \`x-api-key\` and 200 with it. \`ApiKeyManager\` also has \`validate\`, \`rotate\`, \`revoke\`, \`list\`, \`get\`, \`onRotation\`.
- Filters: on throttler 0.1.11 \`ThrottlerException\` extends \`HttpException\` (status 429), so a throttled request already answers 429 without a filter. Add a shared \`@UseFilters\` filter only to customize the body; keep it selective — on orbit-core 0.3.0 \`@Catch(T)\` matches via \`instanceof\` (non-matching filters are skipped), while 0.2.4 and earlier ignored \`@Catch\` metadata and ran every attached filter. The \`@Catch()\` catch-all + \`instanceof ThrottlerException\` + \`return undefined\` shape works on both.
- Custom throttler storage implements \`ThrottlerStorage { increment(key, ttl), get(key), reset(key) }\`.

### Database wiring — the concrete pattern

- SQLite lives in \`database\`, not \`url\`: \`DatabaseModule.forRoot({ type: 'sqlite', database: './app.db' })\` (\`':memory:'\` accepted), and \`drizzle-orm\` must be installed.
- **\`forRoot()\` + \`forFeature()\` + \`@InjectRepository()\` work on orbit-core 0.3.2+ and orbit-database 0.1.13+** (through core 0.3.1 / database 0.1.12 the scanner cached dynamic modules by their \`.module\` class, so only the first \`DatabaseModule\` compiled: \`No provider found for REPOSITORY_<Entity>\`, two \`forFeature()\` calls dropped both, \`forFeature\` alone missed \`DATA_SOURCE\`, and \`@InjectRepository\` was metadata-only). Declare \`DatabaseModule.forRoot(...)\` and \`DatabaseModule.forFeature([Member], new Map([[Member, membersTable]]))\` in the module and inject \`constructor(@InjectRepository(Member) private readonly repo: Repository<Member>)\`; \`getRepositoryToken(Member)\` returns \`'REPOSITORY_Member'\` for explicit \`@Inject\`. \`forFeature\` still requires a \`Map\`.
  On orbit-core <= 0.3.1 / orbit-database <= 0.1.12 register repositories explicitly instead: \`{ provide: 'REPOSITORY_Member', useFactory: (ds: BunDataSource) => { ds.registerTable(Member, membersTable); return ds.getRepository(Member); }, inject: [DATA_SOURCE] }\` (verified CRUD + HTTP), or \`new DrizzleRepository(ds.getDrizzle(), membersTable, Member)\` in a provider.
- Entities: \`@Entity('members')\`, \`@PrimaryGeneratedColumn('increment' | 'uuid')\`, \`@Column({ nullable?: boolean, ... })\`; the Drizzle table (\`sqliteTable(...)\`) is what queries run against.
- Repositories: prefer the concrete \`DrizzleRepository<T>\` (constructor \`(db, table, entityClass)\`) over hand-implementing \`BaseRepository<T>\`; it exposes \`findAll/findOne/findBy/create/update/delete/count\` plus \`getQueryBuilder()\`, \`getRawDb()\`, \`getTable()\`.
- Transactions: \`@Transactional()\` on a service method reads \`this.dataSource || this._dataSource\` and swaps it to the tx datasource for the method body (inject \`DATA_SOURCE\` and assign it to \`this.dataSource\`). Verified: \`@Transactional() async createTwice()\` returned committed rows. \`ds.transaction(fn, { isolationLevel?, readOnly? })\` passes a separate \`BunDataSource\` wrapping the Drizzle tx (\`tx !== ds\`).
- Data source: \`BunDataSource\` / \`createDataSource(options)\`; inject with \`@Inject(DATA_SOURCE)\`. Repository injection: \`@InjectRepository(Entity)\` on a constructor parameter (orbit-database 0.1.13+); a property decorator only records \`REPOSITORY_METADATA\`, and \`@Inject('REPOSITORY_<Entity>')\` / \`@Inject(getRepositoryToken(Entity))\` is the explicit token form.
- Repository CRUD methods: \`findAll()\`, \`findOne(id)\`, \`findBy(where)\`, \`create(data)\`, \`update(id, data)\`, \`delete(id)\`, \`count(where?)\`.
- See topic \`database-pattern\` for the full detail.

### Versioning, CQRS, compression and mapped types — quick wiring

These four wave-3 capabilities each have a dedicated topic; the shape you need in a typical app:

- **API versioning (orbit-core 0.3.2+):** \`app.enableVersioning()\` → URI \`/v1/...\`; annotate with \`@Controller({ version: '1' })\` or \`@Version('1')\`; \`VERSION_NEUTRAL\` for unversioned routes. Header mode: \`app.enableVersioning({ type: VersioningType.HEADER, header: 'X-API-Version' })\`. See topic \`versioning-pattern\`.
- **CQRS (orbit-cqrs 0.2.0):** \`imports: [CqrsModule.forRoot()]\`, handlers as providers (or \`forRoot({ handlers })\`), inject \`CommandBus\`/\`QueryBus\`/\`EventBus\`, sagas are singleton providers with \`@Saga()\` returning \`events$.pipe(ofType(Event), map(e => new Command(...)))\`. See topic \`cqrs-pattern\`.
- **Compression (orbit-compression 0.2.0):** \`app.use(createCompressionMiddleware({ threshold: 1024 }))\` (buffered, sets \`Content-Length\`), or \`{ stream: true }\` to pipe through zlib for large/unknown-length bodies (chunked, no \`Content-Length\`). Register it after CORS/security middleware. See topic \`compression-pattern\`.
- **Mapped DTOs (orbit-mapped-types 0.2.0):** \`PartialType/PickType/OmitType/IntersectionType\` from \`@galaxy-stack/orbit-mapped-types\` (NOT orbit-swagger); \`IntersectionType\` is variadic like NestJS 11 and still accepts the array form. See topic \`mapped-types-pattern\`.

### Request pipeline contracts (guards, pipes, interceptors, filters)

These are the exact interfaces the pipeline passes around (from \`orbit-core/dist/pipeline/execution-pipeline.d.ts\`; on orbit-core 0.3.0 both packages re-export the same \`@galaxy-stack/orbit-common\` contracts):

\`\`\`ts
interface ArgumentsHost {
  getArgs<T extends any[] = any[]>(): T;
  getArgByIndex<T = any>(index: number): T;
  getType<T extends string = string>(): T;   // 'http' in the HTTP pipeline
  switchToHttp(): { getRequest<T>(): T; getResponse<T>(): T; getNext<T>(): T };
}
interface ExecutionContext extends ArgumentsHost {
  getRequest<T = any>(): T;
  getResponse<T = any>(): T;                 // OrbitResponse controller (NOT null on 0.3.0)
  getHandler(): Function;
  getClass<T = any>(): Type<T>;
}
interface CanActivate { canActivate(context: ExecutionContext): boolean | Promise<boolean>; }
interface PipeTransform<T = any, R = any> { transform(value: T, metadata: ArgumentMetadata): R | Promise<R>; }
interface CallHandler<T = any> { handle(): Promise<T>; }
interface OrbitInterceptor<T = any, R = any> { intercept(context: ExecutionContext, next: CallHandler<T>): Promise<R> | R; }
interface ExceptionFilter<T = any> { catch(exception: T, host: ArgumentsHost): any; }
interface ArgumentMetadata { type: 'body' | 'query' | 'param' | 'custom'; metatype?: Type; data?: string; }
\`\`\`

- The runtime hands an \`ExecutionContextImpl\` (one unified contract on 0.3.0). Measured: \`getArgs()\` returns the request/response/controller/handler list, \`getArgByIndex()\` and \`getType() === 'http'\` work — the earlier "two disagreeing ExceptionFilter interfaces / getArgs throws at runtime" trap is gone. Still type filter/host parameters as \`ArgumentsHost\` or \`any\` rather than relying on positional indexes.
- **\`getResponse()\` returns an \`OrbitResponse\` controller on 0.3.0, not \`null\`** (measured in guards, interceptors and filters; \`switchToHttp().getResponse() === getResponse()\`). It has \`status(code)\`, \`header(name, value)\`, \`setHeader\`, \`getHeader\`, \`removeHeader\`, \`json(body)\`, \`send(body)\`, \`end()\`, \`redirect(url, status?)\`, \`hasHeaders()\`, \`forEachHeader\`, \`toResponse()\`. Measured merge rules: headers set on it in a guard, interceptor or filter DO reach the response; a guard's \`status(202)\` did NOT override a handler returning 200; a filter that returns \`undefined\` lets built-in handling produce the status (e.g. 500 for a plain Error, 400 for BadRequestException) and ignores the status set on the controller. \`ThrottlerGuard\` writes \`X-RateLimit-*\` / \`Retry-After\` through it, so those headers now reach clients. On 0.2.4 and earlier it was always \`null\` — write code that tolerates both (\`context.getResponse()?.header?.(...)\`) if the app must run on <= 0.2.4.
- **\`@Catch(...types)\` matching on 0.3.0:** a filter whose \`@Catch(T1, T2)\` list matches the thrown error via \`instanceof\` runs; a non-matching filter is skipped (measured: \`@Catch(RangeError)\` ran for a RangeError only; a TypeError skipped it and hit \`@Catch(TypeError)\`; an empty \`@Catch()\` or no \`@Catch\` is a catch-all). On 0.2.4 and earlier the core never read \`@Catch\` metadata: every attached filter ran for every exception. A filter that returns \`undefined\` falls through to the next matching filter and then the built-in \`HttpException\` mapping (measured: plain Error -> 500, HttpException -> its status). For one shared filter that works on both versions use \`@Catch()\` + \`instanceof\` + \`return undefined\`. Check the install with \`orbit_environment\`.
- A filter's \`catch(exception, context)\` return value becomes the response: a \`Response\` is used verbatim; any other value is JSON-serialized (measured: a plain object returned 200); \`undefined\` falls through. Headers set on \`context.getResponse()\` are merged even when a \`Response\` is returned (measured: filter \`res.header('X-Filter', 'yes')\` + returned Response 409 kept the header and the returned status).
- **Guard context types differ per guard.** A hand-written guard receives \`ExecutionContext\` (Web \`Request\`, \`request.headers instanceof Headers\`); \`ThrottlerGuard\` is typed with its own \`ThrottlerContext\` (\`{ getRequest(): ThrottlerRequest; getResponse(): any; getHandler(): Function; getClass(): any }\`) but the core pipeline calls \`canActivate(executionContext)\`, so at runtime it receives the same \`ExecutionContext\` (measured: \`getRequest() instanceof Request\` and \`headers instanceof Headers\` are true). Read headers with \`request.headers.get(...)\`, not \`headers['x-...']\`.
- Registration: \`@UseGuards/@UsePipes/@UseInterceptors/@UseFilters\` on the handler or controller, or provider-level classes; \`ExecutionPipeline\` resolves them per controller and caches the metadata. On 0.3.0 global enhancers run first: \`APP_*\` providers, then \`app.useGlobal*()\`, then controller, then method (measured order: app -> global -> ctrl). Inline parameter pipes run after method-level pipes.
- The pipeline passes the exception through filters in order: global -> controller -> method; a filter returning \`undefined\` continues to the next filter and then the built-in mapping (\`HttpException\` -> its status/body; anything else -> 500).

### Installing and wiring the database layer

\`orbit new\` does **not** install a database layer. When a task needs one, add both packages — \`drizzle-orm\` is a **peer dependency** (>=0.29) of \`orbit-database@0.1.x\` and nothing works without it:

\`\`\`sh
bun add @galaxy-stack/orbit-database drizzle-orm
\`\`\`

Two legitimate shapes:

- **orbit-database + Drizzle** — \`@Entity\`/\`@Column\`, \`DatabaseModule.forRoot\`, \`DrizzleRepository\`, \`@Transactional\`.
- **Plain \`bun:sqlite\`** — \`import { Database } from 'bun:sqlite'\` behind a token provider plus SQL migrations; no peer dependency. Pick one deliberately and say which in the report.

Complete orbit-database wiring for 0.1.13 + orbit-core 0.3.2 — the \`forRoot\` + \`forFeature\` + \`@InjectRepository\` shape (verified end to end: boot, resolve, \`create\`, \`findAll\`, HTTP list):

\`\`\`ts
// members.module.ts
import { Module } from '@galaxy-stack/orbit-core';
import { DatabaseModule } from '@galaxy-stack/orbit-database';
import { Member, membersTable } from './member.entity'; // sqliteTable from drizzle-orm/sqlite-core

@Module({
  imports: [
    DatabaseModule.forRoot({ type: 'sqlite', database: './app.db' }),
    DatabaseModule.forFeature([Member], new Map([[Member, membersTable]])),
  ],
  controllers: [MembersController],
  providers: [MembersService], // constructor(@InjectRepository(Member) private readonly repo: Repository<Member>)
})
export class MembersModule {}
\`\`\`

\`orbit new\` scaffolds no database dependency; add \`@galaxy-stack/orbit-database\` + \`drizzle-orm\`. On orbit-core <= 0.3.1 / orbit-database <= 0.1.12 use the factory-provider workaround in topic \`database-pattern\` (the old scanner kept only the first dynamic module of a class).

### Migrations with drizzle-kit and the bun:sqlite migrator

1. Config file at the backend root — \`drizzle-kit\` reads it when you run \`bunx drizzle-kit generate\`:

\`\`\`ts
// drizzle.config.ts
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'sqlite',
  schema: './src/database/schema.ts',   // your sqliteTable definitions
  out: './drizzle',                     // timestamped .sql files land here
  dbCredentials: { url: process.env.DATABASE_FILE ?? './app.db' },
  verbose: true,
  strict: true,
});
\`\`\`

2. Apply them with the bun:sqlite migrator — \`drizzle-orm/bun-sqlite/migrator\` exports \`migrate(db, { migrationsFolder })\`:

\`\`\`ts
// src/database/migrate.ts
import { resolve } from 'node:path';
import { migrate } from 'drizzle-orm/bun-sqlite/migrator';
import { createDatabase, type AppDatabase } from './client';

/** Resolved from this file so the command works from any working directory. */
export const MIGRATIONS_FOLDER = resolve(import.meta.dir, '../../drizzle');

export function applyMigrations(target: AppDatabase): void {
  migrate(target.db, { migrationsFolder: MIGRATIONS_FOLDER });
}

if (import.meta.main) {
  const connection = createDatabase();
  try {
    applyMigrations(connection);
    console.log('Migrated ' + databaseFile());
  } finally {
    connection.sqlite.close();   // bun:sqlite keeps the process alive without this
  }
}
\`\`\`

- Wrap the file in \`if (import.meta.main)\` so importing it in a test does not migrate anything.
- Expose the handle as \`{ db, sqlite }\` from your client module: \`drizzle(sqlite)\` gives the drizzle instance, and \`sqlite.close()\` is what lets the process exit.
- Scripts: \`"db:generate": "bunx drizzle-kit generate"\`, \`"db:migrate": "bun run src/database/migrate.ts"\`.
- \`orbit-database\` is optional for this shape. \`DatabaseModule.forRoot\` + \`DrizzleRepository\` is the other legitimate shape; pick one deliberately and say which in the report.
- A probe or script that boots a server or opens the database must close it and call \`process.exit()\` before it ends, or the harness waits until its timeout.

### Rate limiting and throttling recipes — the complete wiring

**Pick the mechanism first.** The app-level limiter protects every route in one place; the guard gives per-route budgets.

- App-level limiter (no guard): \`const limiter = rateLimit({ windowMs: 60_000, maxRequests: 100 })\` then \`app.use(limiter.createMiddleware())\` or \`consumer.apply(limiter.createMiddleware()).forRoutes('*')\` — both verified (200, 200, then 429 \`{"statusCode":429,"message":"Too many requests, please try again later.","error":"Too Many Requests"}\` with \`Retry-After\`). \`SlidingWindowRateLimiter\` also exposes \`increment(key): boolean\`, \`getInfo(key)\`, \`reset(key)\`, \`destroy()\`; \`tokenBucket()\` returns a \`TokenBucketRateLimiter\` with \`consume(key, tokens?)\` and the same \`createMiddleware()\`.
- Route-level throttling — \`ThrottlerModule.forRoot()\` is \`global: true\` and already registers \`THROTTLER_OPTIONS\`, \`THROTTLER_STORAGE\`, \`THROTTLER_GUARD\` and \`{ provide: ThrottlerGuard, useExisting: THROTTLER_GUARD }\`. **Do not hand-write that factory or construct the guard yourself** — \`@UseGuards(ThrottlerGuard)\` resolves from the container as soon as the module is imported by the root module.

\`\`\`ts
// app.module.ts
@Module({
  imports: [
    ThrottlerModule.forRoot({ ttl: 60, limit: 100 }),
    MembersModule,
  ],
})
export class AppModule {}

// common/guarded.controller.ts
import { Catch, UseFilters, UseGuards, type ExceptionFilter } from '@galaxy-stack/orbit-common';
import { ThrottlerException, ThrottlerGuard } from '@galaxy-stack/orbit-throttler';

// Catch-all + instanceof + return undefined works on orbit-core 0.3.0 (which matches @Catch(T)
// via instanceof) and on 0.2.4 and earlier (which ignored @Catch and ran every filter).
// The filter is optional on throttler 0.1.11: ThrottlerException already extends HttpException.
@Catch()
export class ThrottlerExceptionFilter implements ExceptionFilter<ThrottlerException> {
  catch(exception: ThrottlerException, context: any) {
    if (!(exception instanceof ThrottlerException)) return undefined;
    return new Response(
      JSON.stringify({ statusCode: 429, message: exception.message, retryAfter: exception.retryAfter }),
      { status: 429, headers: { 'Content-Type': 'application/json' } },
    );
  }
}

@UseGuards(ThrottlerGuard)
@UseFilters(ThrottlerExceptionFilter)
export abstract class GuardedController {}

// members.controller.ts — tighten only the write handlers
@Controller('api/members')
export class MembersController extends GuardedController {
  @Post()
  @Throttle(20, 60)   // limit, ttl — order matters
  create(/* ... */) {}
}
\`\`\`

- \`Throttle(limit, ttl)\` — **limit first**; \`Throttle({ limit, ttl })\` and \`SkipThrottle(skip?)\` also exist. \`ttl\` is **seconds**.
- \`ThrottlerGuard\` default tracker on 0.1.11 reads Web \`Request\` \`Headers\` and reduces \`x-forwarded-for\` to its first (client) IP, then \`x-real-ip\`, then \`'unknown'\` (measured: different \`X-Forwarded-For\` clients got separate buckets; same IP answered 429 on the third request). It writes \`X-RateLimit-Limit\`, \`X-RateLimit-Remaining\`, \`X-RateLimit-Reset\` and \`Retry-After\` through \`context.getResponse()\` (an \`OrbitResponse\` on 0.3.0). On 0.1.10 the tracker read \`headers['x-forwarded-for']\` on a \`Headers\` object, so every client shared one \`'unknown'\` bucket. Pass \`getTracker\` only for a custom key.
- \`ThrottlerException\` extends \`HttpException\` (status 429) on 0.1.11 and carries \`retryAfter\`; the core pipeline maps it with no filter (measured 429 \`{"statusCode":429,"message":"Too Many Requests"}\`). On throttler 0.1.10 it extended \`Error\` and a \`@UseFilters\` filter was mandatory to avoid a 500. With a filter, \`@Catch()\` + \`instanceof\` + \`return undefined\` works on 0.3.0 (matches \`@Catch(T)\` via \`instanceof\`) and on 0.2.4 and earlier (every attached filter ran).
- A filter returning \`undefined\` falls through to the next filter / core handling; returning a \`Response\` uses it verbatim. On 0.3.0 headers set on \`context.getResponse()\` are merged even when a \`Response\` is returned (measured with a filter-set header); on 0.2.4 \`getResponse()\` was null.
- Custom throttler storage implements \`ThrottlerStorage { increment(key, ttl), get(key), reset(key) }\`; memory storage is the default and \`ThrottlerRedisStorage\` targets Redis (the README name \`RedisThrottlerStorage\` does not exist).
- CSRF: \`CsrfMiddleware\` is 3-arg and still unmountable in 0.1.11; \`SecurityModule.forRoot({ csrf: ... })\` alone does nothing (see topic \`security-checklist\`). If you need CSRF tokens, implement a 2-arg middleware that validates a header/cookie token for non-GET methods.`,
  },
  {
    id: 'pitfalls',
    title: 'Pitfalls - runtime behaviour the declarations do not tell you',
    summary: 'Measured traps: HttpCode (fixed in 0.2.4), @Catch matching (0.3.0 matches via instanceof; 0.2.4 ignored it), getResponse (OrbitResponse on 0.3.0), global enhancers + request scope (0.3.0), SecurityModule/Helmet/Csrf, GraphQL/Auth/DB quirks.',
    content: `Runtime behaviour that contradicts the declarations, plus bugs that are version specific. Every line here was measured against a real install - nothing is inferred. When a signature is missing from the generated surface, report it as a knowledge gap instead of silently reading the declarations.

### HttpCode masks failure statuses (orbit-core <= 0.2.3, fixed in 0.2.4, still fixed in 0.3.0)
The shipped <= 0.2.3 build did \`status: httpCode || response.status\`, so a handler decorated \`@HttpCode(201)\` answered 201 even when a pipe rejected the body or \`ThrottlerGuard\` rejected the request. **Fixed in 0.2.4:** the published build computes \`const status = response.status >= 400 ? response.status : httpCode || response.status;\`. Measured on 0.2.4 and 0.3.0: an invalid body with \`@HttpCode(201)\` answers 400, and a throttled handler answers 429. Keep \`@HttpCode\` off any handler that can fail only if you must support <= 0.2.3; check your version with \`orbit_environment\`. Do not blame \`ZodValidationPipe\`.

### @Catch matching changed in 0.3.0: 0.2.4 and earlier ignored it
In published orbit-core 0.2.4 and earlier the core never reads \`getCatchExceptions()\` / the \`CATCH_KEY\` metadata: a filter attached with \`@UseFilters\` runs for EVERY exception, in order, whether its \`@Catch(...)\` list matches or not (verified on 0.2.4: a \`@Catch(ThrottlerException)\` filter also handled \`NotFoundException\` and a plain \`Error\`). **On orbit-core 0.3.0 the matcher is live** (measured on the published tarball): \`@Catch(RangeError)\` only runs for a RangeError, a TypeError skips that filter and reaches a \`@Catch(TypeError)\` filter, an empty \`@Catch()\` or no \`@Catch\` is a catch-all, matching is \`instanceof\`, and a filter that returns \`undefined\` falls through to the next matching filter and then the built-in \`HttpException\` mapping. Write every filter to test \`instanceof\` and \`return undefined\` for anything it does not handle, and use a catch-all \`@Catch()\` when one filter must serve several exception types — that shape is correct on BOTH versions. Check the installed version with \`orbit_environment\`.

### getResponse() returns an OrbitResponse on 0.3.0 (it was null on 0.2.4)
On 0.3.0 guards, interceptors and filters receive an \`ExecutionContext\` whose \`getResponse()\` is the \`OrbitResponse\` controller (\`status/header/setHeader/getHeader/json/send/end/redirect\`), not \`null\` (measured; \`switchToHttp().getResponse()\` is the same object). Headers set on it in a guard or filter do reach the response; a guard's \`status()\` does not override a handler's returned status; a filter that returns \`undefined\` lets built-in handling decide the status. \`ThrottlerGuard\` writes \`X-RateLimit-*\` and \`Retry-After\` through it. On 0.2.4 and earlier it was always \`null\`, so write \`context.getResponse()?.header?.(...)\` if the app must run on <= 0.2.4.

### One ExceptionFilter contract on 0.3.0
\`orbit-core\` and \`orbit-common\` now share the \`@galaxy-stack/orbit-common\` contracts (\`ExecutionContext\` extends \`ArgumentsHost\`, with \`getArgs()\` / \`getArgByIndex()\` / \`getType()\` / \`switchToHttp()\` / \`switchToRpc()\` / \`switchToWs()\`). Measured on 0.3.0: \`getType() === 'http'\`, \`getArgs()\` works, \`getResponse()\` is the \`OrbitResponse\`. The earlier "two disagreeing interfaces / getArgs throws" trap is gone; still type filter parameters as \`ArgumentsHost\` or \`any\` rather than reading positional indexes.

### A filter's return value becomes the response
Return a \`Response\` when you need a specific status; returning a plain object yields 200 (measured on 0.3.0); returning \`undefined\` falls through. On 0.3.0 headers set on \`context.getResponse()\` are merged even when a \`Response\` is returned.

### ThrottlerGuard needs DI; the 429 is automatic on 0.1.11
\`ThrottlerModule.forRoot()\` is \`global: true\` and already provides \`THROTTLER_OPTIONS\`, \`THROTTLER_STORAGE\` and \`THROTTLER_GUARD\` - do not hand-write the factory. On throttler 0.1.11 \`ThrottlerException\` extends \`HttpException\` (status 429) and the pipeline maps it without any filter (measured 429 body); on 0.1.10 it extended \`Error\` and an uncaught rejection answered 500, so a filter was mandatory. \`@Throttle(limit, ttl)\` takes the limit first and \`ttl\` is seconds. On 0.1.11 the default tracker reads Web \`Headers\` and the first \`x-forwarded-for\` IP (then \`x-real-ip\`), so per-IP buckets work out of the box; on 0.1.10 \`req.headers?.['x-forwarded-for']\` was undefined on a Web \`Request\` and all clients shared \`'unknown'\` unless \`getTracker\` was passed. **On 0.1.12 named/multiple tiers (\`throttlers: [...]\`, \`@Throttle({ short: { limit, ttl } })\`, \`@SkipThrottle({ short: true })\`), \`keyGenerator(context, suffix?)\`, function-valued \`limit\`/\`ttl\` and per-tier headers exist**; config is validated eagerly (\`forRoot\` + decorators throw on unknown keys/negative limits/bad hook types), and \`ThrottlerException\` carries the rejecting tier as \`throttler\` (\`errorMessage(context, retryAfter, detail)\` gets \`detail\`).

### The SecurityModule does not apply Helmet or CSRF, and both middlewares are broken
\`SecurityModule.forRoot({ helmet: ..., csrf: ... })\` only registers providers; no response changes until middleware is mounted. \`new HelmetMiddleware().use\` and \`new CsrfMiddleware().use\` take \`(req, res, next)\` while the pipeline calls \`(request, next)\` and expects a \`Response\` — \`app.use(new HelmetMiddleware())\` and \`consumer.apply(HelmetMiddleware).forRoutes('*')\` both throw \`TypeError: next is not a function\` and return 500 (re-measured on orbit-security 0.1.11). The core built-in secure headers (\`OrbitFactory.create(AppModule, { security })\`, on by default) are what actually protect responses. Use \`rateLimit({...}).createMiddleware()\`, \`createApiKeyManager().createMiddleware()\` or a 2-arg middleware via \`app.use\` / \`consumer.apply\`.

### AuthGuard: JwtAuthGuard exists on 0.1.11; custom extractToken only needed on 0.1.10
- Published orbit-auth@0.1.11 exports \`AuthGuard\` AND \`JwtAuthGuard\` (DI-provided by \`AuthModule.forRoot({ jwt: { secret } })\`); \`LocalAuthGuard\` does not exist. Configure with \`AuthModule.forRoot({ jwt: { secret } })\`; a custom \`guard.extractToken\` is optional.
- On 0.1.11 the default \`extractToken\` reads Web \`Request\` \`Headers\`: measured 200 on a protected route with \`Authorization: Bearer <token>\` and no custom extractor. On 0.1.10 the default read \`request.headers?.['authorization']\` (undefined on a Web \`Request\`), so every protected request answered 401 "No token provided"; there, pass \`extractToken: (req) => req.headers?.get?.('authorization')?.split(' ')[1] ?? null\`.
- On 0.1.11 \`UnauthorizedException\` and \`ForbiddenException\` from orbit-auth extend \`HttpException\` (from orbit-core), so the pipeline maps them to 401/403 with no filter (measured: no token 401 "No token provided", bad token 401 "Invalid token", wrong role 403 "Insufficient permissions"). On 0.1.10 they extended \`Error\` (500 without a filter).
- \`@Public()\` and \`@Roles('admin')\` work. \`@CurrentUser()\` resolves \`request.user\` on 0.1.11 (measured: the handler received the decoded payload); on 0.1.10 it was metadata-only and \`undefined\`.
- \`jose\` is a required peer dependency (\`npm i jose\`).

### GraphQL 0.1.17 executes guards/interceptors; 0.1.16 fixed resolver DI, @ResolveField, @InputType naming and ID/Int/Float symbols
- **Guards/interceptors/parameter decorators on 0.1.17:** \`APP_GUARD\`/\`APP_INTERCEPTOR\`, \`app.useGlobalGuards()\`/\`useGlobalInterceptors()\` (needs core >= 0.3.1), module \`guards\`/\`interceptors\`, resolver class and method \`@UseGuards()\`/\`@UseInterceptors()\` run for queries, mutations, \`@ResolveField\` and subscriptions, plus raw \`graphql()\`/\`subscribe()\`. Auth (\`@Public()\`/\`@Roles()\`/\`@CurrentUser()\`) and \`@Throttle()\`/\`@SkipThrottle()\` work unchanged on resolvers; GraphQL failures stay HTTP 200 with \`extensions\` ({ \`code\`, \`statusCode\`, \`retryAfter\`, \`throttler\` }) and root non-null fields rejection bubbles to \`data: null\`. Request-scoped resolvers require core >= 0.3.1 (fresh handler per request; mount on a controller route or use \`runWithRequestScope\`). On 0.1.16 and earlier guards were NOT executed — authorization had to live in resolvers/context/onConnect.
- \`GraphQLModule.forRoot(...)\` provides \`GraphQLHandler\` but still does NOT attach routes; mount it with \`app.use\` in \`main.ts\` (GET /graphql stays 404 before the mount; 200 Playground after; 405 with \`playground: false\`).
- **Resolver DI works on 0.1.16:** resolvers listed in \`GraphQLModule.forRoot({ resolvers: [...] })\` are registered as providers and injected instances are passed to \`buildSchema\` (measured: a resolver injecting a service from an imported module worked, as did an unregistered \`@Injectable()\` dependency). On 0.1.15 and earlier resolvers were constructed with \`new Resolver()\` and constructor DI was NOT injected. Keep \`= new Service()\` defaults if the resolver may also be constructed outside DI.
- **\`@ResolveField\` is wired on 0.1.16** for fields DECLARED with \`@Field()\` on the \`@ObjectType\`: the resolver method replaces that field's resolver (measured: declared nullable \`label\` returned the resolver value; an undeclared field is ignored). Its arguments are NOT added to the schema (querying an argument fails with \`Unknown argument\`), while \`@Parent()\` and \`@Loader()\` work. On 0.1.15 and earlier it was not wired at all.
- **\`@InputType()\` naming on 0.1.16:** bare \`@InputType()\` keeps the class name (\`CreateXInput\` -> \`CreateXInput\`); \`@InputType('CreateX')\` exposes exactly \`CreateX\` (no suffix). On 0.1.15 and earlier both appended \`Input\` (\`CreateXInput\` -> \`CreateXInputInput\`; \`@InputType('CreateX')\` -> \`CreateXInput\`).
- **\`@Field(() => ID)\` / \`Int\` / \`Float\` exported symbols work on 0.1.16** (0.1.15 crashed schema building with a \`Reflect.getMetadata\` TypeError; use \`'ID'\` / \`'Int'\` / \`'Float'\` literals only for <= 0.1.15).
- **\`@Field()\` without a type function:** 0.1.16 reads \`design:type\` — \`string\` -> String, \`number\` -> Float, \`boolean\` -> Boolean, \`Date\` -> DateTime (ISO-8601 string, measured \`"2024-01-02T03:04:05.000Z"\`). Arrays are NOT inferred as lists — write \`@Field(() => [String])\`; an untyped array field was typed String and failed on list values. On 0.1.15 and earlier \`design:type\` was ignored (always String, and Date serialized as epoch-ms).
- Resolver instance properties must not share a name with query/mutation methods (the builder uses \`resolver[methodName]\`).
- Loaders: use \`createDataLoader(batchFn)\`; \`new DataLoader(batchFn)\` fails because the exported \`DataLoader\` expects an options object. \`@Context()\` receives \`{ request, loaders }\`.
- \`introspection: false\` answers 400 "GraphQL introspection is disabled."; defaults are introspection/playground true and \`security: { maxDepth: 10, maxComplexity: 1000, maxAliases: 30 }\`. A plain introspection query exceeds the 1000 complexity budget by default (measured 1111) — raise \`maxComplexity\` when introspecting.

### DatabaseModule dynamic modules collided through core 0.3.1; fixed in core 0.3.2 + database 0.1.13
Through orbit-core 0.3.1 the scanner cached compiled modules by \`.module\` metatype, so every \`DatabaseModule\` dynamic module shared one compiled module: \`forRoot()\` + \`forFeature()\` lost the repositories (\`No provider found for REPOSITORY_X\`, in the same module or an imported feature module), two \`forFeature()\` calls dropped both, \`forFeature()\` alone missed \`DATA_SOURCE\`, and \`@InjectRepository\` was metadata-only. **Fixed in orbit-core 0.3.2 + orbit-database 0.1.13:** dynamic modules are cached by object identity (static modules by metatype), so every \`forRoot\`/\`forFeature\` instance compiles with its own providers; \`@InjectRepository(Entity)\` writes the core DI token \`REPOSITORY_<Entity>\` (\`getRepositoryToken(Entity)\`) for constructor injection, and \`DatabaseModule.forFeature([Entity], new Map([[Entity, table]]))\` provides it. Verified through \`OrbitFactory\` (boot + HTTP row query). On older versions register repositories with factory providers over \`DATA_SOURCE\`. \`forFeature(entities, tableMapping)\` still requires a \`Map\`, and \`drizzle-orm\` must be installed or SQLite throws \`SQLite initialization failed: Cannot find package 'drizzle-orm'\`.

### Metadata the core reads, and metadata it ignores
The core pipeline reads \`UseGuards\`, \`UsePipes\`, \`UseInterceptors\`, \`UseFilters\`, \`Catch\` and \`HttpCode\` metadata off the class/prototype chain, plus \`APP_*\` provider tokens and \`app.useGlobal*()\` on 0.3.0; the module scanner reads \`imports/controllers/providers/exports\` plus \`configure()\` on \`NestModule\` and \`@Global()\`. The container consumes the \`orbit:inject:token\` metadata written by \`@Inject()\` and — since orbit-database 0.1.13 — by \`@InjectRepository()\` (constructor parameters only — a property decorator just records metadata), plus the \`@Optional()\` index list; module-boundary validation reads the same injection metadata. Unrelated custom decorators must still be wired by hand.

### Request scope is per-request on 0.3.0
On orbit-core 0.3.0 the container has a per-request store (\`AsyncLocalStorage\`, entered by the request handler): inside one HTTP request a \`Scope.REQUEST\` provider and \`@Inject(REQUEST)\` resolve to the same instance across the controller and its injected services, and the next request gets a fresh instance (measured: same id in controller + service + \`REQUEST\`; cross-request ids differ; \`Scope.TRANSIENT\` stays fresh per injection). Outside a request scope \`container.resolve()\` creates a fresh REQUEST-scoped instance per call. On 0.2.4 and earlier there was no per-request store — every \`resolve()\` created a fresh instance — so keep request data as handler arguments if the app must run on <= 0.2.4. **0.3.1 fixes two leaks:** a provider injecting \`REQUEST\` is auto-scoped as REQUEST (on 0.3.0 it stayed a singleton and served the first request's value to later ones) and \`useExisting\` aliases inherit the target's effective scope (on 0.3.0 an alias of a REQUEST provider was cached once).

### Global enhancers exist on 0.3.0 (they did not on 0.2.4)
\`OrbitApplication\` has \`useGlobalGuards\`, \`useGlobalPipes\`, \`useGlobalInterceptors\`, \`useGlobalFilters\` and \`getGlobalEnhancers()\`; modules can provide \`APP_GUARD\`, \`APP_PIPE\`, \`APP_INTERCEPTOR\`, \`APP_FILTER\` from @galaxy-stack/orbit-core. Order: \`APP_*\` providers, then \`useGlobal*()\` instances, then controller, then method (measured). On 0.2.4 and earlier only \`@UseGuards/@UsePipes/@UseInterceptors/@UseFilters\` on controllers/methods (or an inherited abstract base controller) existed; still avoid per-controller duplication with a shared base controller when targeting old versions. **On 0.3.1** \`OrbitFactory.create\` also registers the app in the container (\`container.has(OrbitApplication)\`) so non-HTTP handlers such as GraphQL can see \`app.useGlobalGuards()\`/\`useGlobalInterceptors()\` — on 0.3.0 imperative globals only reached HTTP routes, while \`APP_*\` providers worked everywhere.

### The scaffold tools return text
\`orbit_scaffold_module\` and \`orbit_scaffold_graphql\` generate copy-paste-ready code; they never write files. The module scaffold wires no database on purpose - follow the recipes topic for the real wiring.

### Processes that boot a server or open the database must exit
Close the handle (\`app.close()\`, \`server.close()\`, \`sqlite.close()\`) and call \`process.exit()\` in any script or probe that boots the app, or the command waits until its timeout - measured: a boot probe without a close burned the full 120s.

### The package READMEs contradict their own types
'Trust the declarations' remains the rule: \`security/README.md\` still teaches \`csrf: { enabled, tokenKey, cookieName }\` (the real \`CsrfOptions\` is \`{ cookie?: { name?, path?, httpOnly?, secure?, sameSite?, maxAge? }, ignoreMethods?, getToken?, sessionKey? }\` — there is no \`enabled\` flag) and \`throttler/README.md\` never mentions the non-existent \`RedisThrottlerStorage\` (the export is \`ThrottlerRedisStorage\`). The throttler README's \`throttlers: [...]\` list is real from 0.1.12 onward. The generated api-surface topic is the authority.`,
  },
  {
    id: 'absent',
    title: 'What does NOT exist - stop searching for it',
    summary: 'The NestJS APIs and the wrong symbol names agents keep looking for; each one has a real replacement.',
    content: `Everything below was searched for in real runs and does not exist in Orbit. If you are about to look for one of these, stop and use the replacement; if something you need is missing from the generated surface, report it as a knowledge gap.

### APIs that are NestJS, not Orbit
- \`app.setGlobalPrefix(...)\` - the prefix belongs to the controller path: \`@Controller('api/v1/members')\`.
- \`app.setGlobalPrefix\` is still absent (see above). \`app.useGlobalPipes\` / \`app.useGlobalGuards\` / \`app.useGlobalInterceptors\` / \`app.useGlobalFilters\` DO exist on orbit-core 0.3.0 (they did not on 0.2.4) — along with the \`APP_GUARD\` / \`APP_PIPE\` / \`APP_INTERCEPTOR\` / \`APP_FILTER\` provider tokens.
- \`app.handle(Request)\` for e2e - \`OrbitApplication\` has no public \`handle()\`; boot with \`OrbitFactory.create(AppModule, { port: 0 })\` and \`fetch\` the real port.
- \`app.getHttpServer()\` - use \`app.getServer()\` (or \`app.port\` after \`listen\`).
- \`NestFactory\` / \`NestExpressApplication\` / \`NestFastifyApplication\` - \`OrbitFactory\` / \`OrbitApplication\`.
- \`@nestjs/class-validator\` DTOs - Zod schemas + \`ZodValidationPipe\` / \`ValidationPipe\`.
- \`PartialType\` / \`OmitType\` / \`PickType\` / \`IntersectionType\` - not exported by orbit-graphql or orbit-swagger; they live in \`@galaxy-stack/orbit-mapped-types\`, which is in the generated surface from 0.4.4 onward. \`DeepPartialType\` / \`DeepPartial\` do NOT exist.
- \`app.enableVersioning\` / \`Version\` / \`VERSION_NEUTRAL\` / \`VersioningType\` - these DO exist (orbit-core 0.3.2+); see topic \`versioning-pattern\`. Still absent: \`app.setGlobalPrefix()\` and host-based route filtering.
- \`@nestjs/cqrs\` \`Command\` / \`Query\` classes, \`AsyncContext\`, \`Publishable\`, \`WithAggregateRoot\`, \`InvalidEventsHandlerException\` - not exported by orbit-cqrs 0.2.0. Implement the \`ICommand\` / \`IQuery\` interfaces on plain classes, use \`EventPublisher.mergeClassContext()\` / \`AggregateRoot\`, and catch \`InvalidEventHandlerException\` (singular).

### Symbol names that look right but are wrong
- \`NotFoundError\` - the class is \`NotFoundException\` (orbit-common / orbit-core).
- \`Sanitizer\` - no such export; use \`sanitizeHtml\`, \`stripHtml\`, \`sanitizeString\`, \`sanitizeObject\`, \`escapeHtml\` or the pipes \`SanitizationPipe\`, \`XssPipe\`, \`SqlInjectionPipe\` from orbit-security.
- \`ApiKeyGuard\` - API keys are middleware: \`createApiKeyManager().createMiddleware()\`.
- \`LocalAuthGuard\` (and other strategy subclasses) - orbit-auth 0.1.11 exports \`AuthGuard\` and \`JwtAuthGuard\` only. Configure \`AuthModule.forRoot({ jwt: { secret } })\` and use \`@UseGuards(AuthGuard)\` or \`@UseGuards(JwtAuthGuard)\`. On 0.1.10 only \`AuthGuard\` existed.
- \`DatabaseService\` / \`Repository<User>\` as an injectable class - \`Repository<T>\` is a type-only interface; use \`BunDataSource\`, \`DrizzleRepository\`, \`DATA_SOURCE\`, \`@InjectRepository(Entity)\` (orbit-database 0.1.13+) or the \`REPOSITORY_<Entity>\` token.
- \`MessageHandler\` / \`EventHandler\` / \`TcpTransport\` - use \`@MessagePattern\` / \`@EventPattern\` and \`Transport.TCP\`.
- \`RedisThrottlerStorage\` - the export is \`ThrottlerRedisStorage\`.
- \`csrf: { enabled, tokenKey, cookieName }\` - a README-only shape; the real \`CsrfOptions\` is in the generated api-surface topic. (\`throttlers: [...]\` IS real from orbit-throttler 0.1.12; on 0.1.11 it did not exist.)
- \`ThrottlerModuleOptions.ttl\` / \`.limit\` are not own members - they are inherited from \`ThrottlerOptions\` via \`extends\`.

### Imports that will not resolve
- \`Body\`, \`Param\`, \`Query\`, \`Headers\`, \`Req\`, \`Res\`, \`HttpCode\`, \`UseGuards\`, \`UsePipes\`, \`UseFilters\`, \`UseInterceptors\`, \`Catch\` from \`@galaxy-stack/orbit-core\` - on **0.2.4 and earlier** these live only in \`@galaxy-stack/orbit-common\` and importing them from core throws \`Export named '...' not found\`. **On orbit-core 0.3.0 they are re-exported from core too** (measured: \`core.Body === common.Body\`), so either import works; \`@galaxy-stack/orbit-common\` works on every version. \`Controller/Get/Post/Module/Injectable/Inject/Optional/Scope/OrbitFactory\` and the exception classes are in core.
- \`@Body(new ZodValidationPipe(schema))\` - the first argument is the field selector, not a pipe: the pipe object is treated as a field name and validation is silently skipped (measured on 0.3.0: handler ran with \`undefined\`). Use \`@Body(undefined, new ZodValidationPipe(schema))\` (inline pipe, orbit-core 0.3.0) or \`@UsePipes(...)\` at method level (works on all versions).
- \`jose\` is required at runtime for orbit-auth JWT signing/verification; \`drizzle-orm\` is required for orbit-database even with SQLite.

### Capability notes
- There is no \`manage_session\`, \`preview\` or browser/perception tool in the catalog. To exercise a running app, start it detached and probe it with \`curl\`, then stop it.
- The scaffold flag \`withDatabase\` does not exist (it never did anything); wire the database with \`DatabaseModule\` + \`DrizzleRepository\` per the recipes topic.
- \`orbit new --template\` exists in the CLI: \`api\` (default), \`graphql\`, \`microservice\`. There is no \`--template nest\` or \`--template fullstack\`.`,
  },
];

export interface KnowledgeSection {
  id: string;
  title: string;
  body: string;
}

/**
 * Split a topic into addressable sections so an agent can re-fetch only the part it needs
 * after a context compaction instead of the whole topic. The preamble before the first
 * `### ` heading becomes a section too (id `exports` when it is an export list).
 */
export function sectionsOf(entry: KnowledgeEntry): KnowledgeSection[] {
  const lines = entry.content.split("\n");
  const sections: KnowledgeSection[] = [];
  let title: string | null = null;
  let buffer: string[] = [];
  const flush = () => {
    const body = buffer.join("\n").trim();
    if (!body) return;
    const resolvedTitle = title ?? entry.title;
    sections.push({ id: slug(resolvedTitle), title: resolvedTitle, body });
  };
  for (const line of lines) {
    const heading = /^###\s+(.+?)\s*$/.exec(line);
    if (heading) {
      flush();
      title = heading[1];
      buffer = [];
      continue;
    }
    buffer.push(line);
  }
  flush();
  return sections;
}

function slug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/**
 * Short aliases so an agent can ask for the part it needs without knowing the full heading,
 * e.g. section: "throttler" instead of "rate-limiting-and-throttling-recipes-the-complete-wiring".
 */
const SECTION_ALIASES: Record<string, string> = {
  exports: 'export-surface',
  api: 'export-surface',
  application: 'application-api-and-global-registration',
  middleware: 'middleware-cors-and-static-serving',
  cors: 'middleware-cors-and-static-serving',
  security: 'security-and-throttling-wiring-trust-the-declarations-not-th',
  database: 'database-wiring-the-concrete-pattern',
  db: 'installing-and-wiring-the-database-layer',
  pipeline: 'request-pipeline-contracts-guards-pipes-interceptors-filters',
  guards: 'request-pipeline-contracts-guards-pipes-interceptors-filters',
  filters: 'request-pipeline-contracts-guards-pipes-interceptors-filters',
  install: 'installing-and-wiring-the-database-layer',
  migrations: 'migrations-with-drizzle-kit-and-the-bun-sqlite-migrator',
  migrate: 'migrations-with-drizzle-kit-and-the-bun-sqlite-migrator',
  versions: 'compiled-against',
  throttler: 'rate-limiting-and-throttling-recipes-the-complete-wiring',
  'rate-limit': 'rate-limiting-and-throttling-recipes-the-complete-wiring',
};

/** Aliases that live in the recipes topic rather than in whichever topic is being read. */
const RECIPE_ALIASES = [
  'application', 'middleware', 'cors', 'security', 'database', 'db', 'install',
  'migrations', 'migrate', 'pipeline', 'guards', 'filters', 'throttler', 'rate-limit',
];

/**
 * Cross-topic alias table: what an agent asks for -> the topic and section that actually
 * hold it. The generated surface and the hand-written recipes are separate topics, so a read
 * that names only a section (no id) has to be routed, not guessed. One alias per generated
 * package section is derived from the generated package list, so adding a package adds its
 * shortcut.
 */
export const TOPIC_ALIASES: Record<string, { topic: string; section: string }> = (() => {
  const table: Record<string, { topic: string; section: string }> = {
    api: { topic: 'api-surface', section: 'export-surface' },
    exports: { topic: 'api-surface', section: 'export-surface' },
    versions: { topic: 'api-surface', section: 'compiled-against' },
    'compiled-against': { topic: 'api-surface', section: 'compiled-against' },
    versioning: { topic: 'versioning-pattern', section: 'api-versioning-orbit-core-0-3-2' },
    'api-versioning': { topic: 'versioning-pattern', section: 'api-versioning-orbit-core-0-3-2' },
    cqrs: { topic: 'cqrs-pattern', section: 'cqrs-commands-queries-events-and-sagas' },
    saga: { topic: 'cqrs-pattern', section: 'sagas' },
    sagas: { topic: 'cqrs-pattern', section: 'sagas' },
    compression: { topic: 'compression-pattern', section: 'response-compression-buffered-and-streaming' },
    'mapped-types': { topic: 'mapped-types-pattern', section: 'mapped-dto-types' },
  };
  for (const alias of RECIPE_ALIASES) table[alias] = { topic: 'recipes', section: SECTION_ALIASES[alias] };
  for (const entry of API_SURFACE_PACKAGES) table[entry.name] = { topic: 'api-surface', section: entry.name };
  return table;
})();

/**
 * Task -> section for orbit_recipe. Deliberately small and explicit: a task an agent actually
 * asks for ("throttle a route", "add migrations") resolves to the one section that answers it,
 * instead of a keyword search over prose.
 */
export const RECIPE_TASKS: Record<string, { topic: string; section: string }> = {
  'throttle-per-route': { topic: 'recipes', section: SECTION_ALIASES['throttler'] },
  'rate-limit': { topic: 'recipes', section: SECTION_ALIASES['throttler'] },
  throttling: { topic: 'recipes', section: SECTION_ALIASES['throttler'] },
  'security-baseline': { topic: 'recipes', section: SECTION_ALIASES['security'] },
  helmet: { topic: 'security-checklist', section: 'security-checklist' },
  csrf: { topic: 'security-checklist', section: 'security-checklist' },
  'security-module-options': { topic: 'api-surface', section: 'orbit-security' },
  'security-options': { topic: 'api-surface', section: 'orbit-security' },
  'csrf-options': { topic: 'api-surface', section: 'orbit-security' },
  'helmet-options': { topic: 'api-surface', section: 'orbit-security' },
  'cors-options': { topic: 'api-surface', section: 'orbit-core' },
  'database-wiring': { topic: 'recipes', section: SECTION_ALIASES['database'] },
  'install-database': { topic: 'recipes', section: SECTION_ALIASES['install'] },
  migrations: { topic: 'recipes', section: SECTION_ALIASES['migrations'] },
  'drizzle-migrations': { topic: 'recipes', section: SECTION_ALIASES['migrations'] },
  'application-surface': { topic: 'recipes', section: SECTION_ALIASES['application'] },
  middleware: { topic: 'recipes', section: SECTION_ALIASES['middleware'] },
  cors: { topic: 'recipes', section: SECTION_ALIASES['middleware'] },
  'static-files': { topic: 'recipes', section: SECTION_ALIASES['middleware'] },
  filters: { topic: 'recipes', section: SECTION_ALIASES['pipeline'] },
  guards: { topic: 'recipes', section: SECTION_ALIASES['pipeline'] },
  'request-pipeline': { topic: 'recipes', section: SECTION_ALIASES['pipeline'] },
  'zod-validation': { topic: 'validation-pattern', section: 'validation-with-zod' },
  'e2e-test': { topic: 'testing-pattern', section: 'testing' },
  graphql: { topic: 'graphql-pattern', section: 'graphql-resolvers-and-security' },
  microservices: { topic: 'microservices-pattern', section: 'microservices-transports' },
  'status-code-bug': { topic: 'pitfalls', section: 'httpcode-masks-failure-statuses-orbit-core-0-2-3-fixed-in-0-2-4' },
  'wrong-import': { topic: 'absent', section: 'imports-that-will-not-resolve' },
  'nest-apis-that-do-not-exist': { topic: 'absent', section: 'apis-that-are-nestjs-not-orbit' },
  auth: { topic: 'security-checklist', section: 'security-checklist' },
  'jwt-auth': { topic: 'security-checklist', section: 'security-checklist' },
  'api-key': { topic: 'security-checklist', section: 'security-checklist' },
  'graphql-handler': { topic: 'graphql-pattern', section: 'graphql-resolvers-and-security' },
  'database-repository': { topic: 'database-pattern', section: 'database-and-repository' },
  'transactional': { topic: 'database-pattern', section: 'database-and-repository' },
  versioning: { topic: 'versioning-pattern', section: 'api-versioning-orbit-core-0-3-2' },
  'api-versioning': { topic: 'versioning-pattern', section: 'api-versioning-orbit-core-0-3-2' },
  cqrs: { topic: 'cqrs-pattern', section: 'cqrs-commands-queries-events-and-sagas' },
  'cqrs-saga': { topic: 'cqrs-pattern', section: 'sagas' },
  saga: { topic: 'cqrs-pattern', section: 'sagas' },
  sagas: { topic: 'cqrs-pattern', section: 'sagas' },
  compression: { topic: 'compression-pattern', section: 'response-compression-buffered-and-streaming' },
  'streaming-compression': { topic: 'compression-pattern', section: 'buffered-vs-streaming-measured-on-0-2-0' },
  'mapped-types': { topic: 'mapped-types-pattern', section: 'mapped-dto-types' },
  'dto-mapping': { topic: 'mapped-types-pattern', section: 'mapped-dto-types' },
};

export function sectionAliases(): string[] {
  return [...new Set([...Object.keys(SECTION_ALIASES), ...Object.keys(TOPIC_ALIASES), ...Object.keys(RECIPE_TASKS)])].sort();
}

export function findSection(entry: KnowledgeEntry, section: string): KnowledgeSection | undefined {
  const wanted = slug(section);
  const sections = sectionsOf(entry);
  const aliased = SECTION_ALIASES[wanted];
  if (aliased) {
    const hit = sections.find(s => s.id === aliased);
    if (hit) return hit;
  }
  return (
    sections.find(s => s.id === wanted) ??
    sections.find(s => s.id.startsWith(wanted) || wanted.startsWith(s.id))
  );
}

export function getKnowledge(id: string): KnowledgeEntry | undefined {
  return KNOWLEDGE.find(k => k.id === id);
}