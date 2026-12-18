# Changelog

## 0.4.4

### Patch Changes

- 57e276a: - **API surface expanded from 9 to 12 packages** — the generated topic now also covers `orbit-cqrs@0.2.0`, `orbit-compression@0.2.0` and `orbit-mapped-types@0.2.0` (56,647 chars / 667 symbols, generated from the published declarations). Dev-dependencies refreshed to `orbit-core@0.3.2`, `orbit-common@0.2.1`, `orbit-database@0.1.13` plus the three new packages.
  - **New knowledge topics (probe-verified against the published tarballs):**
    - `versioning-pattern` — opt-in API versioning on orbit-core 0.3.2+: `app.enableVersioning()`, `@Controller({ version })` / `@Version()`, `VERSION_NEUTRAL`, URI/HEADER/MEDIA_TYPE/CUSTOM strategies, `defaultVersion`, `prefix: false`, media-type key forms, extractor errors, `getRoutes()` path semantics, standalone `VersioningManager`, and the remaining NestJS gaps (`setGlobalPrefix()`, host filtering, `app.get()`).
    - `cqrs-pattern` — `CqrsModule.forRoot()`, handlers as providers (or `forRoot({ handlers })`), Promise-returning `CommandBus`/`QueryBus`, `EventBus` as an RxJS Observable with `ofType()`, `@Saga()` discovery/registration/timing/errors, `UnsupportedSagaScopeException`, `InvalidSagaException`, `UnhandledExceptionBus` error semantics, discriminators (`commandId`), `AggregateRoot`/`EventPublisher`, and the NestJS API gaps (`Command`/`Query` classes, `AsyncContext`, `Publishable`, `WithAggregateRoot`, `InvalidEventsHandlerException`).
    - `compression-pattern` — `createCompressionMiddleware`/`CompressionMiddleware`/`compression`, options and defaults, buffered (Content-Length) vs `stream: true` (chunked) behaviour with measured wire sizes, helpers (`parseAcceptEncoding`, `selectEncoding`, `isCompressibleContentType`).
    - `mapped-types-pattern` — variadic and array `IntersectionType`, options (`decorator`, `inheritInitializers`, `skipNullProperties`), metadata inheritance, and the missing class-validator helpers / `DeepPartialType`.
  - **Updated knowledge:** `recipes` now wires versioning/CQRS/compression/mapped types (application surface lists `enableVersioning`, `getVersioningManager`, `getVersioningOptions`), `package-map` covers the 12 packaged surfaces, `absent` and `pitfalls` state that versioning exists while `setGlobalPrefix()` does not, `security-checklist` and `di-pattern` refreshed to core 0.3.2, new section/recipe aliases (`versioning`, `api-versioning`, `cqrs`, `saga`, `sagas`, `compression`, `streaming-compression`, `mapped-types`, `dto-mapping`).
  - **Skill v1.5.0** — concept mapping for `@nestjs/swagger` mapped types, `@nestjs/cqrs`, versioning and `setGlobalPrefix`; routing table for the four new topics; rules for opt-in versioning, CQRS wiring/saga semantics, compression modes and mapped-types import path. `migrate_from_nestjs` and `build_orbit_feature` prompts updated accordingly; README "Verified against" lists the 12-package set.
  - Refresh the slim `orbit-mcp.mcpb` bundle for 0.4.4.

## 0.4.3

### Patch Changes

- ab4df45: - Knowledge base, skill (v1.4.0) and prompts reconciled with the 2026-12 wave-2 packages:
  - `orbit-graphql@0.1.17`: guards and interceptors execute for every resolver field (queries, mutations, `@ResolveField`, subscriptions, raw `graphql()`/`subscribe()`), GraphQL `ExecutionContext`, error `extensions` mapping (401/403/404/429/418, `retryAfter`, `throttler`), Orbit parameter decorators on resolvers (`@Req`, `@Res`, `@Headers`, `@Ip`, `@HostParam`, `@Session`, `createParamDecorator`, `@CurrentUser`), request-scoped resolvers via controller mount or `runWithRequestScope`, and the new enhancer exports.
  - `orbit-throttler@0.1.12`: named/multiple tiers (`throttlers: [...]`), per-tier `@Throttle({ short: ... })` / `@SkipThrottle({ short: true })`, function-valued `limit`/`ttl`, `keyGenerator`, per-tier `X-RateLimit-*-<tier>` headers and `ThrottlerException.throttler`; the old "README-only shape" claim is corrected.
  - `orbit-core@0.3.1`: `REQUEST` injection auto-scopes, `useExisting` inherits effective scope, public `getEffectiveScope`, and `OrbitApplication` registered in the container for non-HTTP handlers.
  - `orbit-database@0.1.12`: opt-in live PostgreSQL/MySQL/MongoDB/LibSQL tests and driver notes.
  - Regenerate the API surface from the published 9-package set (`orbit-core@0.3.1`, `orbit-throttler@0.1.12`, `orbit-database@0.1.12`, `orbit-graphql@0.1.17`, 49,235 chars / 573 symbols).
  - `orbit_scaffold_graphql` emits a guard-wiring note for 0.1.17, and `orbit_security_review` explains that resolver `@UseGuards()` is executed from 0.1.17 while older versions required in-resolver checks.
  - Refresh the slim `orbit-mcp.mcpb` bundle for 0.4.3.

## 0.4.2

### Patch Changes

- 61d3922: - Knowledge base, skill, prompts and scaffold templates reconciled with the published wave-1 packages: `orbit-core@0.3.0` + `orbit-common@0.2.0` (global enhancers via `APP_*` / `useGlobal*`, per-request scope, `@Catch` matching via `instanceof`, `getResponse()` returning an `OrbitResponse` controller, decorators re-exported from core), `orbit-graphql@0.1.16` (resolver DI, `@ResolveField`, bare `@InputType()`, exported `ID`/`Int`/`Float` symbols, `design:type` inference), `orbit-auth@0.1.11` (`JwtAuthGuard`, default Web-header `extractToken`, `@CurrentUser`, HttpException-mapped 401/403), `orbit-throttler@0.1.11` (per-IP default tracker, `X-RateLimit-*` headers, `ThrottlerException extends HttpException`), `orbit-microservices@0.1.11` / `orbit-microservices-tcp@0.1.10`. Every claim is version-qualified ("on 0.3.0 / 0.2.4 and earlier") and the database `forRoot` + `forFeature` trap is documented as still present in 0.1.11.
  - `orbit_scaffold_graphql` now emits the 0.1.16 shape: `@Field(() => ID)` with the imported symbol, bare `@InputType()`, DI-registered resolvers (keeping the `= new Service()` default for direct construction) and an accurate `@ResolveField` note.
  - `orbit_security_review` advice updated for auth 0.1.11 / throttler 0.1.11 / core 0.3.0 and the remaining orbit-security 0.1.11 Helmet/Csrf middleware caveat.
  - `prompts/get` now rejects missing required prompt arguments with `-32602` instead of rendering an empty placeholder, and the stdio transport flushes a final request that arrives without a trailing newline, streams UTF-8 across chunk boundaries, and rejects non-object JSON with `-32600` instead of crashing on `null`.
  - Entry-point detection falls back to `process.argv[1]` when `import.meta.main` is unavailable (Node 18–22), matching the documented Node >= 18 support.
  - `orbit_environment` names the exact version delta between the install and the generated surface instead of leaving the agent to diff rows; `orbit_scaffold_module` normalizes camelCase/snake_case names, emits a controller test alongside the service test when `withTests` is set, and `orbit_scaffold_graphql` uses definite-assignment fields so strict `tsc` passes.
  - `orbit_security_review` flags GraphQL mutations/subscriptions without an auth guard, recognizes `sanitizeHtml`/`stripHtml`/`escapeHtml`/`SanitizationPipe`/`XssPipe` wrappers, and no longer reports missing header security for a GraphQL-only surface.
  - Remove the committed `node_modules/` (~2.9k files), `dist/` and `package-lock.json` from git; add `LICENSE` (MIT) and `tsconfig.build.json` so `build:types` stops emitting test declarations, and refresh `orbit-mcp.mcpb` for 0.4.2 (test files are excluded from the bundle, and the publish workflow rebuilds it right after `changeset version` so the served bundle carries the released version).

All notable changes to this package are documented here.
Releases are versioned with [Changesets](https://github.com/changesets/changesets).

## @galaxy-stack/orbit-mcp@0.4.0

- Repair literal `@@` placeholders that shipped in the generated `api-surface` preamble, the
  `pitfalls` and `absent` topics and the bundled `orbit-framework` skill; the release tooling had
  replaced its backtick placeholders in the wrong order. Wording unchanged.
- Track the released version in `package.json` again (the publish workflow versions the package in
  CI, so the repository had stayed at 0.2.0 while npm served 0.3.0).

## @galaxy-stack/orbit-mcp@0.3.0

_Released by CI from the pending changesets; the entry below was written for 0.3.1, which the same batch of changesets rolled into 0.4.0._

- Generate the `api-surface` topic from the declarations of the nine `@galaxy-stack/orbit-*`
  packages (487 symbols, one section per package) and commit it; the generator's `--check` mode plus
  a CI step fail the build when the committed surface drifts from the installed packages. Extending coverage to another package is one line in the generator.
- Add `orbit_environment` (installed versions next to the versions the surface was generated from)
  and `orbit_recipe` (one verified wiring recipe per task).
- `orbit_knowledge_read` gains `symbol` lookup and cross-topic alias routing.
- Add the `pitfalls` and `absent` topics; move the superseded hand-written export list into the
  generated topic and the wiring content into `recipes`.
- Rewrite the bundled `orbit-framework` skill as a rulebook + router (122 lines) that points at the
  knowledge instead of duplicating it.
- Tests: 39 unit tests and 23 stdio smoke assertions.

## @galaxy-stack/orbit-mcp@0.1.13

- `McpTool` declares the optional `annotations` field the tool definitions use;
  `tsc --emitDeclarationOnly` previously failed with TS2353 and emitted no types.
- `build:types` emits declarations into `dist/` and the publish workflow runs it,
  so npm ships `dist/index.d.ts`.
- Add smithery.yaml for Smithery registry publishing and expose a configSchema sample.

## @galaxy-stack/orbit-mcp@0.1.3

- Fix broken npm bin entry: rebuilt bundles could lose the Node shebang, so the
  shell tried to execute the bundle as a bash script and the MCP server exited
  before the handshake. `bun run build` now guarantees the shebang via banner
  plus a post-build guard (`scripts/fix-bin-shebang.mjs`).
- Sync server info version with the package version.

## @galaxy-stack/orbit-mcp@0.1.0

- Initial standalone release migrated from the Orbit monorepo.
