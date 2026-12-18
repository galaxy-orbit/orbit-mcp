---
name: orbit-framework
description: >
  Guidance for building backend applications with the Orbit framework
  (@galaxy-stack/orbit-*), a NestJS-style framework optimized for the Bun
  runtime. Use when creating modules, controllers, providers, GraphQL APIs,
  microservices, or when migrating from NestJS to Orbit.
version: 1.5.0
# The companion server is installed separately and the harness validates every call against the
# schema it declares, so this skill states the version its documented call shapes need. 0.4.0
# declared orbit_knowledge_read { id } as required and had no symbol argument, which rejected the
# { symbol } and { section } shapes taught below.
requires:
  orbit: ">=0.4.1"
---

# Orbit Framework Skill

Orbit is a NestJS-style backend framework for Bun. Concept mapping:
`@nestjs/common` route/DI decorators (`Controller`, `Get`, `Post`, `Module`, `Injectable`, `Inject`)
and the exception classes → `@galaxy-stack/orbit-core`;
parameter/method decorators (`Body`, `Param`, `Query`, `Headers`, `Req`, `HttpCode`, `UsePipes`,
`UseGuards`, `UseInterceptors`, `UseFilters`, `Catch`), pipes metadata and guards/interceptors/interfaces → `@galaxy-stack/orbit-common`;
`class-validator` DTOs → Zod + `ZodValidationPipe` (core) / `orbit-validation`; `@nestjs/graphql` → `orbit-graphql`;
`@nestjs/microservices` → `orbit-microservices` + transport packages; `@nestjs/swagger` → `orbit-swagger`
(its mapped-type helpers → `orbit-mapped-types`); `@nestjs/cqrs` → `orbit-cqrs`; Bull → `orbit-queue`;
EventEmitter2 → `orbit-event-bus`; API versioning and `setGlobalPrefix` have no Nest dependency — versioning is
built into orbit-core 0.3.2+ and there is no global prefix.

This file is the always-on rulebook: the rules that are **not derivable from a declaration** and the
routing to everything that is. It is deliberately short. The API inventory, the wiring recipes and the
traps live in the companion MCP server (`@galaxy-stack/orbit-mcp`) and are fetched on demand.

## Ground truth

1. `orbit_knowledge_topics` lists every topic; `orbit_knowledge_read` takes `{ id }`,
   `{ id, section }`, `{ section }` or `{ symbol }`. The `api-surface` topic is **generated from the
   installed declarations** — it carries every export of every `@galaxy-stack/orbit-*` package with its
   real signature, interface members and class methods, one section per package.
2. Never open `node_modules/**/*.d.ts` to re-derive a signature the generated surface already has,
   and never read the package READMEs — they contradict their own types (see the `pitfalls` topic).
3. If a symbol or signature is genuinely missing, say so in the final report as a knowledge gap instead of
   silently re-deriving it. The gap is the bug.

## Where the detail lives

| Need | Call |
|---|---|
| What a package exports, with signatures | `{ id: "api-surface", section: "orbit-core" }` (one section per package) |
| One symbol only | `{ symbol: "ThrottlerGuard" }` — names the package and shows the declaration |
| Which versions this project installs vs the ones the surface was generated from | `orbit_environment` (one call, no `package.json` reading) |
| A verified wiring recipe | `orbit_recipe { task: "throttle-per-route" \| "migrations" \| "database-wiring" \| "security-baseline" \| "filters" \| "middleware" \| "zod-validation" \| "graphql" \| "microservices" }` |
| Request pipeline contracts | `{ section: "pipeline" }` (guards, pipes, interceptors, filters) |
| Application surface, CORS, static files, middleware | `{ section: "application" }` / `{ section: "middleware" }` |
| Database install, wiring, migrations | `{ section: "database" }` / `{ section: "install" }` / `{ section: "migrations" }` |
| Patterns: module, controller, DI, GraphQL, validation, testing, microservices | topics `module-pattern`, `controller-pattern`, `di-pattern`, `graphql-pattern`, `validation-pattern`, `testing-pattern`, `microservices-pattern`, `package-map` |
| API versioning (`enableVersioning`, `@Version`, URI/HEADER/MEDIA/CUSTOM) | topic `versioning-pattern` or `{ section: "versioning" }` |
| CQRS: commands, queries, events, `@Saga()` + `ofType()` | topic `cqrs-pattern`, `{ section: "sagas" }`, or `orbit_recipe { task: "cqrs" \| "saga" }` |
| Compression (buffered / `stream: true`) | topic `compression-pattern` or `orbit_recipe { task: "compression" \| "streaming-compression" }` |
| Mapped DTOs (`PartialType`, `PickType`, `OmitType`, `IntersectionType`) | topic `mapped-types-pattern` or `orbit_recipe { task: "mapped-types" }` |
| Strict module boundaries (`strictModuleBoundaries`, `ModuleBoundaryError`) | `{ section: "application" }` / topic `module-pattern` |
| Runtime traps and version-specific bugs | topic `pitfalls` |
| Names that do NOT exist (stop searching) | topic `absent` |
| Security hardening checklist | topic `security-checklist` |

Section aliases (`throttler`, `database`, `security`, `migrations`, `versions`,
`exports` …) resolve across topics, so `{ section: "throttler" }` works with or without an `id`.

Example calls: `orbit_knowledge_read { id: "api-surface", section: "orbit-core" }`,
`orbit_recipe { task: "throttle-per-route" }`, `orbit_knowledge_read { symbol: "ThrottlerGuard" }`.

## Project rules

1. Runtime is Bun. Use `bun`, not `node`/`npm`/`pnpm`: `bun install`, `bun test`,
   `bun run dev` (a developer server for a human, never a verification step).
2. Entry point: `OrbitFactory.create(AppModule)` then `app.listen(3000)`.
3. Every feature is a `@Module({ controllers, providers, exports })` class; providers are
   `@Injectable()` classes injected through the constructor.
4. Validate every external input with a Zod schema through a pipe; see `{ section: "zod-validation" }`.
5. `orbit new` installs no database layer. Pick a shape deliberately (orbit-database + Drizzle, or
   `bun:sqlite` + Drizzle behind your own provider) and say which in the report.
6. Prefixing belongs to the controller path (`@Controller('api/v1/members')`); Orbit has no
   `app.setGlobalPrefix()`.

## Rules a declaration will not tell you

- **Import sources.** Route decorators (Controller, Get, Post, Put, Patch, Delete, Module,
  Injectable, Inject, Optional, Scope, OrbitFactory) and the pipe classes ValidationPipe /
  ZodValidationPipe come from `orbit-core`. Parameter and method decorators (Body, Param, Query,
  Headers, Req, Res, HttpCode, UsePipes, UseGuards, UseInterceptors, Catch, UseFilters), the
  exception classes and `NotFoundException` come from `orbit-common`. On **orbit-core 0.3.0**
  those decorators are re-exported from `orbit-core` too (either import works); on 0.2.4 and
  earlier importing them from core throws `Export named 'Body' not found`, so importing from
  `orbit-common` is the portable choice. On 0.3.0 `@Global()`, `APP_GUARD/APP_PIPE/APP_INTERCEPTOR/APP_FILTER`,
  `@Redirect/@Render/@Header` and `createParamDecorator` also live in `orbit-core`.
- **Validation:** put `@UsePipes(new ZodValidationPipe(schema, 'body'))` at method level, or on
  0.3.0+ pass an inline pipe: `@Body(undefined, new ZodValidationPipe(schema))` /
  `@Param('id', new ZodValidationPipe(idSchema))`. Never write `@Body(new ZodValidationPipe(schema))`
  — the first argument is the field selector, so the pipe object becomes a field name and validation
  is silently skipped (measured). A method-level pipe runs for every argument, so scope it with
  `'body'` (or check `metadata.type === 'body'`) when the handler also takes `@Param` /
  `@Query` strings.
- **On orbit-core ≤ 0.2.3, `@HttpCode(n)` masks failure statuses** (the build did
  `status: httpCode || response.status`, so a rejected body still answered 201). **Fixed in 0.2.4**
  (and still fixed in 0.3.0): `status = response.status >= 400 ? response.status : httpCode || response.status`.
  Confirm the installed version with `orbit_environment`. Details: topic `pitfalls`.
- **Filters, @Catch and getResponse() on 0.3.0.** On orbit-core 0.3.0 `@Catch(T1, T2)` matches via
  `instanceof` and non-matching filters are skipped; an empty `@Catch()` or no `@Catch` is a catch-all.
  On 0.2.4 and earlier `@Catch` metadata was ignored — every attached filter ran for every
  exception. A filter returning `undefined` falls through to the next matching filter and the
  built-in `HttpException` mapping; any other return value becomes the response (`Response` verbatim,
  other values JSON). `context.getResponse()` is an `OrbitResponse` controller on 0.3.0
  (`status/header/setHeader/json/send/end/redirect`), so headers set there reach the response, but it
  was `null` on 0.2.4 — write `context.getResponse()?.header?.(...)` to run on both. One shared
  `ExecutionContext`/`ArgumentsHost` contract exists on 0.3.0 (`getArgs/getArgByIndex/getType/switchToHttp`
  work); type the second filter parameter `any` and use `getRequest()` / `getResponse()` /
  `getHandler()` / `getClass()`. Keep `@Catch()` + `instanceof` + `return undefined` — it works on
  both versions. Confirm the installed version with `orbit_environment`.
- **Global enhancers exist on 0.3.0** (they did not on 0.2.4): `app.useGlobalGuards/Pipes/Interceptors/Filters`
  and the `APP_GUARD` / `APP_PIPE` / `APP_INTERCEPTOR` / `APP_FILTER` provider tokens. Order:
  `APP_*` providers, then `useGlobal*()`, then controller, then method. On 0.2.4 and earlier
  decorate a shared abstract base controller — class-level decorators are inherited through the
  prototype chain.
- **Request scope is per-request on 0.3.0+.** Inside one HTTP request a `Scope.REQUEST` provider and
  `@Inject(REQUEST)` resolve to the same instance across the controller and its injected services
  (fresh per request); `Scope.TRANSIENT` is fresh per injection; outside a request `resolve()`
  creates a fresh instance per call. On 0.2.4 and earlier there was no per-request store. Also on
  0.3.0+: `@Global()` modules are visible transitively, an unregistered `@Injectable()` class is
  auto-registered on first resolution, and `@Optional()` resolves a missing provider to `undefined`.
  **On 0.3.1:** a provider or controller that injects `REQUEST` is automatically request-scoped (no
  `@Injectable({ scope: Scope.REQUEST })` needed); `useExisting` aliases inherit the target's effective
  scope; `container.getEffectiveScope(token)` is public; and `OrbitFactory.create` registers the
  `OrbitApplication` in the container so non-HTTP handlers can read `app.useGlobal*()` enhancers.
- **Throttling on orbit-throttler 0.1.12 (0.1.11 notes kept for older installs):** `ThrottlerModule.forRoot({ ttl, limit })`
  is `global: true` and already provides `ThrottlerGuard`. `ThrottlerException` extends
  `HttpException` (status 429), so the pipeline maps it with no filter; on 0.1.10 it extended `Error`
  and a 429 filter was mandatory. A filter is optional — if you add one, keep `@Catch()` + `instanceof
  ThrottlerException` + `return undefined`. `@Throttle(limit, ttl)` — limit first, `ttl` in
  seconds. The default tracker reads Web `Headers` and the first `x-forwarded-for` IP (then
  `x-real-ip`), so per-IP buckets work; on 0.1.10 pass
  `getTracker: (req) => req.headers?.get?.('x-forwarded-for') || req.ip || 'unknown'`.
  **On 0.1.12+:** named tiers `throttlers: [{ name, limit, ttl }]` (entries need both `limit` and `ttl`),
  `@Throttle({ short: { limit, ttl } })`, `@SkipThrottle({ short: true })`, `keyGenerator(context, suffix?)`,
  function-valued `limit`/`ttl`, and per-tier headers `X-RateLimit-Limit-<tier>` /
  `X-RateLimit-Remaining-<tier>` / `X-RateLimit-Reset-<tier>` / `Retry-After-<tier>` (plus standard
  `Retry-After` on rejection). `ThrottlerException.throttler` names the rejecting tier and
  `errorMessage(context, retryAfter, detail)` receives `{ throttler, limit, ttl, key, tracker, totalHits, timeToExpire, retryAfter }`.
  These did not exist on 0.1.11 and earlier.
- **Database wiring on orbit-core 0.3.2 + orbit-database 0.1.13:** `DatabaseModule.forRoot(...)` +
  `DatabaseModule.forFeature([Entity], new Map([[Entity, table]]))` +
  `constructor(@InjectRepository(Entity) private readonly repo: Repository<Entity>)` works end to end;
  `getRepositoryToken(Entity)` returns the `REPOSITORY_<Entity>` token for explicit `@Inject`.
  `@InjectRepository` on a property only records reflection metadata (no injection) and
  `forFeature(entities, tableMapping)` requires a `Map`. `drizzle-orm` is a required peer dep.
  **On orbit-core <= 0.3.1 / orbit-database <= 0.1.12** the scanner cached dynamic modules by their
  `.module` class, so only the first `DatabaseModule` compiled (`No provider found for
  REPOSITORY_<Entity>`; two `forFeature()` calls dropped both; `@InjectRepository` was metadata-only).
  There, register repositories explicitly with a `useFactory` provider over `DATA_SOURCE` or construct
  `new DrizzleRepository(ds.getDrizzle(), table, Entity)` (recipes topic, `database` section).
- **Strict module boundaries are opt-in on orbit-core 0.3.2+.** The default container is flat (one
  instance per token, imports/exports are metadata). `OrbitFactory.create(AppModule, {
  strictModuleBoundaries: true })` fails fast at bootstrap with a `ModuleBoundaryError` listing every
  provider/controller/module dependency that is not declared locally, exported by its imports (or
  re-exported), provided by a global module, a framework token (`REQUEST`, `Container`, `APP_*`) or
  `@Optional()`. Dynamic modules from one class (`DatabaseModule.forRoot()` + `forFeature()`, repeated
  `forFeature()`) each compile independently on 0.3.2+; on 0.3.1 and earlier only the first compiled.
- **API versioning is opt-in on orbit-core 0.3.2+.** Without `app.enableVersioning()`, routes
  decorated with `@Version()` / `@Controller({ version })` are not registered at all (plain 404s).
  No args = URI versioning with prefix `v` (`/v1/users`); header/media/custom need
  `VersioningType` from `@galaxy-stack/orbit-core`. `VERSION_NEUTRAL` routes stay at the base path
  and answer any version; an unknown version is 404 (never a fallback). There is still no
  `app.setGlobalPrefix()` — put the prefix in `@Controller('api/users')`. Full table: topic
  `versioning-pattern`.
- **CQRS on orbit-cqrs 0.2.0:** `CqrsModule.forRoot()` (global; plain `[CqrsModule]` loses
  `forRoot` options), handlers/sagas as providers or in `forRoot({ handlers, sagas })`.
  `CommandBus.execute` / `QueryBus.execute` return a Promise; `EventBus` is an RxJS Observable and
  `@Saga()` methods return `events$.pipe(ofType(Event), map(e => new Command(...)))` — commands
  emitted by sagas run asynchronously after `publish()` resolves. Saga hosts must be singletons
  (`UnsupportedSagaScopeException` otherwise); a non-Observable return is `InvalidSagaException`.
  Listeners on `UnhandledExceptionBus` receive the `Error` itself. See topic `cqrs-pattern`.
- **Compression on orbit-compression 0.2.0:** `app.use(createCompressionMiddleware({ threshold }))`
  buffers and sets `Content-Length`; add `stream: true` to pipe through zlib for large or
  unknown-length bodies (chunked, no `Content-Length`). Register after CORS/security middleware.
- **Mapped DTOs live in `@galaxy-stack/orbit-mapped-types`, not orbit-swagger or orbit-graphql:**
  `PartialType`, `PickType`, `OmitType`, `IntersectionType` (variadic like NestJS 11 plus the array
  form). No class-validator helpers (`applyIsOptionalDecorator`, `inheritValidationMetadata`).
- **Live integration suites are opt-in.** Database: `ORBIT_TEST_LIVE_DB=1` (or explicit
  `ORBIT_TEST_PG_URL` / `ORBIT_TEST_MYSQL_URL` / `ORBIT_TEST_MONGO_URL` / `ORBIT_TEST_LIBSQL_URL`;
  SQLite/LibSQL local always run). Redis cache/throttler: `ORBIT_TEST_REDIS_URL` (default
  `redis://127.0.0.1:6379/15`, `ORBIT_TEST_REDIS=0` to skip). Without reachable services they skip
  cleanly; the default test run stays hermetic.
- **Close what you open.** Any script or probe that boots the app or opens the database must close the
  handle (`app.close()`, `server.close()`, `sqlite.close()`) and call `process.exit()`, or the command
  waits until its timeout.
- **Do not run `bunx @galaxy-stack/orbit-cli@latest`.** `bunx` re-resolves from the registry on
  every call and stalls for minutes. The `orbit` and `nebula` binaries are already on `PATH`.
- **The scaffold tools return text.** `orbit_scaffold_module` / `orbit_scaffold_graphql` never write
  files, and the module scaffold wires no database on purpose.

## Security baseline

- **Built-in secure headers are on by default** (`OrbitFactory.create(AppModule, { security })`):
  `X-Frame-Options: SAMEORIGIN`, HSTS, `X-Content-Type-Options: nosniff`, Referrer-Policy, COOP, CORP,
  `X-Permitted-Cross-Domain-Policies`, `X-DNS-Prefetch-Control`. Pass `security: { frameguard: 'DENY' }`
  or `security: false` to change them (`frameguard` here is the string `'DENY' | 'SAMEORIGIN' | false`).
- **`SecurityModule.forRoot({ helmet: {}, csrf: { ignoreMethods: ['GET', 'HEAD'] } })` wires no
  middleware** — it only registers providers, and in orbit-security 0.1.11 `HelmetMiddleware` /
  `CsrfMiddleware` still take `(req, res, next)` while the core pipeline calls `(request, next)` and
  expects a `Response`, so mounting them answers 500. `helmet`/`csrf` take options or `false`, never
  `true`. For extra headers or CSRF tokens, write a 2-arg middleware and mount it through `app.use` or
  `consumer.apply(...)`.
- **Rate limiting:** app-wide `rateLimit({ windowMs, maxRequests }).createMiddleware()` via `app.use`;
  per-route `ThrottlerModule` + `ThrottlerGuard` + `@Throttle(limit, ttl)` (see above).
- **JWT auth on orbit-auth 0.1.11:** `AuthModule.forRoot({ jwt: { secret } })` and
  `@UseGuards(AuthGuard)` (or the DI-provided `JwtAuthGuard` — both are exported; there is no
  `LocalAuthGuard`). A custom `extractToken` is optional on 0.1.11: the default reads Web `Request`
  headers, so `Authorization: Bearer <token>` works out of the box (on 0.1.10 pass
  `extractToken: (req) => req.headers?.get?.('authorization')?.split(' ')[1] ?? null`). On 0.1.11
  `UnauthorizedException` / `ForbiddenException` extend `HttpException`, so 401/403 need no filter (on
  0.1.10 they extended `Error` and needed a filter). `@Public()` and `@Roles('admin')` work;
  `@CurrentUser()` resolves `request.user` on 0.1.11 (inert on 0.1.10). `jose` is a required peer dep.
- **GraphQL on orbit-graphql 0.1.17 (0.1.16 notes kept for older installs):** `GraphQLModule.forRoot(...)`
  builds the schema but does **not** mount HTTP — resolve `GraphQLHandler` from `app.getContainer()`
  and forward `/graphql` with `app.use(...)`. Resolvers listed in `forRoot({ resolvers: [...] })`
  are registered as providers, so constructor DI works on 0.1.16+ (0.1.15 and earlier constructed with
  `new` — keep `= new Service()` defaults if a resolver may be constructed outside DI). `@ResolveField` is
  wired on 0.1.16+ for fields declared with `@Field()` on the object type (its args do not enter the schema);
  `@Field()` reads `design:type` (string/Number->Float/Boolean/Date->DateTime) but arrays need an explicit
  `() => [String]`; bare `@InputType()` keeps the class name and `@InputType('CreateX')` exposes
  `CreateX` (no `Input` suffix) on 0.1.16+, while 0.1.15 appended `Input` to both; the exported
  `ID`/`Int`/`Float` symbols work on 0.1.16+ (0.1.15 crashed — use `'ID'`/`'Int'`/`'Float'` literals
  only for <= 0.1.15). Use `createDataLoader(batchFn)` for loaders. Production: introspection and playground
  off, `security: { maxDepth: 10, maxComplexity: 1000, maxAliases: 30 }` (a default introspection query exceeds
  1000 — raise `maxComplexity` if you introspect).
  **On 0.1.17 guards and interceptors are executed for every resolver field** (queries, mutations,
  `@ResolveField`, subscriptions, raw `graphql()`/`subscribe()`): `APP_GUARD`/`APP_INTERCEPTOR`,
  `app.useGlobalGuards()`/`useGlobalInterceptors()` (needs orbit-core >= 0.3.1), module `guards`/`interceptors`,
  class then method `@UseGuards()`/`@UseInterceptors()`. Auth (`@Public()`/`@Roles()`/`@CurrentUser()`)
  and `@Throttle()`/`@SkipThrottle()` work unchanged on resolvers; Orbit parameter decorators (`@Req`,
  `@Res()`, `@Headers`, `@Ip`, `@HostParam`, `@Session`, `createParamDecorator`) resolve on
  resolvers; guard/interceptor `HttpException` errors become GraphQL `extensions` ({ `code`, `statusCode`,
  `retryAfter`, `throttler` }); HTTP status stays 200 and root non-null fields bubble to `data: null`.
  Request-scoped resolvers need orbit-core >= 0.3.1 and a controller mount or `runWithRequestScope`.
  WebSocket `onConnect` and raw `graphql()` must supply a `request` in the context for auth guards.
- **Sanitizers:** `sanitizeHtml()`, `stripHtml()`, `escapeHtml()`, `sanitizeString()`, `sanitizeObject()`
  and the pipes `SanitizationPipe`, `XssPipe`, `SqlInjectionPipe` from `orbit-security` (there is no
  `Sanitizer` export).
- Never log secrets; keep JWT secrets in environment variables.
- Full checklist: topic `security-checklist`. Wiring details: `orbit_recipe { task: "security-baseline" }`.

## Verification checklist (run before declaring done)

1. `orbit_environment` shows the installed `@galaxy-stack/orbit-*` versions and whether they match the
   generated surface; note any delta in the report.
2. A dev server is not verification evidence. Boot with `OrbitFactory.create(AppModule, { port: 0 })`,
   `await app.listen(0)`, and `fetch('http://127.0.0.1:' + app.port + ...)` inside the test/probe process
   (`OrbitApplication` has no `handle()`). Start detached processes only when a running server is
   explicitly required, probe with a bounded `curl` loop, and stop them before final validation. This
   catalog has **no** `manage_session` / preview / browser tool — do not spend turns searching for one.
3. Mutating routes have validation and auth; rate limiting where it matters.
4. GraphQL modules have security limits and a mounted `GraphQLHandler`; no secrets in source.
5. Close every server/database handle and `process.exit()` in scripts.

## Companion MCP server

`@galaxy-stack/orbit-mcp` (stdio). Every project on this stack should have it connected:

```json
{ "mcpServers": { "orbit": { "command": "npx", "args": ["-y", "@galaxy-stack/orbit-mcp"] } } }
```
