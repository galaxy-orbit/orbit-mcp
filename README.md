<div align="center">

# @galaxy-stack/orbit-mcp

**Model Context Protocol server for the Orbit framework**

Give AI coding agents first-class knowledge of Orbit: framework patterns, code scaffolding, and security review — through the [Model Context Protocol](https://modelcontextprotocol.io).

[![npm version](https://img.shields.io/npm/v/@galaxy-stack/orbit-mcp.svg)](https://www.npmjs.com/package/@galaxy-stack/orbit-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Runtime](https://img.shields.io/badge/runtime-Bun%20%7C%20Node%20%E2%89%A518-f9f1e1)](https://bun.sh)

</div>

## What it does

Orbit MCP turns any AI coding agent (Claude, Cursor, Codex, …) into an Orbit-aware collaborator. It exposes:

| Capability | Tools / Resources | Purpose |
|---|---|---|
| **Knowledge** | `orbit_knowledge_topics`, `orbit_knowledge_read`, `orbit://knowledge/*` | The **generated** export surface of every `@galaxy-stack/orbit-*` package (signatures, interface members, class methods), plus the patterns, the measured pitfalls and the names that do not exist |
| **Recipes** | `orbit_recipe` | One verified wiring recipe per task (throttle-per-route, database-wiring, migrations, security-baseline, filters, middleware, versioning, cqrs, saga, compression, mapped-types …) |
| **Environment** | `orbit_environment` | Installed `@galaxy-stack` versions next to the ones the surface was generated from — one call instead of reading `node_modules/**/package.json` |
| **Scaffolding** | `orbit_scaffold_module`, `orbit_scaffold_graphql` | Generate complete feature modules with validation, guards, and tests (module: service + controller tests including a Zod-schema rejection case; GraphQL: `@ObjectType`/`@InputType`, resolver with DI, `@ResolveField`/loader notes and guard wiring, aligned with `orbit-graphql@0.1.17`) |
| **Security review** | `orbit_security_review` | Static checklist against pasted code — missing validation, guards, rate limits, GraphQL limits, hardcoded secrets, unsanitized HTML |
| **Prompts** | `build_orbit_feature`, `harden_graphql_api`, `migrate_from_nestjs` | Ready-made task prompts for agents |

## Verified against

The generated export surface, the knowledge base, the recipes and the scaffold templates are
verified against the published package set: `orbit-core@0.3.2` + `orbit-common@0.2.1`,
`orbit-database@0.1.13`, `orbit-cqrs@0.2.0`, `orbit-compression@0.2.0`,
`orbit-mapped-types@0.2.0`, `orbit-graphql@0.1.17`, `orbit-security@0.1.11`,
`orbit-throttler@0.1.12`, `orbit-auth@0.1.11`, `orbit-validation@0.1.12`,
`orbit-microservices@0.1.11` and `orbit-microservices-tcp@0.1.10`. The generated API surface covers
all 12 indexed packages (core, common, database, security, throttler, graphql, validation,
microservices, swagger, cqrs, compression, mapped-types). Older behaviour (`orbit-core@0.2.4`,
`orbit-graphql@0.1.15`, `orbit-cqrs` before 0.2.0, …) is called out inline where it differs, and
`orbit_environment` reports the exact delta when the project installs a different version.

Wave-3 capabilities documented in this release (probe-verified against the published tarballs):
API versioning (`app.enableVersioning()`, `@Controller({ version })`/`@Version()`,
`VERSION_NEUTRAL`, URI/header/media/custom, `defaultVersion`, `prefix`), CQRS sagas
(`@Saga()` + `ofType()`, `registerSagas`, singleton hosts, `UnhandledExceptionBus` error
semantics), streaming compression (`stream: true`, chunked responses), opt-in
`strictModuleBoundaries`/`ModuleBoundaryError`, variadic `IntersectionType`, and
`@InjectRepository` + `DatabaseModule.forFeature` on core 0.3.2 / database 0.1.13.

## Quick start

Add to your agent's MCP config:

```json
{
  "mcpServers": {
    "orbit": {
      "command": "npx",
      "args": ["-y", "@galaxy-stack/orbit-mcp"]
    }
  }
}
```

`bunx @galaxy-stack/orbit-mcp` works too. Or run directly from a checkout:

```sh
bun run src/server.ts          # source, no build step
bun run build                  # writes dist/cli.js + dist/index.js
bun run build:types            # writes the .d.ts declarations into dist/
node dist/cli.js               # built binary (also: ./dist/cli.js with the executable bit)
```

`dist/` is a build artifact and is not committed, and the published npm package and the
`orbit-mcp.mcpb` bundle both ship a built `dist/cli.js` — so run `bun run build` before using a
`bin`/`main`/`exports` entry from a fresh checkout. This is a **stdio** server; there is no hosted
HTTP endpoint. The server has zero runtime dependencies and runs under Bun or Node >= 18 (on Node
18–22 the entry point is detected by comparing `process.argv[1]` with the module path, because
`import.meta.main` only became standard in Node 24.2).

## Example session

> **Agent:** List what you know about Orbit.
>
> `orbit_knowledge_topics` →
> `- module-pattern — Module pattern: Organize features into @Module classes…`
> `- security-checklist — Security checklist: Built-in secure headers, SecurityModule caveats, rate limiting…`
> `…`

> **Agent:** Review this controller for security issues.
>
> `orbit_security_review` with the pasted code →
> `1. [HIGH] Mutation endpoints lack input validation. Bind a Zod schema with @UsePipes(new ZodValidationPipe(schema)) …`
> `2. [HIGH] State-changing endpoint without an auth guard. Add @UseGuards(AuthGuard) …`
>
> The review flags the missing checks; the fix details point at `orbit_recipe` and the
> `pitfalls` / `security-checklist` topics rather than teaching APIs that do not exist.

## Companion skill

The [`skills/orbit-framework/SKILL.md`](skills/orbit-framework/SKILL.md) file is a
portable skill definition covering the same guidance for agents that prefer
skills over MCP. Copy it into your agent's skills directory or reference it in
your prompt.

## Protocol

Implements MCP `2025-03-26` over stdio (newline-delimited JSON-RPC 2.0):
`initialize`, `ping`, `tools/list`, `tools/call`, `resources/list`,
`resources/read`, `prompts/list`, `prompts/get`. Zero runtime dependencies —
runs under Bun or Node >= 18.

## Development

```sh
bun install
bun run typecheck
bun test src           # unit tests (bun test)
node scripts/smoke.mjs # end-to-end stdio smoke test against src/server.ts (spawns bun)
node scripts/generate-api-surface.mjs --check  # fail when the committed api-surface drifts
python3 scripts/refresh-bundle.py              # refresh orbit-mcp.mcpb from this checkout
```

The API surface (`src/generated/api-surface.ts`) is generated from the installed
`@galaxy-stack/orbit-*` packages; regenerate it with `bun run generate:surface` after installing
newer package versions and bump `package.json` accordingly. The `orbit-mcp.mcpb` bundle is a
snapshot of the working tree (including `dist/`) with the dependency tree stripped (`--slim`);
refresh it whenever source or the bundle version changes.

## Links

- Documentation: https://galaxy-orbit-framework.vercel.app
- Issues: https://github.com/galaxy-orbit/orbit-mcp/issues

## License

MIT
