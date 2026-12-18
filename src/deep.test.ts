import { describe, test, expect, afterAll } from 'bun:test';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PassThrough } from 'node:stream';
import { handleRequest, serveStdio, isEntryPoint, PROTOCOL_VERSION, SERVER_INFO } from './server';
import { TOOLS, executeTool } from './tools';
import { KNOWLEDGE, TOPIC_ALIASES, RECIPE_TASKS, findSection, getKnowledge, sectionsOf, sectionAliases } from './knowledge';
import { API_SURFACE_PACKAGES, API_SURFACE_CONTENT, API_SURFACE_SYMBOLS } from './generated/api-surface';

const dirs: string[] = [];
afterAll(() => {
  for (const dir of dirs) rmSync(dir, { recursive: true, force: true });
});
function tmp(): string {
  const dir = mkdtempSync(join(tmpdir(), 'orbit-mcp-deep-'));
  dirs.push(dir);
  return dir;
}

const call = (name: string, args: Record<string, unknown> = {}) => executeTool(name, args).content[0].text;

describe('knowledge base routing integrity', () => {
  test('every recipe task points at an existing topic and section', () => {
    for (const [task, target] of Object.entries(RECIPE_TASKS)) {
      const entry = getKnowledge(target.topic);
      expect({ task, found: entry !== undefined }).toEqual({ task, found: true });
      expect({ task, section: findSection(entry!, target.section)?.id }).not.toEqual({ task, section: undefined });
    }
  });

  test('every cross-topic alias points at an existing topic and section', () => {
    for (const [alias, target] of Object.entries(TOPIC_ALIASES)) {
      const entry = getKnowledge(target.topic);
      expect({ alias, found: entry !== undefined }).toEqual({ alias, found: true });
      expect({ alias, section: findSection(entry!, target.section)?.id }).not.toEqual({ alias, section: undefined });
    }
  });

  test('each generated package has an api-surface section and a surface package entry', () => {
    const surface = getKnowledge('api-surface')!;
    const ids = sectionsOf(surface).map(section => section.id);
    for (const pkg of API_SURFACE_PACKAGES) {
      expect(ids).toContain(pkg.name);
      expect(API_SURFACE_CONTENT).toContain('### ' + pkg.name);
    }
    expect(ids).toContain('export-surface');
    expect(ids).toContain('compiled-against');
  });

  test('generated surface symbols, packages and content stay consistent', () => {
    // Guard against a hand-edited api-surface.ts: regenerate with scripts/generate-api-surface.mjs.
    expect(API_SURFACE_CONTENT.length).toBeGreaterThan(10000);
    expect(Object.keys(API_SURFACE_SYMBOLS).length).toBeGreaterThan(100);
    for (const [symbol, pkg] of Object.entries(API_SURFACE_SYMBOLS)) {
      expect(API_SURFACE_CONTENT).toContain(symbol);
      expect(API_SURFACE_PACKAGES.map(entry => entry.name)).toContain(pkg);
    }
  });

  test('every knowledge entry has a unique id, a summary, and non-empty content', () => {
    const ids = KNOWLEDGE.map(entry => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const entry of KNOWLEDGE) {
      expect(entry.summary.length).toBeGreaterThan(10);
      expect(entry.content.length).toBeGreaterThan(40);
    }
  });

  test('sectionsOf keeps preamble text and splits on ### headings only', () => {
    const entry = { id: 'demo', title: 'Demo', summary: '', content: 'Intro line\n\n### First part\nbody one\n\n### Second part\nbody two\n' };
    const sections = sectionsOf(entry);
    expect(sections.map(section => section.id)).toEqual(['demo', 'first-part', 'second-part']);
    expect(sections[0].body).toBe('Intro line');
    expect(sections[1].body).toBe('body one');
  });

  test('findSection resolves exact ids, prefixes and aliases, and rejects unknown names', () => {
    const entry = getKnowledge('recipes')!;
    expect(findSection(entry, 'throttler')?.title).toContain('Rate limiting');
    expect(findSection(entry, 'rate-limiting')?.title).toContain('Rate limiting');
    expect(findSection(entry, 'does-not-exist')).toBeUndefined();
    expect(sectionAliases()).toContain('throttler');
    expect(sectionAliases()).toContain('orbit-core');
  });
});

describe('wave-4 knowledge: versioning, CQRS, compression, mapped types (12-package surface)', () => {
  test('the versioning topic covers every strategy, default, and NestJS gap', () => {
    const entry = getKnowledge('versioning-pattern');
    expect(entry).toBeDefined();
    for (const needle of [
      'app.enableVersioning()',
      "@Controller({ path: 'users', version: '1' })",
      "@Version('1')",
      'VERSION_NEUTRAL',
      'VersioningType',
      'defaultVersion',
      'prefix',
      'X-API-Version',
      'application/json; version=1',
      'extractor',
      'setGlobalPrefix',
      'getVersioningManager',
      '/v1/users',
    ]) {
      expect({ needle, found: entry!.content.includes(needle) }).toEqual({ needle, found: true });
    }
    expect(entry!.summary).toContain('0.3.2');
    // Versioned routes must not be described as registered without enableVersioning.
    expect(entry!.content).toContain('opt-in');
  });

  test('the CQRS topic documents sagas, ofType, Observable EventBus and saga constraints', () => {
    const entry = getKnowledge('cqrs-pattern')!;
    expect(entry).toBeDefined();
    for (const needle of [
      'CqrsModule.forRoot()',
      '@Saga()',
      'ofType(',
      'registerSagas',
      'registerSaga',
      'UnsupportedSagaScopeException',
      'InvalidSagaException',
      'UnhandledExceptionBus',
      'EventBus extends ObservableBus',
      'AggregateRoot',
      'EventPublisher',
      'commandId',
      'Promise',
      'providers',
      '0.2.0',
    ]) {
      expect({ needle, found: entry.content.includes(needle) }).toEqual({ needle, found: true });
    }
    // The documented discovery requirement is the measured one: providers or explicit options.
    expect(entry.content).toContain('MUST be registered as providers');
  });

  test('the compression topic documents buffered and streaming behaviour with measured sizes', () => {
    const entry = getKnowledge('compression-pattern')!;
    for (const needle of ['stream: true', 'createCompressionMiddleware', 'CompressionMiddleware', 'Content-Length', 'chunked', 'threshold', 'Vary: Accept-Encoding', '29 compressed bytes', '20,011-byte']) {
      expect({ needle, found: entry.content.includes(needle) }).toEqual({ needle, found: true });
    }
  });

  test('the mapped-types topic documents variadic and array IntersectionType and missing validators', () => {
    const entry = getKnowledge('mapped-types-pattern')!;
    for (const needle of [
      'IntersectionType(CreateUserDto, RoleDto)',
      'IntersectionType([CreateUserDto, RoleDto])',
      'inheritInitializers',
      'skipNullProperties',
      'applyIsOptionalDecorator',
      'DeepPartialType',
      '@galaxy-stack/orbit-mapped-types',
    ]) {
      expect({ needle, found: entry.content.includes(needle) }).toEqual({ needle, found: true });
    }
  });

  test('the recipes topic wires versioning/CQRS/compression/mapped types and the application surface lists versioning methods', () => {
    const recipes = getKnowledge('recipes')!;
    expect(recipes.content).toContain('enableVersioning(options?)');
    expect(recipes.content).toContain('getVersioningManager()');
    const section = sectionsOf(recipes).find(s => s.id === 'versioning-cqrs-compression-and-mapped-types-quick-wiring');
    expect(section).toBeDefined();
    expect(section!.body).toContain('CqrsModule.forRoot()');
    expect(section!.body).toContain('stream: true');
    expect(section!.body).toContain('@galaxy-stack/orbit-mapped-types');
    expect(recipes.content).toContain('orbit-core@0.3.2');
  });

  test('the index carries 12 package sections and the new symbols are resolvable', () => {
    expect(API_SURFACE_PACKAGES.length).toBe(12);
    expect(API_SURFACE_PACKAGES.map(pkg => pkg.name)).toEqual(expect.arrayContaining(['orbit-cqrs', 'orbit-compression', 'orbit-mapped-types']));
    for (const symbol of ['OrbitApplication', 'VersioningType', 'VERSION_NEUTRAL', 'Saga', 'ofType', 'IntersectionType', 'createCompressionMiddleware']) {
      const out = call('orbit_knowledge_read', { symbol });
      expect({ symbol, ok: out.includes('Package: @galaxy-stack/') }).toEqual({ symbol, ok: true });
    }
    for (const section of ['orbit-cqrs', 'orbit-compression', 'orbit-mapped-types']) {
      const out = call('orbit_knowledge_read', { id: 'api-surface', section });
      expect({ section, ok: out.includes('@galaxy-stack/' + section) }).toEqual({ section, ok: true });
    }
  });

  test('new capability aliases and recipe tasks route to real sections', () => {
    for (const alias of ['versioning', 'api-versioning', 'cqrs', 'saga', 'sagas', 'compression', 'mapped-types']) {
      const out = call('orbit_knowledge_read', { section: alias });
      expect({ alias, ok: !out.startsWith('Unknown') }).toEqual({ alias, ok: true });
    }
    expect(call('orbit_knowledge_read', { section: 'versioning' })).toContain('API versioning');
    expect(call('orbit_knowledge_read', { section: 'sagas' })).toContain('@Saga()');
    expect(call('orbit_recipe', { task: 'streaming-compression' })).toContain('stream: true');
    expect(call('orbit_knowledge_read', { section: 'compression' })).toContain('buffered default');
    expect(call('orbit_knowledge_read', { section: 'mapped-types' })).toContain('IntersectionType');
    for (const task of ['versioning', 'cqrs', 'saga', 'compression', 'mapped-types']) {
      const out = call('orbit_recipe', { task });
      expect({ task, ok: out.includes('Recipe for') || out.includes('Closest recipe') }).toEqual({ task, ok: true });
    }
  });

  test('the absent topic states versioning exists while setGlobalPrefix does not, and lists the CQRS gaps', () => {
    const absent = getKnowledge('absent')!.content;
    expect(absent).toContain('app.enableVersioning');
    expect(absent).toContain('Still absent: `app.setGlobalPrefix()`');
    expect(absent).toContain('InvalidEventsHandlerException');
    expect(absent).toContain('AsyncContext');
    expect(absent).not.toContain('not in the generated 9-package surface');
  });
});

describe('wave-3 knowledge corrections (core 0.3.2 / database 0.1.13)', () => {
  test('the database cache trap is documented as fixed, not as a live trap', () => {
    const pitfalls = getKnowledge('pitfalls')!;
    const dbSection = sectionsOf(pitfalls).find(section => section.title.startsWith('DatabaseModule dynamic modules'));
    expect(dbSection).toBeDefined();
    expect(dbSection!.title).toContain('collided through core 0.3.1');
    expect(dbSection!.title).toContain('fixed in core 0.3.2 + database 0.1.13');
    expect(dbSection!.body).toContain('@InjectRepository(Entity)');
    expect(dbSection!.body).not.toContain('still true on orbit-core 0.3.0');
  });

  test('database-pattern documents forRoot + forFeature + @InjectRepository as the working shape', () => {
    const db = getKnowledge('database-pattern')!;
    expect(db.summary).toContain('0.1.13');
    expect(db.content).toContain('@InjectRepository(Entity)');
    expect(db.content).toContain('forRoot') ;
    expect(db.content).toContain('getRepositoryToken');
    expect(db.content).not.toContain('do NOT combine');
    expect(db.content).not.toContain('is metadata-only; the core container ignores it');
  });

  test('recipes database wiring teaches forRoot + forFeature on 0.1.13', () => {
    const recipes = getKnowledge('recipes')!;
    const section = sectionsOf(recipes).find(s => s.id === 'installing-and-wiring-the-database-layer')!;
    expect(section.body).toContain('DatabaseModule.forFeature([Member]');
    expect(section.body).toContain('@InjectRepository(Member)');
    expect(section.body).toContain('0.3.2');
    expect(section.body).not.toContain('do NOT use \`forFeature\`');
  });

  test('strict module boundaries and dynamic-module identity are documented', () => {
    const recipes = getKnowledge('recipes')!;
    const boundary = sectionsOf(recipes).find(s => s.id === 'module-boundaries-and-dynamic-modules-orbit-core-0-3-2');
    expect(boundary).toBeDefined();
    expect(boundary!.body).toContain('strictModuleBoundaries: true');
    expect(boundary!.body).toContain('ModuleBoundaryError');
    expect(boundary!.body).toContain('validateModuleBoundaries');
    expect(getKnowledge('module-pattern')!.content).toContain('strictModuleBoundaries');
  });

  test('opt-in live suites are documented with their env vars', () => {
    const testing = getKnowledge('testing-pattern')!;
    expect(testing.content).toContain('ORBIT_TEST_LIVE_DB=1');
    expect(testing.content).toContain('ORBIT_TEST_REDIS_URL');
    expect(testing.content).toContain('33 pass / 298 assertions');
  });

  test('package-map covers the wave-3 packages', () => {
    const map = getKnowledge('package-map')!.content;
    expect(map).toContain('orbit-cqrs');
    expect(map).toContain('orbit-compression');
    expect(map).toContain('orbit-mapped-types');
  });
});

describe('orbit_knowledge_read edge cases', () => {
  test('section-only read resolves a generated package alias', () => {
    const out = call('orbit_knowledge_read', { section: 'orbit-core' });
    expect(out).toContain('# API surface');
    expect(out).toContain('OrbitFactory');
  });

  test('section-only read falls back to topics outside the alias table', () => {
    const out = call('orbit_knowledge_read', { section: 'validation-with-zod' });
    expect(out).toContain('Validation');
  });

  test('unknown section-only read lists aliases and topics', () => {
    const out = call('orbit_knowledge_read', { section: 'zzz-nope' });
    expect(out).toContain('Unknown section');
    expect(out).toContain('Topics:');
  });

  test('an unknown topic reports the list hint', () => {
    const out = call('orbit_knowledge_read', { id: 'not-a-topic' });
    expect(out).toContain('Unknown topic');
    expect(out).toContain('orbit_knowledge_topics');
  });

  test('a section that belongs to another topic is routed with a note', () => {
    const out = call('orbit_knowledge_read', { id: 'pitfalls', section: 'security' });
    expect(out).toContain('is not a section of "pitfalls"');
    expect(out).toContain('routed to topic "recipes"');
  });

  test('prefix matching finds a pitfall section by its first word', () => {
    const out = call('orbit_knowledge_read', { id: 'pitfalls', section: 'throttler' });
    expect(out).toContain('ThrottlerGuard needs DI');
    expect(out).not.toContain('routed to topic');
  });

  test('a cross-topic alias resolves from any topic', () => {
    const out = call('orbit_knowledge_read', { id: 'pitfalls', section: 'orbit-core' });
    expect(out).toContain('routed to topic "api-surface"');
    expect(out).toContain('OrbitFactory');
  });

  test('symbol lookup returns the declaration line for a re-exported exception', () => {
    const out = call('orbit_knowledge_read', { symbol: 'NotFoundException' });
    expect(out).toContain('Package: @galaxy-stack/');
    expect(out).toContain('NotFoundException');
  });

  test('a single-section topic read appends no section index', () => {
    const out = call('orbit_knowledge_read', { id: 'controller-pattern' });
    expect(out).toContain('# Controller and route decorators');
    expect(out).not.toContain('Sections (re-read only what you need');
  });

  test('multi-section topic read advertises its section ids', () => {
    const out = call('orbit_knowledge_read', { id: 'recipes' });
    expect(out).toContain('Sections (re-read only what you need');
    expect(out).toContain('rate-limiting-and-throttling');
  });

  test('whitespace-only args behave like an empty call', () => {
    const out = call('orbit_knowledge_read', { id: '   ', section: '  ', symbol: '  ' });
    expect(out).toContain('Pass { id }');
  });
});

describe('orbit_knowledge_topics', () => {
  test('lists all topics with summaries and section index for multi-section topics', () => {
    const out = call('orbit_knowledge_topics');
    for (const entry of KNOWLEDGE) expect(out).toContain('- **' + entry.id + '**');
    expect(out).toContain('sections:');
    expect(out).toContain('orbit-core');
  });
});

describe('orbit_recipe edge cases', () => {
  test('an empty task lists known tasks', () => {
    expect(call('orbit_recipe', { task: '   ' })).toContain('Known tasks:');
  });

  test('a multi-word phrase picks the best matching task and reports fuzzy match', () => {
    const out = call('orbit_recipe', { task: 'throttle a route' });
    expect(out).toContain('Closest recipe');
    expect(out).toContain('ThrottlerModule.forRoot');
  });

  test('every known task returns a non-empty recipe', () => {
    for (const task of Object.keys(RECIPE_TASKS)) {
      const out = call('orbit_recipe', { task });
      expect(out.length).toBeGreaterThan(100);
      expect(out).not.toContain('No recipe');
    }
  });
});

describe('orbit_environment edge cases', () => {
  test('detects a version delta when installed versions differ from the surface', () => {
    const root = tmp();
    const scope = join(root, 'node_modules', '@galaxy-stack');
    mkdirSync(join(scope, 'orbit-core'), { recursive: true });
    writeFileSync(join(scope, 'orbit-core', 'package.json'), JSON.stringify({ version: '0.0.1' }));
    mkdirSync(join(scope, 'orbit-unknown'), { recursive: true });
    writeFileSync(join(scope, 'orbit-unknown', 'package.json'), JSON.stringify({ version: '1.2.3' }));
    mkdirSync(join(scope, 'orbit-broken'), { recursive: true });
    writeFileSync(join(scope, 'orbit-broken', 'package.json'), '{not json');

    const out = call('orbit_environment', { projectRoot: root });
    const coreSurface = API_SURFACE_PACKAGES.find(pkg => pkg.name === 'orbit-core')!.version;
    expect(out).toContain(`orbit-core@0.0.1 — surface was generated from ${coreSurface}`);
    expect(out).toContain('orbit-unknown@1.2.3 — not part of the generated surface');
    expect(out).toContain('orbit-broken@unreadable package.json');
    expect(out).toContain('Version delta (1/1)');
    expect(out).toContain('Not installed here:');
  });

  test('reports all compared packages matching and ignores non-orbit packages', () => {
    const root = tmp();
    const scope = join(root, 'node_modules', '@galaxy-stack');
    for (const pkg of API_SURFACE_PACKAGES) {
      mkdirSync(join(scope, pkg.name), { recursive: true });
      writeFileSync(join(scope, pkg.name, 'package.json'), JSON.stringify({ version: pkg.version }));
    }
    mkdirSync(join(scope, 'some-other-package'), { recursive: true });
    writeFileSync(join(scope, 'some-other-package', 'package.json'), JSON.stringify({ version: '9.9.9' }));

    const out = call('orbit_environment', { projectRoot: root });
    expect(out).toContain(`All ${API_SURFACE_PACKAGES.length} compared packages match the generated surface.`);
    expect(out).not.toContain('some-other-package');
    expect(out).not.toContain('Version delta');
  });

  test('an install with no orbit packages at all reports the total delta', () => {
    const root = tmp();
    mkdirSync(join(root, 'node_modules', '@galaxy-stack', 'unrelated'), { recursive: true });
    const out = call('orbit_environment', { projectRoot: root });
    expect(out).toContain('no @galaxy-stack packages found');
    expect(out).toContain('the delta is total');
  });
});

describe('orbit_scaffold_module edge cases', () => {
  test('PascalCase normalization handles camelCase, snake_case and spaces', () => {
    expect(call('orbit_scaffold_module', { name: 'shoppingCart' })).toContain('ShoppingCartModule');
    expect(call('orbit_scaffold_module', { name: 'order_item' })).toContain('OrderItemModule');
    expect(call('orbit_scaffold_module', { name: 'user profile' })).toContain('UserProfileModule');
  });

  test('defaults to the feature name when name is missing', () => {
    expect(call('orbit_scaffold_module', {})).toContain('FeatureModule');
  });

  test('empty or punctuation-only names fall back to a valid class name', () => {
    const out = call('orbit_scaffold_module', { name: '---' });
    expect(out).toContain('FeatureModule');
    expect(out).toContain('@Controller(\'feature\')');
  });

  test('withTests emits both service and controller test files wired to real exports', () => {
    const out = call('orbit_scaffold_module', { name: 'invoice', withTests: true });
    expect(out).toContain('invoice.service.test.ts');
    expect(out).toContain('invoice.controller.test.ts');
    expect(out).toContain('new InvoiceController(new InvoiceService())');
    expect(out).toContain("import { InvoiceController, CreateInvoiceSchema } from './invoice.controller';");
    expect(out).toContain("import { InvoiceService } from './invoice.service';");
    expect(out).toContain("CreateInvoiceSchema.safeParse({ name: '' }).success");
  });

  test('module wires controller, service and exports the service', () => {
    const out = call('orbit_scaffold_module', { name: 'invoice' });
    expect(out).toContain('controllers: [InvoiceController]');
    expect(out).toContain('providers: [InvoiceService]');
    expect(out).toContain('exports: [InvoiceService]');
    expect(out).toContain("import { Module } from '@galaxy-stack/orbit-core';");
  });
});

describe('orbit_scaffold_graphql edge cases', () => {
  test('generates definite-assignment fields so strict tsc passes', () => {
    const out = call('orbit_scaffold_graphql', { name: 'product' });
    expect(out).toContain('id!: string;');
    expect(out).toContain('name!: string;');
    expect(out).not.toMatch(/\n\s+id: string;/);
  });

  test('resolver constructor defaults the service so new Resolver() works', () => {
    const out = call('orbit_scaffold_graphql', { name: 'product' });
    expect(out).toContain('constructor(private readonly service: ProductService = new ProductService()) {}');
    expect(out).toContain('resolvers: [ProductResolver]');
  });

  test('withLoaders includes the query label method and the commented loaders config', () => {
    const out = call('orbit_scaffold_graphql', { name: 'product-item', withLoaders: true });
    expect(out).toContain('productItemLabel');
    expect(out).toContain('labelLoader');
    expect(out).toContain('loaders: {');
  });

  test('without loaders omits loader imports and config', () => {
    const out = call('orbit_scaffold_graphql', { name: 'product' });
    expect(out).not.toContain('DataLoader');
    expect(out).not.toContain('withLoaders');
  });

  test('camelCase and kebab-case names normalize consistently', () => {
    const out = call('orbit_scaffold_graphql', { name: 'productItem' });
    expect(out).toContain('ProductItemResolver');
    expect(out).toContain('// src/product-item/product-item.resolver.ts');
    expect(out).toContain('listProductItem()');
  });
});

describe('orbit_security_review edge cases', () => {
  test('reports critical secret logging and no duplicate hardcoded-secret finding', () => {
    const out = call('orbit_security_review', { context: 'rest', code: "console.log('password', password); const password = 'supersecretvalue'; SecurityModule; Throttle;" });
    expect(out).toContain('[CRITICAL] Potential secret logging');
    expect(out).toContain('[CRITICAL] Hardcoded secret');
  });

  test('ignores hardcoded-secret heuristic when the value is read from process.env', () => {
    const out = call('orbit_security_review', { context: 'rest', code: "const password = process.env.PASSWORD; SecurityModule; @Get() list() { return []; }" });
    expect(out).not.toContain('Hardcoded secret');
  });

  test('graphql context skips REST findings even for @Post handlers', () => {
    const out = call('orbit_security_review', { context: 'graphql', code: "@Post() save() {} GraphQLModule.forRoot({ security: { maxDepth: 10 } })" });
    expect(out).not.toContain('Mutation endpoints lack input validation');
    expect(out).not.toContain('No header security configuration');
  });

  test('rest context skips GraphQL findings', () => {
    const out = call('orbit_security_review', { context: 'rest', code: "GraphQLModule.forRoot({ introspection: true }) @Get() list() { return []; } SecurityModule;" });
    expect(out).not.toContain('introspection: true hardcoded');
  });

  test('flags GraphQL mutations without an auth guard', () => {
    const out = call('orbit_security_review', { context: 'graphql', code: "@Resolver() class R { @Mutation(() => X) create() {} } GraphQLModule.forRoot({ security: { maxDepth: 10 } })" });
    expect(out).toContain('GraphQL mutation/subscription without an auth guard');
  });

  test('sanitized HTML sinks are not flagged', () => {
    const out = call('orbit_security_review', { context: 'rest', code: "element.innerHTML = sanitizeHtml(userInput); SecurityModule;" });
    expect(out).not.toContain('Unsanitized HTML');
  });

  test('missing header security is reported unless configured', () => {
    const out = call('orbit_security_review', { context: 'rest', code: "@Get() list() { return []; }" });
    expect(out).toContain('No header security configuration detected');
  });

  test('empty code still reports the missing header security configuration', () => {
    const out = call('orbit_security_review', { context: 'both', code: '' });
    expect(out).toContain('No header security configuration detected');
    expect(out).not.toContain('input validation');
  });

  test('a configured surface with no issues passes the checklist', () => {
    const out = call('orbit_security_review', { context: 'both', code: "@Get() list() { return []; } SecurityModule.forRoot({ helmet: {}, csrf: {} })" });
    expect(out).toContain('No security findings detected by the checklist.');
  });

  test('subscription without an auth guard is flagged too', () => {
    const out = call('orbit_security_review', { context: 'graphql', code: "@Resolver() class R { @Subscription(() => X) events() {} } GraphQLModule.forRoot({ security: { maxDepth: 10 } })" });
    expect(out).toContain('GraphQL mutation/subscription without an auth guard');
  });

  test('graphql-only surface does not report missing header security', () => {
    const out = call('orbit_security_review', { code: "@Resolver() class R { @Query(() => String) hello() { return 'hi'; } } GraphQLModule.forRoot({ security: { maxDepth: 10 } })" });
    expect(out).not.toContain('No header security configuration');
  });
});

describe('JSON-RPC protocol edge cases', () => {
  test('prompts/get rejects missing required arguments with -32602', () => {
    const res = handleRequest({ jsonrpc: '2.0', id: 90, method: 'prompts/get', params: { name: 'build_orbit_feature', arguments: {} } });
    expect(res.error.code).toBe(-32602);
    expect(res.error.message).toContain('feature');
    const empty = handleRequest({ jsonrpc: '2.0', id: 91, method: 'prompts/get', params: { name: 'harden_graphql_api', arguments: { code: '   ' } } });
    expect(empty.error.code).toBe(-32602);
  });

  test('prompts/get renders optional storage argument and nest migration prompt', () => {
    const withStorage = handleRequest({ jsonrpc: '2.0', id: 92, method: 'prompts/get', params: { name: 'build_orbit_feature', arguments: { feature: 'orders', storage: 'sqlite' } } });
    expect(withStorage.result.messages[0].content.text).toContain('using sqlite storage');
    const migrate = handleRequest({ jsonrpc: '2.0', id: 93, method: 'prompts/get', params: { name: 'migrate_from_nestjs', arguments: { nest_code: 'NestFactory.create' } } });
    expect(migrate.result.messages[0].content.text).toContain('orbit-queue');
  });

  test('tools/call unknown tool returns an isError result instead of throwing', () => {
    const res = handleRequest({ jsonrpc: '2.0', id: 94, method: 'tools/call', params: { name: 'nope', arguments: {} } });
    expect(res.result.isError).toBe(true);
    expect(res.result.content[0].text).toContain('Unknown tool');
  });

  test('tools/call without arguments defaults to an empty object', () => {
    const res = handleRequest({ jsonrpc: '2.0', id: 95, method: 'tools/call', params: { name: 'orbit_knowledge_topics' } });
    expect(res.result.content[0].text).toContain('api-surface');
  });

  test('tools/call wraps an unexpected exception into a tool error result', () => {
    // Force executeTool to fail by passing a getter that throws on an expected property.
    const args = {};
    Object.defineProperty(args, 'id', { get() { throw new Error('boom'); } });
    const res = handleRequest({ jsonrpc: '2.0', id: 96, method: 'tools/call', params: { name: 'orbit_knowledge_read', arguments: args } });
    expect(res.result.isError).toBe(true);
    expect(res.result.content[0].text).toContain('Tool error: boom');
  });

  test('resources/read without a uri reports an unknown resource', () => {
    const res = handleRequest({ jsonrpc: '2.0', id: 97, method: 'resources/read', params: {} });
    expect(res.error.code).toBe(-32602);
    expect(res.error.message).toContain('Unknown resource');
  });

  test('prompts/get without a name reports an unknown prompt', () => {
    const res = handleRequest({ jsonrpc: '2.0', id: 98, method: 'prompts/get', params: {} });
    expect(res.error.code).toBe(-32602);
    expect(res.error.message).toContain('Unknown prompt');
  });

  test('tools/call with a missing name hits the unknown-tool branch', () => {
    const res = handleRequest({ jsonrpc: '2.0', id: 99, method: 'tools/call', params: {} });
    expect(res.result.isError).toBe(true);
    expect(res.result.content[0].text).toContain('Unknown tool');
  });

  test('requests without an id receive a null id instead of crashing', () => {
    const res = handleRequest({ jsonrpc: '2.0', method: 'ping' });
    expect(res.id).toBeNull();
    expect(res.result).toEqual({});
  });
});

describe('serveStdio transport', () => {
  async function run(input: string, chunks?: string[]): Promise<any[]> {
    const stdin = new PassThrough();
    const stdout = new PassThrough();
    const outputs: string[] = [];
    stdout.on('data', (chunk) => outputs.push(chunk.toString('utf8')));
    const done = serveStdio(stdin as any, stdout as any);
    if (chunks) {
      for (const chunk of chunks) stdin.write(chunk);
    } else {
      stdin.write(input);
    }
    stdin.end();
    await done;
    return outputs.join('').split('\n').filter(line => line.trim().length > 0).map(line => JSON.parse(line));
  }

  test('answers multiple newline-delimited requests in order', async () => {
    const responses = await run(
      JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize' }) + '\n' +
      JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'ping' }) + '\n',
    );
    expect(responses.map(r => r.id)).toEqual([1, 2]);
    expect(responses[0].result.protocolVersion).toBe(PROTOCOL_VERSION);
  });

  test('skips notifications without an id and blank lines', async () => {
    const responses = await run(
      '\n' +
      JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n' +
      '   \n' +
      JSON.stringify({ jsonrpc: '2.0', id: 3, method: 'ping' }) + '\n',
    );
    expect(responses).toHaveLength(1);
    expect(responses[0].id).toBe(3);
  });

  test('returns parse error for malformed JSON and -32600 for invalid request shape', async () => {
    const responses = await run('{not json}\n' + JSON.stringify({ id: 4, method: 'ping' }) + '\n' + 'null\n');
    expect(responses[0].error.code).toBe(-32700);
    expect(responses[1].error.code).toBe(-32600);
    expect(responses[2].error.code).toBe(-32600);
  });

  test('handles a final request without a trailing newline when stdin closes', async () => {
    const responses = await run(JSON.stringify({ jsonrpc: '2.0', id: 5, method: 'ping' }));
    expect(responses).toHaveLength(1);
    expect(responses[0].id).toBe(5);
  });

  test('reassembles requests split across chunks and handles multi-byte UTF-8', async () => {
    const payload = JSON.stringify({ jsonrpc: '2.0', id: 6, method: 'prompts/get', params: { name: 'build_orbit_feature', arguments: { feature: 'đơn hàng' } } }) + '\n';
    const bytes = Buffer.from(payload, 'utf8');
    const splitAt = Math.floor(bytes.length / 2);
    const stdin = new PassThrough();
    const stdout = new PassThrough();
    const outputs: string[] = [];
    stdout.on('data', (chunk) => outputs.push(chunk.toString('utf8')));
    const done = serveStdio(stdin as any, stdout as any);
    stdin.write(bytes.subarray(0, splitAt));
    stdin.write(bytes.subarray(splitAt));
    stdin.end();
    await done;
    const responses = outputs.join('').split('\n').filter(Boolean).map(line => JSON.parse(line));
    expect(responses).toHaveLength(1);
    expect(responses[0].result.messages[0].content.text).toContain('đơn hàng');
  });

  test('server info advertises the package version', () => {
    const pkg = JSON.parse(readFileSync(join(import.meta.dir, '..', 'package.json'), 'utf8'));
    expect(SERVER_INFO.version).toBe(pkg.version);
    expect(SERVER_INFO.name).toBe('@galaxy-stack/orbit-mcp');
  });

  test('isEntryPoint honours import.meta.main when the runtime provides it', () => {
    expect(isEntryPoint('/anything', 'file:///anything', true)).toBe(true);
    expect(isEntryPoint('/anything', 'file:///anything', false)).toBe(false);
  });

  test('isEntryPoint falls back to argv path comparison on Node versions without import.meta.main', () => {
    const self = join(import.meta.dir, 'server.ts');
    const url = 'file://' + self;
    expect(isEntryPoint(self, url, null)).toBe(true);
    expect(isEntryPoint(undefined, url, null)).toBe(false);
    expect(isEntryPoint('/definitely/not/this/file', url, null)).toBe(false);
  });

  test('every tool has a title annotation and an object schema', () => {
    for (const tool of TOOLS) {
      expect(tool.annotations?.title).toBeTruthy();
      expect(tool.inputSchema.type).toBe('object');
      expect(Object.keys(tool.inputSchema.properties).length).toBeGreaterThanOrEqual(0);
    }
  });
});
