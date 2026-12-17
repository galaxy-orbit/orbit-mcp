---
'@galaxy-stack/orbit-mcp': patch
---

- Knowledge base, skill (v1.4.0) and prompts reconciled with the 2026-12 wave-2 packages:
  - `orbit-graphql@0.1.17`: guards and interceptors execute for every resolver field (queries, mutations, `@ResolveField`, subscriptions, raw `graphql()`/`subscribe()`), GraphQL `ExecutionContext`, error `extensions` mapping (401/403/404/429/418, `retryAfter`, `throttler`), Orbit parameter decorators on resolvers (`@Req`, `@Res`, `@Headers`, `@Ip`, `@HostParam`, `@Session`, `createParamDecorator`, `@CurrentUser`), request-scoped resolvers via controller mount or `runWithRequestScope`, and the new enhancer exports.
  - `orbit-throttler@0.1.12`: named/multiple tiers (`throttlers: [...]`), per-tier `@Throttle({ short: ... })` / `@SkipThrottle({ short: true })`, function-valued `limit`/`ttl`, `keyGenerator`, per-tier `X-RateLimit-*-<tier>` headers and `ThrottlerException.throttler`; the old "README-only shape" claim is corrected.
  - `orbit-core@0.3.1`: `REQUEST` injection auto-scopes, `useExisting` inherits effective scope, public `getEffectiveScope`, and `OrbitApplication` registered in the container for non-HTTP handlers.
  - `orbit-database@0.1.12`: opt-in live PostgreSQL/MySQL/MongoDB/LibSQL tests and driver notes.
- Regenerate the API surface from the published 9-package set (`orbit-core@0.3.1`, `orbit-throttler@0.1.12`, `orbit-database@0.1.12`, `orbit-graphql@0.1.17`, 49,235 chars / 573 symbols).
- `orbit_scaffold_graphql` emits a guard-wiring note for 0.1.17, and `orbit_security_review` explains that resolver `@UseGuards()` is executed from 0.1.17 while older versions required in-resolver checks.
- Refresh the slim `orbit-mcp.mcpb` bundle for 0.4.3.
