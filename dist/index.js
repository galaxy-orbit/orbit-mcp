#!/usr/bin/env node
// @bun

// src/tools.ts
import { readdirSync, readFileSync } from "fs";
import { join } from "path";

// src/generated/api-surface.ts
var API_SURFACE_PACKAGES = Object.freeze([
  Object.freeze({ name: "orbit-core", version: "0.3.1" }),
  Object.freeze({ name: "orbit-common", version: "0.2.0" }),
  Object.freeze({ name: "orbit-database", version: "0.1.12" }),
  Object.freeze({ name: "orbit-security", version: "0.1.11" }),
  Object.freeze({ name: "orbit-throttler", version: "0.1.12" }),
  Object.freeze({ name: "orbit-graphql", version: "0.1.17" }),
  Object.freeze({ name: "orbit-validation", version: "0.1.12" }),
  Object.freeze({ name: "orbit-microservices", version: "0.1.11" }),
  Object.freeze({ name: "orbit-swagger", version: "0.1.12" })
]);
var API_SURFACE_SYMBOLS = Object.freeze({
  Abstract: "orbit-core",
  ActiveRequest: "orbit-core",
  All: "orbit-core",
  APP_ENHANCER_TOKENS: "orbit-core",
  APP_FILTER: "orbit-core",
  APP_GUARD: "orbit-core",
  APP_INTERCEPTOR: "orbit-core",
  APP_PIPE: "orbit-core",
  AppEnhancerProviders: "orbit-core",
  AppEnhancerToken: "orbit-core",
  AppEnhancerTokens: "orbit-core",
  applyTransforms: "orbit-core",
  ArgumentMetadata: "orbit-core",
  ArgumentsHost: "orbit-core",
  BadGatewayException: "orbit-core",
  BadRequestException: "orbit-core",
  BeforeApplicationShutdown: "orbit-core",
  Body: "orbit-core",
  BunFactory: "orbit-core",
  CACHE_MANAGER: "orbit-core",
  CallHandler: "orbit-core",
  CanActivate: "orbit-core",
  Catch: "orbit-core",
  circuitBreaker: "orbit-core",
  CircuitBreaker: "orbit-core",
  CircuitBreakerOptions: "orbit-core",
  circuitBreakerRegistry: "orbit-core",
  CircuitBreakerRegistry: "orbit-core",
  CircuitBreakerStats: "orbit-core",
  CircuitOpenError: "orbit-core",
  CircuitState: "orbit-core",
  CircuitTimeoutError: "orbit-core",
  ClassProvider: "orbit-core",
  ClusterManager: "orbit-core",
  ClusterMessage: "orbit-core",
  ClusterOptions: "orbit-core",
  CommonInjectable: "orbit-core",
  CommonNestModule: "orbit-core",
  CompiledModule: "orbit-core",
  CONFIG_OPTIONS: "orbit-core",
  ConfigFactory: "orbit-core",
  ConfigModule: "orbit-core",
  ConfigModuleOptions: "orbit-core",
  ConfigNamespace: "orbit-core",
  ConfigService: "orbit-core",
  CONFIGURATION_SERVICE_TOKEN: "orbit-core",
  CONFIGURATION_TOKEN: "orbit-core",
  ConflictException: "orbit-core",
  Container: "orbit-core",
  Controller: "orbit-core",
  ControllerOptions: "orbit-core",
  cors: "orbit-core",
  CorsMiddleware: "orbit-core",
  CorsOptions: "orbit-core",
  createGlobalEnhancerRegistry: "orbit-core",
  createParamDecorator: "orbit-core",
  createTimeoutHandler: "orbit-core",
  createZodDto: "orbit-core",
  DefaultValue: "orbit-core",
  DefaultValuePipe: "orbit-core",
  Delete: "orbit-core",
  DynamicModule: "orbit-core",
  emitRequestTelemetry: "orbit-core",
  ExceptionFilter: "orbit-core",
  ExecutionContext: "orbit-core",
  ExecutionContextImpl: "orbit-core",
  ExecutionPipeline: "orbit-core",
  ExistingProvider: "orbit-core",
  FactoryProvider: "orbit-core",
  FileInterceptor: "orbit-core",
  ForbiddenException: "orbit-core",
  forwardRef: "orbit-core",
  ForwardReference: "orbit-core",
  GalaxyApplication: "orbit-core",
  GalaxyFactory: "orbit-core",
  GalaxyInterceptor: "orbit-core",
  GalaxyMiddleware: "orbit-core",
  GatewayTimeoutException: "orbit-core",
  Get: "orbit-core",
  getCatchExceptions: "orbit-core",
  getFilters: "orbit-core",
  getGracefulShutdownManager: "orbit-core",
  getGuards: "orbit-core",
  getHeaders: "orbit-core",
  getHttpCode: "orbit-core",
  getInterceptors: "orbit-core",
  getMetadata: "orbit-core",
  getParamMetadata: "orbit-core",
  getPipes: "orbit-core",
  getProviderToken: "orbit-core",
  getRedirect: "orbit-core",
  getRender: "orbit-core",
  Global: "orbit-core",
  GlobalEnhancerInstances: "orbit-core",
  GlobalEnhancerRegistry: "orbit-core",
  GlobalEnhancerTokens: "orbit-core",
  GoneException: "orbit-core",
  gracefulShutdown: "orbit-core",
  GracefulShutdownManager: "orbit-core",
  GracefulShutdownOptions: "orbit-core",
  GUARDS_METADATA: "orbit-core",
  hasBeforeApplicationShutdown: "orbit-core",
  hasConfigureMethod: "orbit-core",
  hasOnApplicationBootstrap: "orbit-core",
  hasOnApplicationShutdown: "orbit-core",
  hasOnModuleDestroy: "orbit-core",
  hasOnModuleInit: "orbit-core",
  Head: "orbit-core",
  Header: "orbit-core",
  Headers: "orbit-core",
  HostParam: "orbit-core",
  HttpArgumentsHost: "orbit-core",
  HttpCode: "orbit-core",
  HttpException: "orbit-core",
  HttpMethod: "orbit-core",
  Inject: "orbit-core",
  Injectable: "orbit-core",
  InjectableOptions: "orbit-core",
  InjectionToken: "orbit-core",
  InternalServerErrorException: "orbit-core",
  Ip: "orbit-core",
  isAppEnhancerToken: "orbit-core",
  isClassProvider: "orbit-core",
  isExistingProvider: "orbit-core",
  isFactoryProvider: "orbit-core",
  isForwardReference: "orbit-core",
  isPrimaryProcess: "orbit-core",
  isValueProvider: "orbit-core",
  isWorkerProcess: "orbit-core",
  METADATA_KEYS: "orbit-core",
  MetadataKey: "orbit-core",
  MethodNotAllowedException: "orbit-core",
  Middleware: "orbit-core",
  MiddlewareClass: "orbit-core",
  MiddlewareConfigProxy: "orbit-core",
  MiddlewareConfigProxyImpl: "orbit-core",
  MiddlewareConfiguration: "orbit-core",
  MiddlewareConsumer: "orbit-core",
  MiddlewareConsumerImpl: "orbit-core",
  MiddlewareFunction: "orbit-core",
  MiddlewareRegistry: "orbit-core",
  Module: "orbit-core",
  ModuleCompiler: "orbit-core",
  ModuleImport: "orbit-core",
  ModuleMetadata: "orbit-core",
  ModuleScanner: "orbit-core",
  NestInterceptor: "orbit-core",
  NestMiddleware: "orbit-core",
  NestModule: "orbit-core",
  NotAcceptableException: "orbit-core",
  NotFoundException: "orbit-core",
  notifyReady: "orbit-core",
  NotImplementedException: "orbit-core",
  OnApplicationBootstrap: "orbit-core",
  OnApplicationShutdown: "orbit-core",
  OnModuleDestroy: "orbit-core",
  OnModuleInit: "orbit-core",
  onRequestTelemetry: "orbit-core",
  onShutdown: "orbit-core",
  Optional: "orbit-core",
  Options: "orbit-core",
  OrbitApplication: "orbit-core",
  OrbitApplicationOptions: "orbit-core",
  OrbitFactory: "orbit-core",
  OrbitInterceptor: "orbit-core",
  OrbitMiddleware: "orbit-core",
  OrbitResponse: "orbit-core",
  Param: "orbit-core",
  ParamDecoratorFactory: "orbit-core",
  ParamMetadata: "orbit-core",
  ParamPipe: "orbit-core",
  ParamType: "orbit-core",
  ParseArrayPipe: "orbit-core",
  ParseBoolPipe: "orbit-core",
  ParseEnumPipe: "orbit-core",
  ParseFloatPipe: "orbit-core",
  ParseIntPipe: "orbit-core",
  ParseUUIDPipe: "orbit-core",
  Patch: "orbit-core",
  PayloadTooLargeException: "orbit-core",
  PipeTransform: "orbit-core",
  Post: "orbit-core",
  Provider: "orbit-core",
  Put: "orbit-core",
  Query: "orbit-core",
  Redirect: "orbit-core",
  Reflector: "orbit-core",
  registerAs: "orbit-core",
  Render: "orbit-core",
  RenderHook: "orbit-core",
  Req: "orbit-core",
  Request: "orbit-core",
  REQUEST: "orbit-core",
  RequestHandler: "orbit-core",
  RequestHandlerOptions: "orbit-core",
  RequestMethod: "orbit-core",
  RequestTelemetry: "orbit-core",
  RequestTimeoutError: "orbit-core",
  Res: "orbit-core",
  ResolvedMiddleware: "orbit-core",
  Response: "orbit-core",
  RouteDefinition: "orbit-core",
  RouteExplorer: "orbit-core",
  RouteInfo: "orbit-core",
  RouteInfoOrController: "orbit-core",
  RouteParamMetadata: "orbit-core",
  RpcArgumentsHost: "orbit-core",
  Scope: "orbit-core",
  serveStatic: "orbit-core",
  ServiceUnavailableException: "orbit-core",
  Session: "orbit-core",
  SetMetadata: "orbit-core",
  StaticMiddleware: "orbit-core",
  StaticServeOptions: "orbit-core",
  timeout: "orbit-core",
  TimeoutMiddleware: "orbit-core",
  TimeoutOptions: "orbit-core",
  ToArray: "orbit-core",
  ToBoolean: "orbit-core",
  ToDate: "orbit-core",
  ToFloat: "orbit-core",
  ToInt: "orbit-core",
  ToLowerCase: "orbit-core",
  ToNumber: "orbit-core",
  ToUpperCase: "orbit-core",
  Transform: "orbit-core",
  Trim: "orbit-core",
  TrimPipe: "orbit-core",
  Type: "orbit-core",
  UnauthorizedException: "orbit-core",
  UnprocessableEntityException: "orbit-core",
  UnsupportedMediaTypeException: "orbit-core",
  UploadedFile: "orbit-core",
  UploadedFiles: "orbit-core",
  UseFilters: "orbit-core",
  UseGuards: "orbit-core",
  UseInterceptors: "orbit-core",
  UsePipes: "orbit-core",
  ValidationPipe: "orbit-core",
  ValidationPipeOptions: "orbit-core",
  ValidationScope: "orbit-core",
  ValueProvider: "orbit-core",
  Version: "orbit-core",
  VERSION_METADATA: "orbit-core",
  VERSION_NEUTRAL: "orbit-core",
  versioningManager: "orbit-core",
  VersioningManager: "orbit-core",
  VersioningOptions: "orbit-core",
  VersioningType: "orbit-core",
  VersionValue: "orbit-core",
  withCircuitBreaker: "orbit-core",
  WorkerInfo: "orbit-core",
  WsArgumentsHost: "orbit-core",
  ZodSchema: "orbit-core",
  ZodValidationPipe: "orbit-core",
  applySecureHeaderRecord: "orbit-common",
  buildSecureHeaders: "orbit-common",
  COMMON_METADATA_KEYS: "orbit-common",
  getRouteParamMetadata: "orbit-common",
  GuardClass: "orbit-common",
  HEADER_KEY: "orbit-common",
  HTTP_CODE_KEY: "orbit-common",
  REDIRECT_KEY: "orbit-common",
  RENDER_KEY: "orbit-common",
  SecureHeaderOptions: "orbit-common",
  TRANSFORM_METADATA: "orbit-common",
  TransformFn: "orbit-common",
  TransformOptions: "orbit-common",
  withSecureHeaders: "orbit-common",
  BaseRepository: "orbit-database",
  BunDataSource: "orbit-database",
  Column: "orbit-database",
  COLUMN_METADATA: "orbit-database",
  ColumnMetadata: "orbit-database",
  ColumnOptions: "orbit-database",
  createDataSource: "orbit-database",
  DATA_SOURCE: "orbit-database",
  DATABASE_OPTIONS: "orbit-database",
  DatabaseFeatureOptions: "orbit-database",
  DatabaseModule: "orbit-database",
  DatabaseModuleAsyncOptions: "orbit-database",
  DatabaseModuleOptions: "orbit-database",
  DataSource: "orbit-database",
  DrizzleRepository: "orbit-database",
  Entity: "orbit-database",
  ENTITY_METADATA: "orbit-database",
  EntityMetadata: "orbit-database",
  EntityOptions: "orbit-database",
  InjectRepository: "orbit-database",
  PoolOptions: "orbit-database",
  PRIMARY_KEY_METADATA: "orbit-database",
  PrimaryGeneratedColumn: "orbit-database",
  PrimaryKey: "orbit-database",
  Repository: "orbit-database",
  REPOSITORY_METADATA: "orbit-database",
  Transactional: "orbit-database",
  TRANSACTIONAL_METADATA: "orbit-database",
  TransactionOptions: "orbit-database",
  ApiKeyManager: "orbit-security",
  ApiKeyMetadata: "orbit-security",
  ApiKeyOptions: "orbit-security",
  ApiKeyRotationScheduler: "orbit-security",
  ApiKeyValidation: "orbit-security",
  ContentSecurityPolicyOptions: "orbit-security",
  createApiKeyManager: "orbit-security",
  CRYPTO_UTILS: "orbit-security",
  CryptoUtils: "orbit-security",
  CSRF_MIDDLEWARE: "orbit-security",
  CsrfCookieOptions: "orbit-security",
  CsrfException: "orbit-security",
  CsrfMiddleware: "orbit-security",
  CsrfOptions: "orbit-security",
  detectSqlInjection: "orbit-security",
  detectXss: "orbit-security",
  escapeHtml: "orbit-security",
  HashAlgorithm: "orbit-security",
  HELMET_MIDDLEWARE: "orbit-security",
  HelmetMiddleware: "orbit-security",
  HelmetOptions: "orbit-security",
  HstsOptions: "orbit-security",
  rateLimit: "orbit-security",
  RateLimitInfo: "orbit-security",
  RateLimitOptions: "orbit-security",
  ReferrerPolicy: "orbit-security",
  SanitizationPipe: "orbit-security",
  sanitizeHtml: "orbit-security",
  sanitizeObject: "orbit-security",
  SanitizerOptions: "orbit-security",
  sanitizeString: "orbit-security",
  SECURITY_MODULE_OPTIONS: "orbit-security",
  SecurityModule: "orbit-security",
  SecurityModuleOptions: "orbit-security",
  SlidingWindowRateLimiter: "orbit-security",
  SqlInjectionPipe: "orbit-security",
  stripHtml: "orbit-security",
  tokenBucket: "orbit-security",
  TokenBucketRateLimiter: "orbit-security",
  unescapeHtml: "orbit-security",
  XssPipe: "orbit-security",
  assertResolvableNumber: "orbit-throttler",
  DEFAULT_LIMIT: "orbit-throttler",
  DEFAULT_THROTTLER_NAME: "orbit-throttler",
  DEFAULT_TTL: "orbit-throttler",
  encodeRespCommand: "orbit-throttler",
  NormalizedThrottlerConfig: "orbit-throttler",
  normalizeThrottlerOptions: "orbit-throttler",
  ParsedRedisUrl: "orbit-throttler",
  parseRedisUrl: "orbit-throttler",
  resolveResolvableNumber: "orbit-throttler",
  RespParser: "orbit-throttler",
  RespValue: "orbit-throttler",
  SkipThrottle: "orbit-throttler",
  SkipThrottleOptions: "orbit-throttler",
  Throttle: "orbit-throttler",
  THROTTLE_METADATA: "orbit-throttler",
  THROTTLE_NAMED_METADATA: "orbit-throttler",
  THROTTLE_SKIP_METADATA: "orbit-throttler",
  THROTTLE_SKIP_NAMED_METADATA: "orbit-throttler",
  ThrottleNamedOptions: "orbit-throttler",
  ThrottleOptions: "orbit-throttler",
  THROTTLER_GUARD: "orbit-throttler",
  THROTTLER_OPTIONS: "orbit-throttler",
  THROTTLER_STORAGE: "orbit-throttler",
  ThrottlerAsyncOptions: "orbit-throttler",
  ThrottlerContext: "orbit-throttler",
  ThrottlerException: "orbit-throttler",
  ThrottlerGetTracker: "orbit-throttler",
  ThrottlerGuard: "orbit-throttler",
  ThrottlerKeyGenerator: "orbit-throttler",
  ThrottlerLimitDetail: "orbit-throttler",
  ThrottlerMemoryStorage: "orbit-throttler",
  ThrottlerModule: "orbit-throttler",
  ThrottlerModuleOptions: "orbit-throttler",
  ThrottlerOptions: "orbit-throttler",
  ThrottlerRedisOptions: "orbit-throttler",
  ThrottlerRedisStorage: "orbit-throttler",
  ThrottlerRequest: "orbit-throttler",
  ThrottlerResolvable: "orbit-throttler",
  ThrottlerSkipIf: "orbit-throttler",
  ThrottlerStorage: "orbit-throttler",
  ThrottlerStorageRecord: "orbit-throttler",
  aliasLimit: "orbit-graphql",
  applyCommonParameterDecorators: "orbit-graphql",
  Args: "orbit-graphql",
  ARGS_METADATA: "orbit-graphql",
  ARGS_TYPE_METADATA: "orbit-graphql",
  ArgsOptions: "orbit-graphql",
  ArgsType: "orbit-graphql",
  attachGraphQLRuntime: "orbit-graphql",
  blockIntrospection: "orbit-graphql",
  complexityLimit: "orbit-graphql",
  ComplexityOptions: "orbit-graphql",
  Context: "orbit-graphql",
  CONTEXT_METADATA: "orbit-graphql",
  createDataLoader: "orbit-graphql",
  createDataLoaderContext: "orbit-graphql",
  createGraphQLExecutionContext: "orbit-graphql",
  createSubscriptionServer: "orbit-graphql",
  DataLoader: "orbit-graphql",
  DATALOADER_METADATA: "orbit-graphql",
  DataLoaderConfig: "orbit-graphql",
  DataLoaderContext: "orbit-graphql",
  DataLoaderFactory: "orbit-graphql",
  DataLoaderOptions: "orbit-graphql",
  DEFAULT_GRAPHQL_SECURITY: "orbit-graphql",
  depthLimit: "orbit-graphql",
  enrichGraphQLError: "orbit-graphql",
  ENUM_METADATA: "orbit-graphql",
  Field: "orbit-graphql",
  FIELD_METADATA: "orbit-graphql",
  FieldMetadata: "orbit-graphql",
  FieldOptions: "orbit-graphql",
  Float: "orbit-graphql",
  getParamsMetadata: "orbit-graphql",
  getRegisteredGraphQLRuntime: "orbit-graphql",
  GRAPHQL_OPTIONS: "orbit-graphql",
  GRAPHQL_RUNTIME_KEY: "orbit-graphql",
  GRAPHQL_SCHEMA: "orbit-graphql",
  GraphQLDateTime: "orbit-graphql",
  GraphQLEnhancerConfig: "orbit-graphql",
  GraphQLEnhancerRuntime: "orbit-graphql",
  GraphQLEnhancerRuntimeOptions: "orbit-graphql",
  GraphQLExecutionContext: "orbit-graphql",
  GraphQLExecutionContextInput: "orbit-graphql",
  GraphQLHandler: "orbit-graphql",
  GraphQLModule: "orbit-graphql",
  GraphQLModuleAsyncOptions: "orbit-graphql",
  GraphQLModuleOptions: "orbit-graphql",
  GraphQLResolverInvoke: "orbit-graphql",
  GraphQLResolverRunInput: "orbit-graphql",
  GraphQLSecurityOptions: "orbit-graphql",
  graphQLStatusCodeToErrorCode: "orbit-graphql",
  GraphQLWebSocketServer: "orbit-graphql",
  ID: "orbit-graphql",
  Info: "orbit-graphql",
  INFO_METADATA: "orbit-graphql",
  INPUT_TYPE_METADATA: "orbit-graphql",
  InputType: "orbit-graphql",
  Int: "orbit-graphql",
  INTERFACE_TYPE_METADATA: "orbit-graphql",
  InterfaceType: "orbit-graphql",
  Loader: "orbit-graphql",
  Mutation: "orbit-graphql",
  MUTATION_METADATA: "orbit-graphql",
  MutationOptions: "orbit-graphql",
  normalizeGraphQLEnhancerError: "orbit-graphql",
  OBJECT_TYPE_METADATA: "orbit-graphql",
  ObjectType: "orbit-graphql",
  Parent: "orbit-graphql",
  PARENT_METADATA: "orbit-graphql",
  PubSub: "orbit-graphql",
  PubSubEngine: "orbit-graphql",
  QUERY_METADATA: "orbit-graphql",
  QueryOptions: "orbit-graphql",
  registerEnumType: "orbit-graphql",
  registerGraphQLRuntime: "orbit-graphql",
  RESOLVE_FIELD_METADATA: "orbit-graphql",
  ResolveField: "orbit-graphql",
  ResolveFieldOptions: "orbit-graphql",
  resolveGraphQLEnhancerRuntime: "orbit-graphql",
  resolveGraphQLRequest: "orbit-graphql",
  Resolver: "orbit-graphql",
  RESOLVER_METADATA: "orbit-graphql",
  RESOLVER_NAME_METADATA: "orbit-graphql",
  ResolverMethodMetadata: "orbit-graphql",
  ResolverOptions: "orbit-graphql",
  Root: "orbit-graphql",
  ROOT_METADATA: "orbit-graphql",
  SchemaBuilder: "orbit-graphql",
  SchemaGraph: "orbit-graphql",
  SchemaGraphEdge: "orbit-graphql",
  SchemaGraphNode: "orbit-graphql",
  Subscription: "orbit-graphql",
  SUBSCRIPTION_METADATA: "orbit-graphql",
  SubscriptionHandler: "orbit-graphql",
  SubscriptionOptions: "orbit-graphql",
  TypeOptions: "orbit-graphql",
  WebSocketServerOptions: "orbit-graphql",
  withFilter: "orbit-graphql",
  Client: "orbit-microservices",
  CLIENT_METADATA: "orbit-microservices",
  ClientAsyncRegistration: "orbit-microservices",
  ClientOptions: "orbit-microservices",
  ClientProxy: "orbit-microservices",
  ClientRegistration: "orbit-microservices",
  ClientsModule: "orbit-microservices",
  Closeable: "orbit-microservices",
  Ctx: "orbit-microservices",
  CustomTransportStrategy: "orbit-microservices",
  EventPattern: "orbit-microservices",
  getTransport: "orbit-microservices",
  GrpcMethod: "orbit-microservices",
  GrpcStreamMethod: "orbit-microservices",
  IncomingMessage: "orbit-microservices",
  MessageContext: "orbit-microservices",
  MessageHandler: "orbit-microservices",
  MessagePattern: "orbit-microservices",
  MicroserviceFactory: "orbit-microservices",
  MicroserviceOptions: "orbit-microservices",
  OutgoingMessage: "orbit-microservices",
  PacketId: "orbit-microservices",
  PATTERN_HANDLER_METADATA: "orbit-microservices",
  PATTERN_METADATA: "orbit-microservices",
  PatternMetadata: "orbit-microservices",
  Payload: "orbit-microservices",
  PayloadOptions: "orbit-microservices",
  ReadPacket: "orbit-microservices",
  RedisOptions: "orbit-microservices",
  registerTransport: "orbit-microservices",
  Server: "orbit-microservices",
  TcpOptions: "orbit-microservices",
  Transport: "orbit-microservices",
  TRANSPORT_METADATA: "orbit-microservices",
  TransportOptions: "orbit-microservices",
  WritePacket: "orbit-microservices",
  API_BEARER_AUTH_METADATA: "orbit-swagger",
  API_BODY_METADATA: "orbit-swagger",
  API_EXCLUDE_METADATA: "orbit-swagger",
  API_OPERATION_METADATA: "orbit-swagger",
  API_PARAM_METADATA: "orbit-swagger",
  API_PROPERTY_METADATA: "orbit-swagger",
  API_RESPONSE_METADATA: "orbit-swagger",
  API_SECURITY_METADATA: "orbit-swagger",
  API_TAGS_METADATA: "orbit-swagger",
  ApiBadRequestResponse: "orbit-swagger",
  ApiBearerAuth: "orbit-swagger",
  ApiBody: "orbit-swagger",
  ApiBodyOptions: "orbit-swagger",
  ApiCreatedResponse: "orbit-swagger",
  ApiExcludeController: "orbit-swagger",
  ApiExcludeEndpoint: "orbit-swagger",
  ApiForbiddenResponse: "orbit-swagger",
  ApiInternalServerErrorResponse: "orbit-swagger",
  ApiNotFoundResponse: "orbit-swagger",
  ApiOkResponse: "orbit-swagger",
  ApiOperation: "orbit-swagger",
  ApiOperationOptions: "orbit-swagger",
  ApiParam: "orbit-swagger",
  ApiParamOptions: "orbit-swagger",
  ApiProperty: "orbit-swagger",
  ApiPropertyOptional: "orbit-swagger",
  ApiPropertyOptions: "orbit-swagger",
  ApiQuery: "orbit-swagger",
  ApiQueryOptions: "orbit-swagger",
  ApiResponse: "orbit-swagger",
  ApiResponseOptions: "orbit-swagger",
  ApiSecurity: "orbit-swagger",
  ApiTags: "orbit-swagger",
  ApiUnauthorizedResponse: "orbit-swagger",
  DocumentBuilder: "orbit-swagger",
  OpenAPIComponents: "orbit-swagger",
  OpenAPIDocument: "orbit-swagger",
  OpenAPIExample: "orbit-swagger",
  OpenAPIExternalDocs: "orbit-swagger",
  OpenAPIHeader: "orbit-swagger",
  OpenAPIInfo: "orbit-swagger",
  OpenAPIMediaType: "orbit-swagger",
  OpenAPIOAuthFlow: "orbit-swagger",
  OpenAPIOAuthFlows: "orbit-swagger",
  OpenAPIOperation: "orbit-swagger",
  OpenAPIParameter: "orbit-swagger",
  OpenAPIPathItem: "orbit-swagger",
  OpenAPIRequestBody: "orbit-swagger",
  OpenAPIResponse: "orbit-swagger",
  OpenAPISchema: "orbit-swagger",
  OpenAPISecurityRequirement: "orbit-swagger",
  OpenAPISecurityScheme: "orbit-swagger",
  OpenAPIServer: "orbit-swagger",
  OpenAPITag: "orbit-swagger",
  SwaggerDocumentOptions: "orbit-swagger",
  SwaggerExplorer: "orbit-swagger",
  SwaggerModule: "orbit-swagger",
  SwaggerModuleOptions: "orbit-swagger"
});
var API_SURFACE_CONTENT = "### Export surface\nThe complete public surface of every `@galaxy-stack/orbit-*` package, **generated from the declarations of the installed packages** by `scripts/generate-api-surface.mjs`, so it cannot drift from the versions listed at the end. Read the section for the package you need \u2014 or pass `symbol` to jump straight to one symbol \u2014 instead of opening `node_modules/**/*.d.ts`.\n\nEach line is a real declaration: signatures for functions and classes, member names for interfaces (a trailing `?` marks an optional member) and methods for classes. It is an inventory, not a tutorial: wiring recipes, runtime behaviour that differs from these declarations, and the symbols that do **not** exist live in the other topics (`pitfalls`, `absent`, `recipes`).\n\nThe versions *your* project installs \u2014 and whether they differ from the ones below \u2014 come from the `orbit_environment` tool in one call.\n\n### orbit-core\n_@galaxy-stack/orbit-core@0.3.1 \u2014 255 exported symbols, copied from its dist/*.d.ts._\n\n- interface Abstract<T = any> extends Function { prototype }\n- interface ActiveRequest { id, startedAt, path?, method? }\n- const All: (path?: string) => MethodDecorator;\n- APP_ENHANCER_TOKENS (re-exported)\n- APP_FILTER (re-exported)\n- APP_GUARD (re-exported)\n- APP_INTERCEPTOR (re-exported)\n- APP_PIPE (re-exported)\n- interface AppEnhancerProviders { guards, pipes, interceptors, filters }\n- AppEnhancerToken (re-exported)\n- interface AppEnhancerTokens { guards, pipes, interceptors, filters }\n- applyTransforms (re-exported)\n- ArgumentMetadata (re-exported)\n- ArgumentsHost (re-exported)\n- BadGatewayException (re-exported)\n- BadRequestException (re-exported)\n- interface BeforeApplicationShutdown { beforeApplicationShutdown() }\n- Body (re-exported)\n- const BunFactory: typeof OrbitFactory;\n- CACHE_MANAGER (re-exported)\n- CallHandler (re-exported)\n- CanActivate (re-exported)\n- Catch (re-exported)\n- function circuitBreaker<T>(action: () => Promise<T>, options?: CircuitBreakerOptions): Promise<T>;\n- class CircuitBreaker<T> { execute(), reset(), forceOpen(), forceClosed() }\n- interface CircuitBreakerOptions { failureThreshold?, successThreshold?, timeout?, resetTimeout?, volumeThreshold?, onStateChange?, onSuccess?, onFailure?, is...\n- const circuitBreakerRegistry: CircuitBreakerRegistry;\n- class CircuitBreakerRegistry { register(), get(), getOrCreate(), remove(), clear(), getAllStats(), resetAll() }\n- interface CircuitBreakerStats { state, failures, successes, totalCalls, lastFailureTime, lastSuccessTime, consecutiveSuccesses, consecutiveFailures }\n- class CircuitOpenError extends Error\n- type CircuitState\n- class CircuitTimeoutError extends Error\n- interface ClassProvider<T = any> { provide, useClass, scope? }\n- class ClusterManager { start(), broadcast(), sendToWorker(), shutdown(), getStats(), totalWorkers, activeWorkers, crashedWorkers, totalRespawns }\n- interface ClusterMessage { type, workerId?, payload? }\n- interface ClusterOptions { workers?, workerScript?, respawn?, respawnDelay?, maxRespawns?, gracefulTimeout? }\n- CommonInjectable (re-exported)\n- CommonNestModule (re-exported)\n- interface CompiledModule { metatype, imports, controllers, providers, exports }\n- const CONFIG_OPTIONS: unique symbol;\n- interface ConfigFactory<T = Record<string, any>>\n- class ConfigModule { forRoot(), forFeature() }\n- interface ConfigModuleOptions { isGlobal?, envFilePath?, ignoreEnvFile?, ignoreEnvVars?, validate?, validationSchema?, validationOptions?, allowUnknown?, abo...\n- interface ConfigNamespace<T = Record<string, any>> { KEY, asProvider(), provide, useFactory }\n- class ConfigService<K = Record<string, any>> { get(), getOrThrow(), set(), setEnableCache() }\n- const CONFIGURATION_SERVICE_TOKEN: unique symbol;\n- const CONFIGURATION_TOKEN: unique symbol;\n- ConflictException (re-exported)\n- class Container { register(), registerMany(), has(), runWithRequestScope(), getRequestStore(), setRequestValue(), getRequestValue(), isInRequestScope(), reso...\n- function Controller(prefixOrOptions?: string | ControllerOptions): ClassDecorator;\n- interface ControllerOptions { path?, host? }\n- function cors(options?: CorsOptions): CorsMiddleware;\n- class CorsMiddleware implements OrbitMiddleware { use() }\n- interface CorsOptions { origin?, methods?, allowedHeaders?, exposedHeaders?, credentials?, maxAge?, preflightContinue?, optionsSuccessStatus? }\n- function createGlobalEnhancerRegistry(): GlobalEnhancerRegistry;\n- createParamDecorator (re-exported)\n- function createTimeoutHandler(timeoutMs: number, handler: (request: Request) => Promise<Response>): (request: Request) => Promise<Response>;\n- createZodDto (re-exported)\n- DefaultValue (re-exported)\n- DefaultValuePipe (re-exported)\n- const Delete: (path?: string) => MethodDecorator;\n- interface DynamicModule extends ModuleMetadata { module, global? }\n- function emitRequestTelemetry(telemetry: RequestTelemetry): void;\n- ExceptionFilter (re-exported)\n- ExecutionContext (re-exported)\n- class ExecutionContextImpl implements ExecutionContext { getRequest(), getResponse(), getHandler(), getClass(), getArgs(), getArgByIndex(), getType(), switch...\n- class ExecutionPipeline { hasPipes(), execute(), transformWithPipes(), resolveInstance() }\n- interface ExistingProvider<T = any> { provide, useExisting }\n- interface FactoryProvider<T = any> { provide, useFactory, inject?, scope? }\n- FileInterceptor (re-exported)\n- ForbiddenException (re-exported)\n- function forwardRef<T>(fn: () => T): ForwardReference<T>;\n- interface ForwardReference<T = any> { forwardRef }\n- type GalaxyApplication\n- const GalaxyFactory: typeof OrbitFactory;\n- type GalaxyInterceptor\n- interface GalaxyMiddleware { use() }\n- GatewayTimeoutException (re-exported)\n- const Get: (path?: string) => MethodDecorator;\n- getCatchExceptions (re-exported)\n- getFilters (re-exported)\n- function getGracefulShutdownManager(options?: GracefulShutdownOptions): GracefulShutdownManager;\n- getGuards (re-exported)\n- getHeaders (re-exported)\n- getHttpCode (re-exported)\n- getInterceptors (re-exported)\n- getMetadata (re-exported)\n- getParamMetadata (re-exported)\n- getPipes (re-exported)\n- function getProviderToken<T>(provider: Provider<T>): InjectionToken<T>;\n- getRedirect (re-exported)\n- getRender (re-exported)\n- function Global(): ClassDecorator;\n- interface GlobalEnhancerInstances { guards, pipes, interceptors, filters }\n- interface GlobalEnhancerRegistry { tokens, instances }\n- interface GlobalEnhancerTokens { guards, pipes, interceptors, filters }\n- GoneException (re-exported)\n- function gracefulShutdown(options?: GracefulShutdownOptions): GracefulShutdownManager;\n- class GracefulShutdownManager { registerServer(), stop, registerShutdownCallback(), trackRequest(), completeRequest(), setupSignalHandlers(), initiateShutdow...\n- interface GracefulShutdownOptions { timeout?, signals?, onShutdown?, forceExitCode? }\n- GUARDS_METADATA (re-exported)\n- function hasBeforeApplicationShutdown(instance: any): instance is BeforeApplicationShutdown;\n- function hasConfigureMethod(module: any): module is NestModule;\n- function hasOnApplicationBootstrap(instance: any): instance is OnApplicationBootstrap;\n- function hasOnApplicationShutdown(instance: any): instance is OnApplicationShutdown;\n- function hasOnModuleDestroy(instance: any): instance is OnModuleDestroy;\n- function hasOnModuleInit(instance: any): instance is OnModuleInit;\n- const Head: (path?: string) => MethodDecorator;\n- Header (re-exported)\n- Headers (re-exported)\n- HostParam (re-exported)\n- HttpArgumentsHost (re-exported)\n- HttpCode (re-exported)\n- HttpException (re-exported)\n- type HttpMethod\n- function Inject(token: InjectionToken): ParameterDecorator;\n- function Injectable(options?: InjectableOptions): ClassDecorator;\n- interface InjectableOptions { scope? }\n- type InjectionToken\n- InternalServerErrorException (re-exported)\n- Ip (re-exported)\n- isAppEnhancerToken (re-exported)\n- function isClassProvider<T>(provider: Provider<T>): provider is ClassProvider<T>;\n- function isExistingProvider<T>(provider: Provider<T>): provider is ExistingProvider<T>;\n- function isFactoryProvider<T>(provider: Provider<T>): provider is FactoryProvider<T>;\n- function isForwardReference<T>(ref: any): ref is ForwardReference<T>;\n- function isPrimaryProcess(): boolean;\n- function isValueProvider<T>(provider: Provider<T>): provider is ValueProvider<T>;\n- function isWorkerProcess(): boolean;\n- const METADATA_KEYS: { readonly INJECTABLE: \"orbit:injectable\"; readonly CONTROLLER: \"orbit:controller\"; readonly CONTROLLER_HOST: \"orbit:controller:host\"; r...\n- type MetadataKey\n- MethodNotAllowedException (re-exported)\n- type Middleware\n- type MiddlewareClass\n- interface MiddlewareConfigProxy { forRoutes(), exclude() }\n- class MiddlewareConfigProxyImpl implements MiddlewareConfigProxy { exclude(), forRoutes() }\n- interface MiddlewareConfiguration { middlewares, forRoutes, excludeRoutes }\n- interface MiddlewareConsumer { apply() }\n- class MiddlewareConsumerImpl implements MiddlewareConsumer { apply(), addConfiguration(), getConfigurations() }\n- type MiddlewareFunction\n- class MiddlewareRegistry { registerGlobal(), registerForModule(), getMiddlewaresForRoute() }\n- function Module(metadata: ModuleMetadata): ClassDecorator;\n- class ModuleCompiler { compile(), getAppEnhancerProviders(), getMiddlewareConfigurations() }\n- type ModuleImport\n- interface ModuleMetadata { imports?, controllers?, providers?, exports?, global? }\n- class ModuleScanner { scan(), getGlobalProviders(), getAllModules(), collectAppEnhancers() }\n- NestInterceptor (re-exported)\n- NestMiddleware (re-exported)\n- interface NestModule { configure() }\n- NotAcceptableException (re-exported)\n- NotFoundException (re-exported)\n- function notifyReady(): void;\n- NotImplementedException (re-exported)\n- interface OnApplicationBootstrap { onApplicationBootstrap() }\n- interface OnApplicationShutdown { onApplicationShutdown() }\n- interface OnModuleDestroy { onModuleDestroy() }\n- interface OnModuleInit { onModuleInit() }\n- function onRequestTelemetry(listener: RequestTelemetryListener): () => void;\n- function onShutdown(callback: () => void | Promise<void>): void;\n- function Optional(): ParameterDecorator;\n- const Options: (path?: string) => MethodDecorator;\n- class OrbitApplication { port, setRoutes(), getRoutes(), modules, setModules(), setMiddlewareConfigurations(), use(), forRoutes?, exclude?, enableCors(), use...\n- interface OrbitApplicationOptions { port?, hostname?, logger?, cors?, security?, render? }\n- class OrbitFactory { create() }\n- OrbitInterceptor (re-exported)\n- type OrbitMiddleware\n- class OrbitResponse { statusCode, sent, status(), header(), setHeader(), getHeader(), removeHeader(), json(), send(), end(), redirect(), hasHeaders(), forEac...\n- Param (re-exported)\n- ParamDecoratorFactory (re-exported)\n- type ParamMetadata\n- ParamPipe (re-exported)\n- ParamType (re-exported)\n- ParseArrayPipe (re-exported)\n- ParseBoolPipe (re-exported)\n- ParseEnumPipe (re-exported)\n- ParseFloatPipe (re-exported)\n- ParseIntPipe (re-exported)\n- ParseUUIDPipe (re-exported)\n- const Patch: (path?: string) => MethodDecorator;\n- PayloadTooLargeException (re-exported)\n- PipeTransform (re-exported)\n- const Post: (path?: string) => MethodDecorator;\n- type Provider\n- const Put: (path?: string) => MethodDecorator;\n- Query (re-exported)\n- Redirect (re-exported)\n- Reflector (re-exported)\n- function registerAs<T extends Record<string, any>>(namespace: string, factory: () => T): (() => T) & { KEY: string; };\n- Render (re-exported)\n- type RenderHook\n- Req (re-exported)\n- Request (re-exported)\n- REQUEST (re-exported)\n- class RequestHandler { handle() }\n- interface RequestHandlerOptions { render? }\n- RequestMethod (re-exported)\n- interface RequestTelemetry { method, path, status, durationMs, error?, name, message, stack? }\n- class RequestTimeoutError extends Error { elapsed, path, method }\n- Res (re-exported)\n- interface ResolvedMiddleware { fn, forRoutes, excludeRoutes }\n- Response (re-exported)\n- interface RouteDefinition { path, method, controller, methodName, handler }\n- class RouteExplorer { explore(), getParamMetadata() }\n- RouteInfo (re-exported)\n- RouteInfoOrController (re-exported)\n- RouteParamMetadata (re-exported)\n- RpcArgumentsHost (re-exported)\n- enum Scope\n- function serveStatic(options?: Partial<StaticServeOptions>): StaticMiddleware;\n- ServiceUnavailableException (re-exported)\n- Session (re-exported)\n- SetMetadata (re-exported)\n- class StaticMiddleware implements OrbitMiddleware { clearCache(), use() }\n- interface StaticServeOptions { root, prefix?, index?, dotFiles?, maxAge?, immutable?, etag?, lastModified?, cacheMaxSize?, cacheTtl?, cacheDebug? }\n- function timeout(options?: TimeoutOptions): TimeoutMiddleware;\n- class TimeoutMiddleware implements OrbitMiddleware { use() }\n- interface TimeoutOptions { timeout?, message?, statusCode?, onTimeout? }\n- ToArray (re-exported)\n- ToBoolean (re-exported)\n- ToDate (re-exported)\n- ToFloat (re-exported)\n- ToInt (re-exported)\n- ToLowerCase (re-exported)\n- ToNumber (re-exported)\n- ToUpperCase (re-exported)\n- Transform (re-exported)\n- Trim (re-exported)\n- TrimPipe (re-exported)\n- interface Type<T = any> extends Function { new() }\n- UnauthorizedException (re-exported)\n- UnprocessableEntityException (re-exported)\n- UnsupportedMediaTypeException (re-exported)\n- UploadedFile (re-exported)\n- UploadedFiles (re-exported)\n- UseFilters (re-exported)\n- UseGuards (re-exported)\n- UseInterceptors (re-exported)\n- UsePipes (re-exported)\n- ValidationPipe (re-exported)\n- ValidationPipeOptions (re-exported)\n- ValidationScope (re-exported)\n- interface ValueProvider<T = any> { provide, useValue }\n- Version (re-exported)\n- VERSION_METADATA (re-exported)\n- VERSION_NEUTRAL (re-exported)\n- const versioningManager: VersioningManager;\n- class VersioningManager { configure(), getOptions(), extractVersion(), stripVersionFromUri(), path, version, stripVersionFromPath(), matchVersion(), buildVer...\n- type VersioningOptions\n- const VersioningType: { readonly URI: \"uri\"; readonly HEADER: \"header\"; readonly MEDIA_TYPE: \"media\"; readonly CUSTOM: \"custom\"; };\n- VersionValue (re-exported)\n- function withCircuitBreaker<T>(name: string, action: () => Promise<T>, options?: CircuitBreakerOptions): () => Promise<T>;\n- interface WorkerInfo { id, worker, status, startedAt, respawnCount, lastError? }\n- WsArgumentsHost (re-exported)\n- ZodSchema (re-exported)\n- ZodValidationPipe (re-exported)\n\n### orbit-common\n_@galaxy-stack/orbit-common@0.2.0 \u2014 162 exported symbols, copied from its dist/*.d.ts._\n\n- interface Abstract<T = any> extends Function { prototype }\n- const All: (path?: string) => MethodDecorator;\n- const APP_ENHANCER_TOKENS: readonly AppEnhancerToken[];\n- const APP_FILTER = \"APP_FILTER\";\n- const APP_GUARD = \"APP_GUARD\";\n- const APP_INTERCEPTOR = \"APP_INTERCEPTOR\";\n- const APP_PIPE = \"APP_PIPE\";\n- type AppEnhancerToken\n- function applySecureHeaderRecord(response: Response, secure: Record<string, string>): Response;\n- function applyTransforms<T extends object>(instance: T): T;\n- interface ArgumentMetadata { type, metatype?, data? }\n- interface ArgumentsHost { getArgs(), getArgByIndex(), getType(), switchToHttp() }\n- class BadGatewayException extends HttpException\n- class BadRequestException extends HttpException\n- interface BeforeApplicationShutdown { beforeApplicationShutdown() }\n- const Body: (data?: any, ...pipes: ParamPipe[]) => ParameterDecorator;\n- function buildSecureHeaders(options?: SecureHeaderOptions): Record<string, string>;\n- const CACHE_MANAGER = \"CACHE_MANAGER\";\n- interface CallHandler<T = any> { handle() }\n- interface CanActivate<TContext = ExecutionContext> { canActivate() }\n- function Catch(...exceptions: Type<any>[]): ClassDecorator;\n- const COMMON_METADATA_KEYS: { readonly INJECTABLE: \"orbit:injectable\"; readonly SCOPE: \"orbit:scope\"; readonly CONTROLLER: \"orbit:controller\"; readonly CONTR...\n- class ConflictException extends HttpException\n- function Controller(prefixOrOptions?: string | ControllerOptions): ClassDecorator;\n- interface ControllerOptions { path?, host? }\n- function createParamDecorator<T = any>(factory: ParamDecoratorFactory<T>): (data?: any, ...pipes: ParamPipe[]) => ParameterDecorator;\n- function createZodDto<T extends ZodSchema>(schema: T): { new (data?: any): any; schema: T; };\n- function DefaultValue(defaultVal: any): PropertyDecorator;\n- class DefaultValuePipe<T = any> implements PipeTransform<T | undefined, T> { transform() }\n- const Delete: (path?: string) => MethodDecorator;\n- interface DynamicModule extends ModuleMetadata { module, global? }\n- interface ExceptionFilter<T = any> { catch() }\n- interface ExecutionContext extends ArgumentsHost { getRequest(), getResponse(), getHandler(), getClass(), switchToHttp() }\n- function FileInterceptor(fieldName?: string): Type<OrbitInterceptor>;\n- class ForbiddenException extends HttpException\n- function forwardRef<T>(fn: () => T): ForwardReference<T>;\n- interface ForwardReference<T = any> { forwardRef }\n- class GatewayTimeoutException extends HttpException\n- const Get: (path?: string) => MethodDecorator;\n- function getCatchExceptions(target: Type): Type<any>[];\n- function getFilters(target: Object, propertyKey?: string | symbol): (Type<ExceptionFilter> | ExceptionFilter)[];\n- function getGuards(target: Object, propertyKey?: string | symbol): (GuardClass | CanActivate)[];\n- function getHeaders(target: Object, propertyKey: string | symbol): Record<string, string>;\n- function getHttpCode(target: Object, propertyKey: string | symbol): number | undefined;\n- function getInterceptors(target: Object, propertyKey?: string | symbol): (Type<OrbitInterceptor> | OrbitInterceptor)[];\n- function getMetadata<T = any>(metadataKey: any, target: any): T | undefined;\n- function getParamMetadata(target: Object, propertyKey: string | symbol): ParamMetadata[];\n- function getPipes(target: Object, propertyKey?: string | symbol): (Type<PipeTransform> | PipeTransform)[];\n- function getRedirect(target: Object, propertyKey: string | symbol): { url: string; statusCode: number; } | undefined;\n- function getRender(target: Object, propertyKey: string | symbol): string | undefined;\n- function getRouteParamMetadata(target: Object, methodName: string | symbol): import(\"./params.decorator\").ParamMetadata[];\n- function Global(): ClassDecorator;\n- class GoneException extends HttpException\n- type GuardClass\n- const GUARDS_METADATA = \"orbit:guards\";\n- const Head: (path?: string) => MethodDecorator;\n- function Header(name: string, value: string): MethodDecorator;\n- const HEADER_KEY = \"orbit:headers\";\n- const Headers: (data?: any, ...pipes: ParamPipe[]) => ParameterDecorator;\n- function HostParam(property?: string): ParameterDecorator;\n- const HTTP_CODE_KEY = \"orbit:http-code\";\n- interface HttpArgumentsHost { getRequest(), getResponse(), getNext() }\n- function HttpCode(statusCode: number): MethodDecorator;\n- class HttpException extends Error { getResponse(), getStatus(), toJSON() }\n- type HttpMethod\n- function Inject(token: InjectionToken): ParameterDecorator;\n- function Injectable(options?: { scope?: 'DEFAULT' | 'REQUEST' | 'TRANSIENT' | string; }): ClassDecorator;\n- type InjectionToken\n- class InternalServerErrorException extends HttpException\n- const Ip: (data?: any, ...pipes: ParamPipe[]) => ParameterDecorator;\n- function isAppEnhancerToken(token: unknown): token is AppEnhancerToken;\n- function isForwardReference<T = any>(ref: any): ref is ForwardReference<T>;\n- class MethodNotAllowedException extends HttpException\n- interface MiddlewareConfigProxy { forRoutes(), exclude() }\n- interface MiddlewareConsumer { apply() }\n- function Module(metadata: ModuleMetadata): ClassDecorator;\n- type ModuleImport\n- interface ModuleMetadata { imports?, controllers?, providers?, exports?, global? }\n- type NestInterceptor\n- interface NestMiddleware { use() }\n- interface NestModule { configure() }\n- class NotAcceptableException extends HttpException\n- class NotFoundException extends HttpException\n- class NotImplementedException extends HttpException\n- interface OnApplicationBootstrap { onApplicationBootstrap() }\n- interface OnApplicationShutdown { onApplicationShutdown() }\n- interface OnModuleDestroy { onModuleDestroy() }\n- interface OnModuleInit { onModuleInit() }\n- function Optional(): ParameterDecorator;\n- const Options: (path?: string) => MethodDecorator;\n- interface OrbitInterceptor<T = any, R = any> { intercept() }\n- const Param: (data?: any, ...pipes: ParamPipe[]) => ParameterDecorator;\n- type ParamDecoratorFactory\n- interface ParamMetadata { type, data?, index, metatype?, factory?, hostParam?, pipes? }\n- type ParamPipe\n- enum ParamType\n- class ParseArrayPipe implements PipeTransform<string | any[], any[]> { transform() }\n- class ParseBoolPipe implements PipeTransform<string | boolean, boolean> { transform() }\n- class ParseEnumPipe<T extends Record<string, any>> implements PipeTransform<string, string | number> { transform() }\n- class ParseFloatPipe implements PipeTransform<string, number> { transform() }\n- class ParseIntPipe implements PipeTransform<string, number> { transform() }\n- class ParseUUIDPipe implements PipeTransform<string, string> { transform() }\n- const Patch: (path?: string) => MethodDecorator;\n- class PayloadTooLargeException extends HttpException\n- interface PipeTransform<T = any, R = any> { transform() }\n- const Post: (path?: string) => MethodDecorator;\n- const Put: (path?: string) => MethodDecorator;\n- const Query: (data?: any, ...pipes: ParamPipe[]) => ParameterDecorator;\n- function Redirect(url?: string, statusCode?: number): MethodDecorator;\n- const REDIRECT_KEY = \"orbit:redirect\";\n- class Reflector { get(), getAll(), getAllAndOverride(), getAllAndMerge(), getMetadata(), getOwnMetadata(), defineMetadata(), hasMetadata(), getConstructorPar...\n- function Render(template: string): MethodDecorator;\n- const RENDER_KEY = \"orbit:render\";\n- const Req: (data?: any, ...pipes: ParamPipe[]) => ParameterDecorator;\n- const Request: (data?: any, ...pipes: ParamPipe[]) => ParameterDecorator;\n- const REQUEST = \"REQUEST\";\n- enum RequestMethod\n- const Res: (data?: any, ...pipes: ParamPipe[]) => ParameterDecorator;\n- const Response: (data?: any, ...pipes: ParamPipe[]) => ParameterDecorator;\n- interface RouteInfo { path, method? }\n- type RouteInfoOrController\n- interface RpcArgumentsHost { getData(), getContext() }\n- enum Scope\n- interface SecureHeaderOptions { hsts?, maxAge?, includeSubDomains?, preload?, frameguard?, noSniff?, referrerPolicy?, crossOriginOpenerPolicy?, crossOriginRe...\n- class ServiceUnavailableException extends HttpException\n- const Session: (data?: any, ...pipes: ParamPipe[]) => ParameterDecorator;\n- function SetMetadata<K = string, V = any>(metadataKey: K, metadataValue: V): ClassDecorator & MethodDecorator;\n- function ToArray(): PropertyDecorator;\n- function ToBoolean(): PropertyDecorator;\n- function ToDate(): PropertyDecorator;\n- function ToFloat(): PropertyDecorator;\n- function ToInt(): PropertyDecorator;\n- function ToLowerCase(): PropertyDecorator;\n- function ToNumber(): PropertyDecorator;\n- function ToUpperCase(): PropertyDecorator;\n- function Transform(transformFn: TransformFn, options?: TransformOptions): PropertyDecorator;\n- const TRANSFORM_METADATA: unique symbol;\n- interface TransformFn\n- interface TransformOptions { toClassOnly?, toPlainOnly?, groups? }\n- function Trim(): PropertyDecorator;\n- class TrimPipe implements PipeTransform<string, string> { transform() }\n- interface Type<T = any> extends Function { new() }\n- class UnauthorizedException extends HttpException\n- class UnprocessableEntityException extends HttpException\n- class UnsupportedMediaTypeException extends HttpException\n- const UploadedFile: (data?: any, ...pipes: ParamPipe[]) => ParameterDecorator;\n- const UploadedFiles: (data?: any, ...pipes: ParamPipe[]) => ParameterDecorator;\n- function UseFilters(...filters: (Type<ExceptionFilter> | ExceptionFilter)[]): MethodDecorator & ClassDecorator;\n- function UseGuards(...guards: (GuardClass | CanActivate)[]): MethodDecorator & ClassDecorator;\n- function UseInterceptors(...interceptors: (Type<OrbitInterceptor> | OrbitInterceptor)[]): MethodDecorator & ClassDecorator;\n- function UsePipes(...pipes: (Type<PipeTransform> | PipeTransform)[]): MethodDecorator & ClassDecorator;\n- class ValidationPipe implements PipeTransform { transform() }\n- interface ValidationPipeOptions { transform?, whitelist?, forbidNonWhitelisted?, disableErrorMessages?, errorHttpStatusCode?, exceptionFactory?, schema?, sco...\n- type ValidationScope\n- function Version(version: VersionValue): MethodDecorator & ClassDecorator;\n- const VERSION_METADATA = \"versioning:version\";\n- const VERSION_NEUTRAL: unique symbol;\n- type VersionValue\n- function withSecureHeaders(response: Response, options?: SecureHeaderOptions): Response;\n- interface WsArgumentsHost { getData(), getClient(), getPattern() }\n- interface ZodSchema { safeParse(), success, data?, error? }\n- class ZodValidationPipe implements PipeTransform { scope?, transform() }\n\n### orbit-database\n_@galaxy-stack/orbit-database@0.1.12 \u2014 29 exported symbols, copied from its dist/*.d.ts._\n\n- abstract class BaseRepository<T> implements Repository<T> { findAll(), findOne(), findBy(), create(), update(), delete(), count() }\n- class BunDataSource implements DataSource { initialize(), destroy(), onModuleDestroy(), onApplicationShutdown(), registerTable(), getRepository(), transactio...\n- function Column(options?: ColumnOptions): PropertyDecorator;\n- const COLUMN_METADATA = \"database:columns\";\n- interface ColumnMetadata { name, type, nullable?, primary?, unique?, default? }\n- interface ColumnOptions { name?, type?, nullable?, unique?, default?, primary? }\n- function createDataSource(options: DatabaseModuleOptions): BunDataSource;\n- const DATA_SOURCE: unique symbol;\n- const DATABASE_OPTIONS: unique symbol;\n- interface DatabaseFeatureOptions { entities, tables }\n- class DatabaseModule { forRoot(), isGlobal?, forRootAsync(), forFeature() }\n- interface DatabaseModuleAsyncOptions { imports?, useFactory, inject?, isGlobal? }\n- interface DatabaseModuleOptions { type, url?, host?, port?, database?, username?, password?, ssl?, authToken?, pool?, logging? }\n- interface DataSource { isInitialized, initialize(), destroy(), getRepository(), transaction(), query() }\n- class DrizzleRepository<T> extends BaseRepository<T> { findAll(), findOne(), findBy(), create(), update(), delete(), count(), getQueryBuilder(), getRawDb(), ...\n- function Entity(options?: EntityOptions | string): ClassDecorator;\n- const ENTITY_METADATA = \"database:entity\";\n- interface EntityMetadata { name, tableName, columns, primaryKey? }\n- interface EntityOptions { name? }\n- function InjectRepository(entity: any): ParameterDecorator;\n- interface PoolOptions { min?, max?, idleTimeoutMs?, acquireTimeoutMs? }\n- const PRIMARY_KEY_METADATA = \"database:primaryKey\";\n- function PrimaryGeneratedColumn(type?: 'increment' | 'uuid'): PropertyDecorator;\n- function PrimaryKey(): PropertyDecorator;\n- interface Repository<T> { findAll(), findOne(), findBy(), create(), update(), delete(), count() }\n- const REPOSITORY_METADATA = \"database:repository\";\n- function Transactional(options?: TransactionOptions): MethodDecorator;\n- const TRANSACTIONAL_METADATA = \"database:transactional\";\n- interface TransactionOptions { isolationLevel?, readOnly? }\n\n### orbit-security\n_@galaxy-stack/orbit-security@0.1.11 \u2014 41 exported symbols, copied from its dist/*.d.ts._\n\n- class ApiKeyManager { generate(), key, metadata, validate(), rotate(), revoke(), list(), get(), onRotation(), createMiddleware() }\n- interface ApiKeyMetadata { id, name, prefix, hash, createdAt, expiresAt?, lastUsedAt?, scopes?, metadata? }\n- interface ApiKeyOptions { prefix?, length?, charset?, expiresIn?, hashAlgorithm? }\n- class ApiKeyRotationScheduler { schedule(), cancel(), cancelAll() }\n- interface ApiKeyValidation { valid, key?, error? }\n- interface ContentSecurityPolicyOptions { directives?, reportOnly? }\n- function createApiKeyManager(options?: ApiKeyOptions): ApiKeyManager;\n- const CRYPTO_UTILS: unique symbol;\n- class CryptoUtils { randomBytes(), randomUUID(), hash(), hmac(), verifyHmac(), timingSafeEqual(), encrypt(), ciphertext, iv, tag?, decrypt(), generateSecret(...\n- const CSRF_MIDDLEWARE: unique symbol;\n- interface CsrfCookieOptions { name?, path?, httpOnly?, secure?, sameSite?, maxAge? }\n- class CsrfException extends HttpException\n- class CsrfMiddleware { use(), generateToken() }\n- interface CsrfOptions { cookie?, ignoreMethods?, getToken?, sessionKey? }\n- function detectSqlInjection(str: string): boolean;\n- function detectXss(str: string): boolean;\n- function escapeHtml(str: string): string;\n- type HashAlgorithm\n- const HELMET_MIDDLEWARE: unique symbol;\n- class HelmetMiddleware { use(), getHeaders() }\n- interface HelmetOptions { contentSecurityPolicy?, crossOriginEmbedderPolicy?, policy, crossOriginOpenerPolicy?, crossOriginResourcePolicy?, dnsPrefetchContro...\n- interface HstsOptions { maxAge?, includeSubDomains?, preload? }\n- function rateLimit(options?: RateLimitOptions): SlidingWindowRateLimiter;\n- interface RateLimitInfo { limit, current, remaining, resetTime }\n- interface RateLimitOptions { windowMs?, maxRequests?, keyGenerator?, skipFailedRequests?, skipSuccessfulRequests?, message?, statusCode?, headers?, onLimitRe...\n- type ReferrerPolicy\n- class SanitizationPipe { transform() }\n- function sanitizeHtml(str: string, options?: SanitizerOptions): string;\n- function sanitizeObject<T extends Record<string, unknown>>(obj: T, options?: SanitizerOptions): T;\n- interface SanitizerOptions { stripHtml?, escapeHtml?, trimWhitespace?, normalizeWhitespace?, maxLength?, allowedTags?, allowedAttributes? }\n- function sanitizeString(str: string, options?: SanitizerOptions): string;\n- const SECURITY_MODULE_OPTIONS: unique symbol;\n- class SecurityModule { forRoot(), forRootAsync(), imports?, useFactory, inject?, isGlobal? }\n- interface SecurityModuleOptions { helmet?, csrf?, isGlobal? }\n- class SlidingWindowRateLimiter { getInfo(), increment(), reset(), destroy(), createMiddleware() }\n- class SqlInjectionPipe { transform() }\n- function stripHtml(str: string): string;\n- function tokenBucket(options?: RateLimitOptions): TokenBucketRateLimiter;\n- class TokenBucketRateLimiter { consume(), getInfo(), createMiddleware() }\n- function unescapeHtml(str: string): string;\n- class XssPipe { transform() }\n\n### orbit-throttler\n_@galaxy-stack/orbit-throttler@0.1.12 \u2014 42 exported symbols, copied from its dist/*.d.ts._\n\n- function assertResolvableNumber(value: unknown, option: 'limit' | 'ttl', label: string): number;\n- const DEFAULT_LIMIT = 100;\n- const DEFAULT_THROTTLER_NAME = \"default\";\n- const DEFAULT_TTL = 60;\n- function encodeRespCommand(args: string[]): string;\n- interface NormalizedThrottlerConfig { throttlers, common }\n- function normalizeThrottlerOptions(options?: ThrottlerModuleOptions | null): NormalizedThrottlerConfig;\n- interface ParsedRedisUrl { host, port, password?, db? }\n- function parseRedisUrl(url: string | undefined): ParsedRedisUrl | null;\n- function resolveResolvableNumber(value: ThrottlerResolvable<number>, option: 'limit' | 'ttl', label: string, context: any): Promise<number>;\n- class RespParser { append(), parse(), parseAll(), reset() }\n- type RespValue\n- function SkipThrottle(skip?: boolean): MethodDecorator & ClassDecorator;\n- type SkipThrottleOptions\n- function Throttle(limit: ThrottlerResolvable<number>, ttl: ThrottlerResolvable<number>): MethodDecorator & ClassDecorator;\n- const THROTTLE_METADATA = \"throttle:options\";\n- const THROTTLE_NAMED_METADATA = \"throttle:named\";\n- const THROTTLE_SKIP_METADATA = \"throttle:skip\";\n- const THROTTLE_SKIP_NAMED_METADATA = \"throttle:skip:named\";\n- interface ThrottleNamedOptions\n- interface ThrottleOptions { limit?, ttl?, keyGenerator?, getTracker?, skipIf?, ignoreUserAgents? }\n- const THROTTLER_GUARD: unique symbol;\n- const THROTTLER_OPTIONS: unique symbol;\n- const THROTTLER_STORAGE: unique symbol;\n- interface ThrottlerAsyncOptions { imports?, useFactory, inject? }\n- interface ThrottlerContext { getRequest(), getResponse(), getHandler(), getClass() }\n- class ThrottlerException extends HttpException { retryAfter, throttler?, toJSON() }\n- type ThrottlerGetTracker\n- class ThrottlerGuard { canActivate(), reset(), getStorage(), getThrottlers() }\n- type ThrottlerKeyGenerator\n- interface ThrottlerLimitDetail { throttler, limit, ttl, key, tracker, totalHits, timeToExpire, retryAfter }\n- class ThrottlerMemoryStorage implements ThrottlerStorage { increment(), get(), reset(), cleanup(), destroy() }\n- class ThrottlerModule { forRoot(), forRootAsync() }\n- interface ThrottlerModuleOptions { limit?, ttl?, throttlers?, storage?, errorMessage?, ignoreUserAgents?, skipIf?, getTracker?, keyGenerator? }\n- interface ThrottlerOptions { name?, limit, ttl, ignoreUserAgents?, skipIf?, getTracker?, keyGenerator? }\n- interface ThrottlerRedisOptions { host?, port?, password?, db?, keyPrefix?, url?, commandTimeoutMs? }\n- class ThrottlerRedisStorage implements ThrottlerStorage { connect(), handleData(), increment(), get(), reset(), ping(), disconnect() }\n- interface ThrottlerRequest { ip?, headers?, url?, method? }\n- type ThrottlerResolvable\n- type ThrottlerSkipIf\n- interface ThrottlerStorage { increment(), get(), reset() }\n- interface ThrottlerStorageRecord { totalHits, expiresAt, isBlocked, timeToExpire }\n\n### orbit-graphql\n_@galaxy-stack/orbit-graphql@0.1.17 \u2014 100 exported symbols, copied from its dist/*.d.ts._\n\n- function aliasLimit(maxAliases: number): (context: ValidationContext) => ASTVisitor;\n- function applyCommonParameterDecorators(params: any[], metadata: ParamMetadata[], executionContext: GraphQLExecutionContext): Promise<void>;\n- function Args(): ParameterDecorator;\n- const ARGS_METADATA = \"graphql:args\";\n- const ARGS_TYPE_METADATA = \"graphql:argsType\";\n- interface ArgsOptions { name?, type?, nullable?, defaultValue?, description? }\n- function ArgsType(options?: TypeOptions): ClassDecorator;\n- function attachGraphQLRuntime(context: any, runtime: GraphQLEnhancerRuntime): void;\n- function blockIntrospection(): (context: ValidationContext) => ASTVisitor;\n- function complexityLimit(options: ComplexityOptions): (context: ValidationContext) => ASTVisitor;\n- interface ComplexityOptions { maxComplexity, defaultFieldCost?, defaultListFactor?, fieldCosts?, listFactors? }\n- const Context: (options?: ArgsOptions | string) => ParameterDecorator;\n- const CONTEXT_METADATA = \"graphql:context\";\n- function createDataLoader<K, V>(batchFn: (keys: K[]) => Promise<(V | Error)[]>, options?: Omit<DataLoaderOptions<K, V>, 'batchFn'>): DataLoader<K, V>;\n- function createDataLoaderContext(): DataLoaderContext;\n- function createGraphQLExecutionContext(input: GraphQLExecutionContextInput): GraphQLExecutionContext;\n- function createSubscriptionServer(options: WebSocketServerOptions): GraphQLWebSocketServer;\n- class DataLoader<K, V> { load(), loadMany(), clear(), clearAll(), prime() }\n- const DATALOADER_METADATA = \"graphql:dataloader\";\n- interface DataLoaderConfig\n- class DataLoaderContext { registerLoader(), getLoader(), clearAll() }\n- interface DataLoaderFactory<K = any, V = any>\n- interface DataLoaderOptions<K, V> { batchFn, cacheKeyFn?, cache?, maxBatchSize?, batchScheduleFn? }\n- const DEFAULT_GRAPHQL_SECURITY: Required<Omit<GraphQLSecurityOptions, 'fieldCosts' | 'listFactors' | 'disableIntrospection'>>;\n- function depthLimit(maxDepth: number): (context: ValidationContext) => ASTVisitor;\n- function enrichGraphQLError(error: any): any;\n- const ENUM_METADATA = \"graphql:enum\";\n- function Field(): PropertyDecorator;\n- const FIELD_METADATA = \"graphql:field\";\n- interface FieldMetadata extends FieldOptions { propertyKey, typeFn?, isArray?, designType? }\n- interface FieldOptions { name?, description?, nullable?, defaultValue?, deprecationReason?, complexity? }\n- const Float: unique symbol;\n- function getParamsMetadata(target: any, methodName: string): ParamMetadata[];\n- function getRegisteredGraphQLRuntime(schema: any): GraphQLEnhancerRuntime | undefined;\n- const GRAPHQL_OPTIONS: unique symbol;\n- const GRAPHQL_RUNTIME_KEY: unique symbol;\n- const GRAPHQL_SCHEMA: unique symbol;\n- const GraphQLDateTime: GraphQLScalarType<Date | null, string>;\n- interface GraphQLEnhancerConfig { guards?, interceptors? }\n- class GraphQLEnhancerRuntime { application?, container?, options, request?, response?, forRequest(), hasEnhancements(), run() }\n- interface GraphQLEnhancerRuntimeOptions { application?, container?, options?, request?, response? }\n- class GraphQLExecutionContext implements ExecutionContext { resolverClass, methodName, handler, request, response, graphql, root, args, context, info, getReq...\n- interface GraphQLExecutionContextInput { resolverClass, methodName, handler, graphql, root, args, context, info, request?, response? }\n- class GraphQLHandler { getSchema(), handle() }\n- class GraphQLModule { forRoot(), forRootAsync() }\n- interface GraphQLModuleAsyncOptions { imports?, useFactory, inject?, resolvers? }\n- interface GraphQLModuleOptions { autoSchemaFile?, secureHeaders?, security?, sortSchema?, playground?, introspection?, path?, context?, request, formatError?...\n- type GraphQLResolverInvoke\n- interface GraphQLResolverRunInput { resolverClass, methodName, handler, root, args, context, info, hasLocal?, hasCommonParams? }\n- interface GraphQLSecurityOptions { maxDepth?, maxComplexity?, fieldCosts?, listFactors?, maxAliases?, disableIntrospection? }\n- function graphQLStatusCodeToErrorCode(status: number): string;\n- class GraphQLWebSocketServer { handleConnection() }\n- const ID: unique symbol;\n- const Info: (options?: ArgsOptions | string) => ParameterDecorator;\n- const INFO_METADATA = \"graphql:info\";\n- const INPUT_TYPE_METADATA = \"graphql:inputType\";\n- function InputType(options?: TypeOptions): ClassDecorator;\n- const Int: unique symbol;\n- const INTERFACE_TYPE_METADATA = \"graphql:interfaceType\";\n- function InterfaceType(options?: TypeOptions): ClassDecorator;\n- function Loader(loaderName: string): ParameterDecorator;\n- function Mutation(): MethodDecorator;\n- const MUTATION_METADATA = \"graphql:mutation\";\n- interface MutationOptions extends QueryOptions\n- function normalizeGraphQLEnhancerError(error: any): any;\n- const OBJECT_TYPE_METADATA = \"graphql:objectType\";\n- function ObjectType(options?: TypeOptions): ClassDecorator;\n- interface ParamMetadata { index, type, options? }\n- const Parent: (options?: ArgsOptions | string) => ParameterDecorator;\n- const PARENT_METADATA = \"graphql:parent\";\n- class PubSub implements PubSubEngine { publish(), subscribe(), unsubscribe(), asyncIterator() }\n- interface PubSubEngine { publish(), subscribe(), unsubscribe(), asyncIterator() }\n- function Query(): MethodDecorator;\n- const QUERY_METADATA = \"graphql:query\";\n- interface QueryOptions { name?, description?, nullable?, deprecationReason?, complexity? }\n- function registerEnumType<T extends object>(enumType: T, options: { name: string; description?: string; valuesMap?: Record<keyof T, { description?: string; d...\n- function registerGraphQLRuntime(schema: any, runtime: GraphQLEnhancerRuntime): void;\n- const RESOLVE_FIELD_METADATA = \"graphql:resolveField\";\n- function ResolveField(): MethodDecorator;\n- interface ResolveFieldOptions { name?, description?, nullable?, complexity? }\n- function resolveGraphQLEnhancerRuntime(info: any, context: any, needsRuntime: boolean): GraphQLEnhancerRuntime | undefined;\n- function resolveGraphQLRequest(context: any, runtime?: GraphQLEnhancerRuntime): any;\n- function Resolver(): ClassDecorator;\n- const RESOLVER_METADATA = \"graphql:resolver\";\n- const RESOLVER_NAME_METADATA = \"graphql:resolverName\";\n- interface ResolverMethodMetadata { methodName, typeFn?, options }\n- interface ResolverOptions { isAbstract? }\n- const Root: (options?: ArgsOptions | string) => ParameterDecorator;\n- const ROOT_METADATA = \"graphql:root\";\n- class SchemaBuilder { addResolver(), build(), schemaGraph() }\n- interface SchemaGraph { nodes, edges }\n- interface SchemaGraphEdge { from, to, via }\n- interface SchemaGraphNode { name, kind, fields, type }\n- function Subscription(): MethodDecorator;\n- const SUBSCRIPTION_METADATA = \"graphql:subscription\";\n- type SubscriptionHandler\n- interface SubscriptionOptions extends QueryOptions { filter?, resolve? }\n- interface TypeOptions { name?, description?, isAbstract?, interfaces? }\n- interface WebSocketServerOptions { schema, context?, request, socket, onConnect?, onDisconnect?, keepAlive? }\n- function withFilter<T, TContext = any>(asyncIteratorFn: (rootValue: any, args: any, context: TContext, info: any) => AsyncIterator<T>, filterFn: (payload: T,...\n\n### orbit-validation\n_@galaxy-stack/orbit-validation@0.1.12 \u2014 21 exported symbols, copied from its dist/*.d.ts._\n\n- applyTransforms (re-exported)\n- createZodDto (re-exported)\n- DefaultValue (re-exported)\n- ToArray (re-exported)\n- ToBoolean (re-exported)\n- ToDate (re-exported)\n- ToFloat (re-exported)\n- ToInt (re-exported)\n- ToLowerCase (re-exported)\n- ToNumber (re-exported)\n- ToUpperCase (re-exported)\n- Transform (re-exported)\n- TRANSFORM_METADATA (re-exported)\n- TransformFn (re-exported)\n- TransformOptions (re-exported)\n- Trim (re-exported)\n- ValidationPipe (re-exported)\n- ValidationPipeOptions (re-exported)\n- ValidationScope (re-exported)\n- ZodSchema (re-exported)\n- ZodValidationPipe (re-exported)\n\n### orbit-microservices\n_@galaxy-stack/orbit-microservices@0.1.11 \u2014 36 exported symbols, copied from its dist/*.d.ts._\n\n- function Client(options?: ClientOptions): PropertyDecorator;\n- const CLIENT_METADATA: unique symbol;\n- interface ClientAsyncRegistration { name, useFactory, transport?, options?, inject? }\n- interface ClientOptions { transport?, options?, host?, port? }\n- abstract class ClientProxy { connect(), close(), send(), emit() }\n- interface ClientRegistration { name, transport?, options?, host?, port? }\n- class ClientsModule { register(), registerAsync() }\n- interface Closeable { close() }\n- function Ctx(): ParameterDecorator;\n- interface CustomTransportStrategy extends Closeable { listen() }\n- function EventPattern<T = string>(pattern: T): MethodDecorator;\n- function getTransport(transport: Transport): { server: any; client: any; } | undefined;\n- function GrpcMethod(service?: string, method?: string): MethodDecorator;\n- function GrpcStreamMethod(service?: string, method?: string): MethodDecorator;\n- interface IncomingMessage<T = any> { pattern, data, id? }\n- interface MessageContext { getPattern(), getData(), getArgs() }\n- interface MessageHandler<TData = any, TResult = any>\n- function MessagePattern<T = string>(pattern: T): MethodDecorator;\n- class MicroserviceFactory { create() }\n- interface MicroserviceOptions { transport?, options? }\n- interface OutgoingMessage<T = any> { response, id?, err?, isDisposed? }\n- interface PacketId { id }\n- const PATTERN_HANDLER_METADATA: unique symbol;\n- const PATTERN_METADATA: unique symbol;\n- interface PatternMetadata { pattern, isEventHandler?, transport? }\n- function Payload(property?: string): ParameterDecorator;\n- interface PayloadOptions { type? }\n- interface ReadPacket<T = any> { pattern, data }\n- interface RedisOptions extends TransportOptions { host?, port?, password?, db? }\n- function registerTransport(transport: Transport, serverClass: new (options?: any) => Server, clientClass: new (options?: any) => ClientProxy): void;\n- abstract class Server implements CustomTransportStrategy { listen(), close(), addHandler(), getHandlers(), getHandlerByPattern() }\n- interface TcpOptions extends TransportOptions { host?, port? }\n- enum Transport\n- const TRANSPORT_METADATA: unique symbol;\n- interface TransportOptions { host?, port?, retryAttempts?, retryDelay? }\n- interface WritePacket<T = any> { err?, response?, isDisposed? }\n\n### orbit-swagger\n_@galaxy-stack/orbit-swagger@0.1.12 \u2014 58 exported symbols, copied from its dist/*.d.ts._\n\n- const API_BEARER_AUTH_METADATA = \"swagger:bearerAuth\";\n- const API_BODY_METADATA = \"swagger:body\";\n- const API_EXCLUDE_METADATA = \"swagger:exclude\";\n- const API_OPERATION_METADATA = \"swagger:operation\";\n- const API_PARAM_METADATA = \"swagger:param\";\n- const API_PROPERTY_METADATA = \"swagger:property\";\n- const API_RESPONSE_METADATA = \"swagger:response\";\n- const API_SECURITY_METADATA = \"swagger:security\";\n- const API_TAGS_METADATA = \"swagger:tags\";\n- function ApiBadRequestResponse(options?: Omit<ApiResponseOptions, 'status'>): MethodDecorator;\n- function ApiBearerAuth(name?: string): ClassDecorator & MethodDecorator;\n- function ApiBody(options: ApiBodyOptions): MethodDecorator;\n- interface ApiBodyOptions { description?, required?, type?, isArray?, schema? }\n- function ApiCreatedResponse(options?: Omit<ApiResponseOptions, 'status'>): MethodDecorator;\n- function ApiExcludeController(): ClassDecorator;\n- function ApiExcludeEndpoint(): MethodDecorator;\n- function ApiForbiddenResponse(options?: Omit<ApiResponseOptions, 'status'>): MethodDecorator;\n- function ApiInternalServerErrorResponse(options?: Omit<ApiResponseOptions, 'status'>): MethodDecorator;\n- function ApiNotFoundResponse(options?: Omit<ApiResponseOptions, 'status'>): MethodDecorator;\n- function ApiOkResponse(options?: Omit<ApiResponseOptions, 'status'>): MethodDecorator;\n- function ApiOperation(options: ApiOperationOptions): MethodDecorator;\n- interface ApiOperationOptions { summary?, description?, operationId?, deprecated? }\n- function ApiParam(options: ApiParamOptions): MethodDecorator;\n- interface ApiParamOptions { name, description?, required?, type?, enum?, example?, in? }\n- function ApiProperty(options?: ApiPropertyOptions): PropertyDecorator;\n- function ApiPropertyOptional(options?: Omit<ApiPropertyOptions, 'required'>): PropertyDecorator;\n- interface ApiPropertyOptions { description?, required?, type?, isArray?, enum?, default?, example?, minimum?, maximum?, minLength?, maxLength?, pattern?, nul...\n- function ApiQuery(options: ApiQueryOptions): MethodDecorator;\n- interface ApiQueryOptions extends Omit<ApiParamOptions, 'in'>\n- function ApiResponse(options: ApiResponseOptions): MethodDecorator;\n- interface ApiResponseOptions { status, description?, type?, isArray?, schema? }\n- function ApiSecurity(name: string, scopes?: string[]): ClassDecorator & MethodDecorator;\n- function ApiTags(...tags: string[]): ClassDecorator & MethodDecorator;\n- function ApiUnauthorizedResponse(options?: Omit<ApiResponseOptions, 'status'>): MethodDecorator;\n- class DocumentBuilder { setTitle(), setDescription(), setVersion(), setTermsOfService(), setContact(), setLicense(), addServer(), setExternalDoc(), addTag(),...\n- interface OpenAPIComponents { schemas?, responses?, parameters?, requestBodies?, headers?, securitySchemes? }\n- interface OpenAPIDocument { openapi, info, servers?, paths, components?, security?, tags?, externalDocs? }\n- interface OpenAPIExample { summary?, description?, value?, externalValue? }\n- interface OpenAPIExternalDocs { description?, url }\n- interface OpenAPIHeader { description?, required?, schema? }\n- interface OpenAPIInfo { title, description?, termsOfService?, contact?, name?, url?, email?, license?, name, version }\n- interface OpenAPIMediaType { schema?, example?, examples? }\n- interface OpenAPIOAuthFlow { authorizationUrl?, tokenUrl?, refreshUrl?, scopes }\n- interface OpenAPIOAuthFlows { implicit?, password?, clientCredentials?, authorizationCode? }\n- interface OpenAPIOperation { operationId?, summary?, description?, tags?, parameters?, requestBody?, responses, security?, deprecated? }\n- interface OpenAPIParameter { name, in, description?, required?, deprecated?, schema?, example? }\n- interface OpenAPIPathItem { summary?, description?, get?, post?, put?, patch?, delete?, options?, head?, trace?, parameters? }\n- interface OpenAPIRequestBody { description?, required?, content }\n- interface OpenAPIResponse { description, headers?, content? }\n- interface OpenAPISchema { type?, format?, title?, description?, default?, nullable?, enum?, items?, properties?, required?, additionalProperties?, allOf?, on...\n- interface OpenAPISecurityRequirement\n- interface OpenAPISecurityScheme { type, description?, name?, in?, scheme?, bearerFormat?, flows?, openIdConnectUrl? }\n- interface OpenAPIServer { url, description?, variables?, default, enum? }\n- interface OpenAPITag { name, description?, externalDocs? }\n- interface SwaggerDocumentOptions { include?, exclude?, extraModels?, ignoreGlobalPrefix?, deepScanRoutes?, operationIdFactory? }\n- class SwaggerExplorer { exploreControllers() }\n- class SwaggerModule { createDocument(), setup(), getDocument() }\n- interface SwaggerModuleOptions { path?, useGlobalPrefix?, jsonDocumentUrl?, yamlDocumentUrl?, swaggerUiEnabled? }\n\n### Compiled against\n_Generated from: orbit-core@0.3.1, orbit-common@0.2.0, orbit-database@0.1.12, orbit-security@0.1.11, orbit-throttler@0.1.12, orbit-graphql@0.1.17, orbit-validation@0.1.12, orbit-microservices@0.1.11, orbit-swagger@0.1.12._\n\nIf a project installs a different version, the declarations of *that* install win for the delta. Call `orbit_environment` to see the difference in one call, then report a genuinely missing symbol as a knowledge gap instead of silently re-deriving the whole surface.";

// src/knowledge.ts
var KNOWLEDGE = [
  {
    id: "module-pattern",
    title: "Module pattern",
    summary: "Organize features into @Module classes with imports/providers/controllers/exports.",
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
- Dynamic modules built from the same module class collide: the module scanner caches compiled modules by their \`module\` metatype, so two dynamic modules whose \`.module\` is the same class keep only the first one's providers (measured with DatabaseModule.forRoot + forFeature, and with two forFeature calls, still on orbit-core 0.3.0). See topic "pitfalls".
- \`@Global()\` on a module class (from @galaxy-stack/orbit-core), or \`global: true\` on a dynamic module, exports its providers to every module in the tree transitively (measured on 0.3.0: a \`@Global()\` helper imported by a feature module resolved in the root module). Global enhancer providers use the \`APP_GUARD\` / \`APP_PIPE\` / \`APP_INTERCEPTOR\` / \`APP_FILTER\` tokens from orbit-core (see topic "recipes").`
  },
  {
    id: "controller-pattern",
    title: "Controller and route decorators",
    summary: "@Controller for the path prefix; @Get/@Post/@Put/@Patch/@Delete for routes; @Body/@Param/@Query from orbit-common for inputs.",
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

- Route and DI decorators (\`Controller/Get/Post/Put/Patch/Delete/Module/Injectable/Inject/Optional/Scope\`) come from @galaxy-stack/orbit-core. Parameter/method decorators (\`Body/Param/Query/Headers/Req/Res/HttpCode/UsePipes/UseGuards/UseFilters/UseInterceptors/Catch\`) come from @galaxy-stack/orbit-common; on orbit-core 0.3.0 they are ALSO re-exported from @galaxy-stack/orbit-core (measured: \`core.Body === common.Body\`), so either import works there. On 0.2.4 and earlier importing \`Body\` from orbit-core throws \`Export named 'Body' not found\` \u2014 importing from orbit-common works on all versions.
- Both \`@Controller('users')\` and \`@Controller('/users')\` match \`/users\`. Prefixing belongs on the controller path; Orbit has no \`app.setGlobalPrefix()\`.
- Return values are serialized to JSON automatically. Throwing an HttpException subclass (or a common exception such as NotFoundException) sets the status code; see topic "pitfalls" for @HttpCode version differences.
- \`@Res() res\` injects an \`OrbitResponse\` controller (\`status(code)\`, \`header(name, value)\`, \`setHeader\`, \`getHeader\`, \`removeHeader\`, \`json(body)\`, \`send(body)\`, \`end()\`, \`redirect(url, status?)\`, \`sent\`). Returning \`undefined\` after \`res.status(202)\` answers 202; returning a JSON object with \`@Res()\` answers 200 and only the headers set on \`res\` are merged (measured on 0.3.0). Method decorators \`@HttpCode(n)\`, \`@Header(name, value)\`, \`@Redirect(url?, statusCode?)\` and \`@Render(template)\` are re-exported from orbit-core on 0.3.0; \`@Render\` answers 501 unless a view engine is configured.
- Use \`@Req() request: Request\` (orbit-common) plus \`@Inject(DATA_SOURCE)\` when a handler needs raw request data or the database.`
  },
  {
    id: "di-pattern",
    title: "Dependency injection",
    summary: "@Injectable classes are resolved by constructor; scopes are DEFAULT, REQUEST and TRANSIENT \u2014 since orbit-core 0.3.0 REQUEST is per HTTP request (shared within one request, fresh across requests) and @Inject(REQUEST) resolves the Web Request.",
    content: `Mark providers with @Injectable() and inject them through constructor parameters, or with @Inject(token) for string/symbol tokens:

\`\`\`ts
import { Injectable, Inject, Scope } from '@galaxy-stack/orbit-core';
import { DATA_SOURCE, BunDataSource } from '@galaxy-stack/orbit-database';

@Injectable({ scope: Scope.DEFAULT }) // default: one instance per container
export class UserService {
  constructor(@Inject(DATA_SOURCE) private readonly db: BunDataSource) {}
}
\`\`\`

Scope semantics measured on the published @galaxy-stack/orbit-core@0.3.1 (0.3.0 differences called out):
- \`Scope.DEFAULT\` \u2014 one instance per container; repeated \`resolve()\` returns the same object. A DEFAULT provider that injects the \`REQUEST\` token or depends (directly or transitively) on a REQUEST-scoped provider becomes effectively REQUEST-scoped.
- \`Scope.REQUEST\` \u2014 inside an HTTP request the container uses a per-request store (\`AsyncLocalStorage\`, entered by \`RequestHandler\`): the controller, its injected providers and \`@Inject(REQUEST)\` share one instance, and the next request gets a fresh one. Outside a request scope \`container.resolve()\` creates a fresh instance on each call.
- \`Scope.TRANSIENT\` \u2014 a fresh instance on every injection / resolve.
- **Fixed in 0.3.1 (not in 0.3.0):** (a) a provider or controller that injects \`REQUEST\` is automatically request-scoped \u2014 no \`@Injectable({ scope: Scope.REQUEST })\` needed; on 0.3.0 it stayed a DEFAULT singleton and leaked the first request's instance; (b) a \`useExisting\` alias inherits its target's effective scope (on 0.3.0 an alias of a REQUEST provider was cached as a singleton \u2014 this broke \`{ provide: APP_GUARD, useExisting: RequestScopedGuard }\`); (c) \`Container.getEffectiveScope(token)\` is public and returns \`Scope.REQUEST\` / \`DEFAULT\` / \`TRANSIENT\`, or \`undefined\` for an unknown token (on 0.3.0 it was private); (d) \`OrbitFactory.create\` registers the \`OrbitApplication\` instance in the container (\`container.has(OrbitApplication) === true\`, \`await container.resolve(OrbitApplication) === app\`), so non-HTTP handlers can read imperative globals.

\`@Inject(REQUEST)\` works on 0.3.0+: inside a request it resolves to the Web \`Request\` object (measured: \`request instanceof Request === true\` and the URL matched the request); outside a request scope resolving \`REQUEST\` throws "The REQUEST token is only available inside a request scope.". On 0.2.4 and earlier there was no per-request store \u2014 two \`resolve()\` calls in the same request returned different \`Scope.REQUEST\` instances \u2014 so keep request data as method arguments if the app must also run on those versions. On 0.3.1 the REQUEST token can also be bound manually with \`container.runWithRequestScope(async () => { container.setRequestValue(REQUEST, request); ... })\`.

- Constructor parameter types come from \`emitDecoratorMetadata\`. A project without that compiler option must use explicit \`@Inject(token)\` decorators.
- \`@Optional()\` marks a parameter whose missing provider resolves to \`undefined\` (measured: no boot error for an unregistered optional dependency).
- An unregistered class decorated with \`@Injectable()\` is auto-registered on first resolution (measured on 0.3.0: a controller injecting an unregistered \`@Injectable()\` service answered 200). An unregistered class WITHOUT \`@Injectable()\`, or an unknown token, throws \`No provider found for ...\` (measured: 500 / boot error). Register providers in a module and export them to share them across modules.
- \`@Global()\` class modules (and dynamic modules with \`global: true\`) are visible transitively: a provider exported by a \`@Global()\` module resolves from any module in the tree (verified on 0.3.0).`
  },
  {
    id: "graphql-pattern",
    title: "GraphQL resolvers and security",
    summary: "@Resolver/@Query/@Mutation build the schema; GraphQLModule provides GraphQLHandler but does not mount HTTP. orbit-graphql 0.1.17 executes guards/interceptors and Orbit parameter decorators for every field; 0.1.16 fixed resolver DI, @ResolveField, @InputType naming and ID/Int/Float symbols; 0.1.15 and earlier had those traps.",
    content: `GraphQLModule.forRoot() builds an executable schema and registers a \`GraphQLHandler\` provider. It does NOT attach HTTP routes itself \u2014 resolve the handler and forward \`/graphql\` requests from \`main.ts\`:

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
// main.ts \u2014 GraphQLModule does not mount itself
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
- **Resolver DI works on 0.1.16 when resolvers are listed in \`GraphQLModule.forRoot({ resolvers: [...] })\`:** forRoot registers every entry as a provider, injects the resolved instances into the schema factory, and passes instances to \`buildSchema\` (a plain class you pass yourself to \`buildSchema\` is constructed with \`new\`, but forRoot-provided resolvers are container instances). Constructor injection resolved services from the resolver's own module and from imported modules (measured: resolver in forRoot + \`ProductModule\` exporting the service \u2192 \`listProduct\` returned the service-backed rows). Keep the \`= new Service()\` default if the resolver may also be instantiated outside DI. On 0.1.15 and earlier resolvers were constructed with \`new Resolver()\` and constructor DI was NOT injected.
- **\`@ResolveField\` is wired on 0.1.16 for fields DECLARED on the \`@ObjectType\` with \`@Field()\`:** the resolver method replaces that field's resolver (measured: declared nullable \`label\` returned \`resolved:<id>\`). An undeclared field name is ignored. Resolver arguments are NOT added to the schema (querying \`args\` fails with \`Unknown argument\`), but \`@Parent()\` and \`@Loader()\` work. On 0.1.15 and earlier \`@ResolveField\` was not wired at all.
- **\`@Field()\` without a type function:** on 0.1.16 \`design:type\` IS read \u2014 \`string\` \u2192 String, \`number\` \u2192 Float, \`boolean\` \u2192 Boolean, \`Date\` \u2192 DateTime (serialized ISO-8601, measured \`"2024-01-02T03:04:05.000Z"\`). Array properties are NOT turned into lists by \`design:type\` (measured: \`@Field() tags: string[]\` typed as String and failed on a list value) \u2014 write \`@Field(() => [String])\` or \`@Field(() => [SomeObjectType])\` explicitly. On 0.1.15 and earlier \`design:type\` was ignored and every untyped \`@Field()\` was String.
- **Type functions:** \`() => SomeObjectType\`, \`() => [SomeObjectType]\`, \`() => ID\` / \`Int\` / \`Float\` (exported symbols work on 0.1.16), \`() => 'ID'\` / \`'Int'\` / \`'Float'\` string literals also work, and \`String\` / \`Number\` (Float) / \`Boolean\`. Passing the exported \`ID\` / \`Int\` / \`Float\` symbols crashed schema building on 0.1.15 (\`Reflect.getMetadata\` TypeError) \u2014 use the literals only if you must support <= 0.1.15.
- **\`@InputType()\` naming on 0.1.16:** bare \`@InputType()\` keeps the class name (\`CreateGreetingInput\` \u2192 \`CreateGreetingInput\`), and \`@InputType('CreateGreeting')\` exposes exactly \`CreateGreeting\` (no suffix added). On 0.1.15 and earlier both appended \`Input\` (\`@InputType()\` on \`CreateXInput\` became \`CreateXInputInput\`, \`@InputType('CreateX')\` became \`CreateXInput\`).
- **\`@Args('input', { type: () => CreateGreetingInput })\`** is required to expose an input object; \`@Args('id', { type: () => ID })\` is ID. \`@Args('text')\` with no type infers from \`design:paramtypes\` (String when unknown).
- **Never give a resolver instance property the same name as a query/mutation method.** The builder dispatches \`resolver[metadata.methodName]\`; a same-named array property breaks the call. Keep storage under a different name (e.g. \`items\`).
- **DataLoader:** use \`createDataLoader(batchFn)\` in \`loaders\` and \`@Loader('name') loader: DataLoader\`. The exported \`DataLoader\` class constructor expects an options object (\`new DataLoader({ batchFn })\`), so \`new DataLoader(batchFn)\` inside a loader factory does not work. Loader factories run per request.
- **\`@Context()\`** receives \`{ request, loaders }\` (measured keys: \`request\`, \`loaders\`); \`@Loader\` resolves from that per-request context.
Guards, interceptors and parameter decorators on orbit-graphql@0.1.17 (measured):
- **Guards and interceptors are executed for every resolver field** (queries, mutations, \`@ResolveField\`, subscriptions and raw \`graphql()\`/\`subscribe()\`): \`APP_GUARD\`/\`APP_INTERCEPTOR\` providers, \`app.useGlobalGuards()\`/\`useGlobalInterceptors()\`, module options \`guards\`/\`interceptors\`, resolver class decorators, then method decorators. On 0.1.16 and earlier \`@UseGuards()\` was metadata only \u2014 authorization had to live in resolvers or the context factory.
- **Auth works unchanged:** \`AuthModule.forRoot({ jwt: { secret } })\` + \`{ provide: APP_GUARD, useExisting: JwtAuthGuard }\` and \`@Public()\` / \`@Roles('admin')\` / \`@CurrentUser()\` on resolvers (\`@Public()\` beats \`@Roles()\`; \`@Roles('user','admin')\` is any-of). Raw \`graphql()\` and WebSocket subscriptions need a \`request\` in the context (\`contextValue: { request }\` / \`onConnect\` returning \`{ request: new Request(...) }\`); without it an auth guard rejects with \`No token provided\`.
- **Throttling works unchanged:** \`ThrottlerModule\` + \`{ provide: APP_GUARD, useExisting: ThrottlerGuard }\` or \`@UseGuards(ThrottlerGuard)\`, \`@Throttle(limit, ttl)\` / named map / \`@SkipThrottle()\` on resolvers; headers \`X-RateLimit-*\` and \`Retry-After\` are written on the GraphQL HTTP response and a rejected field carries \`extensions: { code: 'TOO_MANY_REQUESTS', statusCode: 429, retryAfter, throttler }\`. Each field has its own key.
- **Errors stay HTTP 200 with an \`errors\` array.** Guard/interceptor \`HttpException\` errors map to \`extensions\`: 401 \`UNAUTHENTICATED\`, 403 \`FORBIDDEN\`, 404 \`NOT_FOUND\`, 409 \`CONFLICT\`, 418 \`HTTP_418\`, 429 \`TOO_MANY_REQUESTS\` (+ \`retryAfter\`, \`throttler\`). Root \`@Query\` fields are non-null by default, so a rejected root field yields \`data: null\`; a nullable field (\`@Field({ nullable: true })\`) yields partial data with the field null. A resolver-thrown plain \`Error\` has no \`extensions\`; pre-set \`extensions\` (e.g. a \`GraphQLError\` code) are preserved verbatim.
- **ExecutionContext for guards/interceptors:** \`getType() === 'graphql'\`, \`getClass()\`/\`getHandler()\` are the resolver class/method, \`getRequest()\` is the HTTP \`Request\`, \`getResponse()\` is the per-request \`OrbitResponse\` (headers merge into the response), \`switchToRpc()\` exposes \`getData()\`/\`getContext()\`, \`switchToWs()\` exposes the subscription field name as \`getPattern()\`.
- **Orbit parameter decorators resolve on resolvers:** \`@Req()\`, \`@Res()\`, \`@Headers()\` / \`@Headers('X-Foo')\`, \`@Ip()\` (first \`X-Forwarded-For\` else \`'unknown'\`), \`@HostParam()\`/\`'host'\` (URL hostname), \`'hostname'\` (\`Host\` header), \`'sub'\` (first hostname label), \`@Session()\` (fresh per request; a guard may seed \`request.__session\`), \`createParamDecorator(fn)\` (\`(data, executionContext)\`), and \`@CurrentUser()\` after auth guards. \`@Body\`/\`@Query\`/\`@Param\` have no GraphQL equivalent \u2014 use \`@Args()\`.
- **Request-scoped resolvers (needs orbit-core >= 0.3.1):** a resolver injecting \`REQUEST\` or depending on a \`Scope.REQUEST\` provider makes \`GraphQLHandler\` resolve a fresh handler per request. The router opens the request scope when the handler is mounted on a controller route (\`@Controller('graphql')\` + \`@Post() handle(@Req() request) { return this.handler.handle(request); }\`); from custom middleware wrap the call in \`container.runWithRequestScope(...)\` + \`setRequestValue(REQUEST, request)\`. On core 0.3.0 the handler falls back to the startup-resolved instance (\`The REQUEST token is only available inside a request scope.\` becomes a 500 if a REQUEST-scoped resolver is called from plain middleware).
- **\`app.useGlobalGuards()\` / \`useGlobalInterceptors()\` on GraphQL require orbit-core >= 0.3.1** (0.3.1 registers \`OrbitApplication\` in the container so the handler can read imperative globals); \`APP_GUARD\` providers, module options and resolver decorators work on 0.3.0 too.
- Exported for advanced use: \`GraphQLExecutionContext\`, \`createGraphQLExecutionContext\`, \`GraphQLEnhancerRuntime\`, \`resolveGraphQLEnhancerRuntime\`, \`registerGraphQLRuntime\`, \`getRegisteredGraphQLRuntime\`, \`attachGraphQLRuntime\`, \`enrichGraphQLError\`, \`normalizeGraphQLEnhancerError\`, \`graphQLStatusCodeToErrorCode\`, \`applyCommonParameterDecorators\`, \`GRAPHQL_RUNTIME_KEY\`.`
  },
  {
    id: "validation-pattern",
    title: "Validation with Zod",
    summary: "Bind a Zod schema with ZodValidationPipe (or ValidationPipe) via @UsePipes or an inline parameter pipe; @HttpCode masking is fixed since orbit-core 0.2.4.",
    content: `Validate request payloads with Zod. The CLI installs zod@4; both pipes accept the Zod v4 \`issues\` and the legacy v3 \`errors\` shape.

Import sources: route decorators \`Controller/Get/Post/Module\` and the pipe classes \`ValidationPipe/ZodValidationPipe\` come from @galaxy-stack/orbit-core; parameter and method decorators \`Body/Param/Query/HttpCode/UsePipes/UseGuards/UseFilters/Catch\` come from @galaxy-stack/orbit-common. On orbit-core 0.3.0 those decorators are also re-exported from @galaxy-stack/orbit-core, so importing \`Body\` from core works there; on 0.2.4 and earlier only @galaxy-stack/orbit-common exports them (\`Export named 'Body' not found\` from core). Importing from orbit-common works on every version.

Simple handler \u2014 bind the schema to the pipe at method level:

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
- \`new ZodValidationPipe(schema, scope?)\` \u2014 throws \`BadRequestException("Validation failed: <path>: <message>")\`. \`scope\` is optional (\`'body' | 'query' | 'param' | 'custom'\` or an array); only argument kinds matching the scope are transformed.
- \`new ValidationPipe({ schema, scope?, transform?, ... })\` \u2014 reads \`options.schema\` or \`metadata.metatype?.schema\` (\`createZodDto(schema)\` attaches \`.schema\`); \`transform\` defaults to true.

Rules:
- **Inline parameter pipes work on orbit-core 0.3.0 + orbit-common 0.2.0:** the parameter decorators take \`(data?, ...pipes)\`. \`@Body(undefined, new ZodValidationPipe(schema))\`, \`@Body('name', new ZodValidationPipe(nameSchema))\` and \`@Param('id', new ZodValidationPipe(idSchema))\` all validated correctly (measured: 200 valid, 400 \`Validation failed: ...\` invalid; \`@Body('name', pipe)\` received the property value, not the body). On 0.2.4 and earlier the parameter decorators accepted only the field name, so \`@Body(new ZodValidationPipe(...))\` passed the pipe instance as the data selector and silently disabled validation (measured on 0.3.0: the handler ran with \`undefined\`). Use \`@UsePipes\` at method/class level if the app must run on <= 0.2.4.
- Do NOT write \`@Body(new ZodValidationPipe(schema))\`: the first argument is the field selector \u2014 a pipe there is treated as a field name and validation is skipped. To validate the whole body inline write \`@Body(undefined, new ZodValidationPipe(schema))\`.
- \`@UsePipes\` is method/class level and runs for EVERY argument. When a handler mixes a validated body with \`@Param\`/\`@Query\` strings, pass the scope (\`new ZodValidationPipe(schema, 'body')\`) or write one pipe that checks \`metadata.type === 'body'\` and returns other kinds untouched.
- **\`@HttpCode(n)\` masked failure statuses in @galaxy-stack/orbit-core <= 0.2.3:** the shipped build used \`status: httpCode || response.status\`, so a handler decorated \`@HttpCode(201)\` answered 201 even when a pipe rejected the body or \`ThrottlerGuard\` rejected the request. Measured on 0.2.3: a rejecting pipe without \`@HttpCode\` answered 400; the same handler with \`@HttpCode(201)\` answered 201; throttling answered \`200,200,429,429\` without \`@HttpCode\` and 201,201,201 with it.
  **Fixed in 0.2.4 (still fixed in 0.3.0):** published \`orbit-core/dist/index.js\` computes \`const status = response.status >= 400 ? response.status : httpCode || response.status;\` \u2014 verify your install with \`orbit_environment\`. On 0.2.4+ use \`@HttpCode(201)\` normally; if you must support 0.2.3 or older, keep \`@HttpCode\` off any handler that can fail and return an explicit \`Response\` with the success status. Do not conclude that \`ZodValidationPipe\` or \`ValidationPipe\` is broken \u2014 it is not; the earlier "unreliable on Bun" note was a misdiagnosis of exactly this symptom.
- Invalid input returns 400 through \`BadRequestException\`.`
  },
  {
    id: "security-checklist",
    title: "Security checklist",
    summary: "Built-in secure headers, SecurityModule caveats, rate limiting, validation, GraphQL limits, AuthGuard wiring, sanitizers \u2014 verified against orbit-core@0.3.1, orbit-security@0.1.11, orbit-throttler@0.1.12 and orbit-auth@0.1.11.",
    content: `Minimum hardening for an Orbit backend, verified against orbit-core@0.3.1, orbit-security@0.1.11, orbit-throttler@0.1.12 and orbit-auth@0.1.11 (0.1.x/0.2.4-era differences called out where a package changed):

1. **Secure headers are already on by default.** \`OrbitFactory.create(AppModule, { security: false })\` disables them; \`OrbitFactory.create(AppModule, { security: { frameguard: 'DENY', hsts: { maxAge: 31536000 } } })\` customizes them. Defaults: \`X-Frame-Options: SAMEORIGIN\`, \`Strict-Transport-Security: max-age=15552000; includeSubDomains\`, \`X-Content-Type-Options: nosniff\`, \`Referrer-Policy: no-referrer\`, \`Cross-Origin-Opener-Policy: same-origin\`, \`Cross-Origin-Resource-Policy: same-origin\`, \`X-Permitted-Cross-Domain-Policies: none\`, \`X-DNS-Prefetch-Control: off\`, \`Origin-Agent-Cluster: ?1\`. This option uses \`SecureHeaderOptions\` from orbit-common, where \`frameguard\` is the string \`'DENY' | 'SAMEORIGIN' | false\` \u2014 passing \`{ action: 'deny' }\` (the Helmet shape) writes the literal \`[object Object]\` header. Keep \`frameguard\` a string here.
2. **SecurityModule.forRoot(...) does not apply middleware for you.** It only registers providers (\`SECURITY_MODULE_OPTIONS\`, \`CryptoUtils\`, \`HelmetMiddleware\`, \`CsrfMiddleware\`). Nothing calls \`HelmetMiddleware.use\` or \`CsrfMiddleware.use\`, so passing \`helmet\` or \`csrf\` options changes no response until you mount the middleware yourself. \`helmet\` and \`csrf\` take an options object or \`false\`, never \`true\` (\`helmet?: HelmetOptions | false\`, \`csrf?: CsrfOptions | false\`). Option members are in the generated surface: \`{ symbol: 'SecurityModuleOptions' }\`, \`{ symbol: 'CsrfOptions' }\`, \`{ symbol: 'HelmetOptions' }\`, \`{ symbol: 'CorsOptions' }\`.
3. **\`HelmetMiddleware\` and \`CsrfMiddleware\` still cannot be mounted as-is in 0.1.11.** Both implement a 3-argument \`use(req, res, next)\`, but the core middleware pipeline calls middleware as \`(request, next)\` and expects a \`Response\`. \`app.use(new HelmetMiddleware())\` and \`consumer.apply(HelmetMiddleware).forRoutes('*')\` throw \`TypeError: next is not a function\` and answer **500** (measured on 0.1.11). The built-in core secure headers above already cover the OWASP headers; for extra headers write a 2-arg middleware (a class with \`use(request, next)\` or a function \`(request, next) => Promise<Response>\`), which does work via \`app.use\` and \`consumer.apply\`.
4. **App-level rate limiting works through \`rateLimit()\`.** \`const limiter = rateLimit({ windowMs: 60_000, maxRequests: 100 })\` then \`app.use(limiter.createMiddleware())\` or \`consumer.apply(limiter.createMiddleware()).forRoutes('*')\` \u2014 both verified. Without a key it returns 429 \`{ statusCode: 429, message: 'Too many requests, please try again later.', error: 'Too Many Requests' }\` with \`Retry-After\`. \`tokenBucket()\` exposes the same \`createMiddleware()\`.
5. **Per-route throttling:** \`ThrottlerModule.forRoot({ ttl: 60, limit: 100 })\` (global) plus \`@UseGuards(ThrottlerGuard)\` and \`@Throttle(limit, ttl)\` from @galaxy-stack/orbit-throttler. **On 0.1.11 \`ThrottlerException\` extends \`HttpException\` (status 429), so the pipeline maps it automatically:** measured 429 \`{"statusCode":429,"message":"Too Many Requests"}\` with no filter. A \`@UseFilters\` filter is optional and only needed for a custom 429 body; with one, keep the shape \`@Catch()\` catch-all + \`instanceof ThrottlerException\` + \`return undefined\` (that works both on 0.3.0, which matches \`@Catch(T)\` via \`instanceof\`, and on 0.2.4 and earlier, which ignored \`@Catch\` metadata and ran every attached filter). On throttler 0.1.10 \`ThrottlerException\` extended \`Error\`, so a filter was mandatory to avoid a 500. The default tracker on 0.1.11 reads Web \`Request\` \`Headers\` and the first \`x-forwarded-for\` IP (then \`x-real-ip\`) \u2014 measured: different \`X-Forwarded-For\` clients get separate buckets, same IP hits 429, and \`X-RateLimit-Limit\`, \`X-RateLimit-Remaining\`, \`X-RateLimit-Reset\` and \`Retry-After\` are written on the response (0.1.10's tracker read \`headers['x-forwarded-for']\` on a \`Headers\` object, so every client shared one \`'unknown'\` bucket). Pass \`getTracker\` only for a custom key.
6. **Validation:** \`@UsePipes(new ZodValidationPipe(schema, 'body'))\` or \`new ValidationPipe({ schema, scope: 'body' })\` on every write handler, or an inline parameter pipe \`@Body(undefined, new ZodValidationPipe(schema))\` on orbit-core 0.3.0. Never \`@Body(new ZodValidationPipe(schema))\` \u2014 the first argument is the field selector, so validation is skipped. Details in topic \`validation-pattern\`.
7. **GraphQL:** introspection and playground off in production, \`security: { maxDepth: 10, maxComplexity: 1000, maxAliases: 30 }\`, and mount the handler explicitly (see topic \`graphql-pattern\`). On orbit-graphql 0.1.17 guards and interceptors run for every resolver field \u2014 register \`{ provide: APP_GUARD, useExisting: JwtAuthGuard }\` / \`ThrottlerGuard\` and use \`@Public()\`, \`@Roles()\`, \`@CurrentUser()\`, \`@Throttle()\` on resolvers instead of hand-rolling auth inside them (raw \`graphql()\` and WebSocket subscriptions need a \`request\` in the context).
8. **JWT auth on orbit-auth@0.1.11:** \`AuthModule.forRoot({ jwt: { secret: process.env.JWT_SECRET } })\`, then \`@UseGuards(AuthGuard)\` (or the DI-provided \`JwtAuthGuard\`, both exported by orbit-auth 0.1.11; the strategy subclasses \`LocalAuthGuard\` / \`GoogleAuthGuard\` do not exist). **The default \`extractToken\` now reads Web \`Request\` headers** (\`Authorization: Bearer <token>\` worked with no custom extractor \u2014 measured 200 on a protected route; on 0.1.10 the default returned \`'No token provided'\`, so a custom \`extractToken\` was needed there). \`UnauthorizedException\` and \`ForbiddenException\` from orbit-auth extend core \`HttpException\` on 0.1.11, so the pipeline maps them to 401/403 with no filter (measured; on 0.1.10 they extended \`Error\` and answered 500 without a filter). \`@Public()\` and \`@Roles('admin')\` work (verified: public 200, admin 200, wrong role 403 "Insufficient permissions", bad token 401 "Invalid token", no token 401). \`@CurrentUser()\` resolves \`request.user\` on 0.1.11 (measured: the decoded payload arrived in the handler; on 0.1.10 it was metadata-only and \`undefined\`). \`jose\` is a peer dependency of @galaxy-stack/orbit-auth and must be installed.
9. **Never log secrets; store JWT secrets in env (\`ConfigModule\` / \`process.env\`).**
10. **Sanitize stored HTML with orbit-security functions:** \`sanitizeHtml(input, options)\`, \`stripHtml(input)\`, \`escapeHtml\`, \`sanitizeString\`, \`sanitizeObject\`, or the pipes \`SanitizationPipe\`, \`XssPipe\`, \`SqlInjectionPipe\`. Measured: \`new SanitizationPipe().transform('<script>alert(1)</script>hello')\` returns \`'hello'\`; \`SqlInjectionPipe\` throws \`'SQL injection attempt detected'\`. There is no \`Sanitizer\` export and no \`ApiKeyGuard\`; API keys use \`createApiKeyManager().createMiddleware()\` (see the recipes topic).`
  },
  {
    id: "database-pattern",
    title: "Database and repository",
    summary: "DatabaseModule (Drizzle) with BunDataSource, DrizzleRepository and @Transactional \u2014 plus the module-cache trap (through 0.1.11 / core 0.3.0) that breaks forFeature alongside forRoot.",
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
// member.entity.ts \u2014 decorators describe the entity; the Drizzle table drives the queries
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
// member.repository.ts \u2014 preferred concrete repository shape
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

**Critical trap in orbit-database@0.1.11 + orbit-core@0.3.0 (unchanged since 0.1.10/0.2.4): do NOT combine \`DatabaseModule.forRoot()\` with \`DatabaseModule.forFeature()\`.** The module scanner caches compiled modules by their \`module\` metatype, and every \`DatabaseModule\` dynamic module shares the \`DatabaseModule\` class, so only the first one is compiled. Measured on 0.3.0/0.1.11: with \`forRoot()\` and \`forFeature([Member], map)\` in one app, resolving \`'REPOSITORY_Member'\` fails with \`No provider found\` (also when \`forFeature\` is in an imported feature module); \`forFeature\` alone fails on missing \`Symbol(DATA_SOURCE)\`; two \`forFeature\` calls lose both repositories. \`DatabaseModule.forFeature(entities, tableMapping)\` also requires a \`Map\` (a plain object fails on \`.get\`). Working alternatives:
- Register the repository with a factory provider: \`{ provide: 'REPOSITORY_Member', useFactory: (ds: BunDataSource) => { ds.registerTable(Member, membersTable); return ds.getRepository(Member); }, inject: [DATA_SOURCE] }\` \u2014 verified end to end (resolve, \`create\`, \`update\`, \`findOne\`, HTTP list).
- Or inject \`DATA_SOURCE\` and construct \`new DrizzleRepository(ds.getDrizzle(), membersTable, Member)\` yourself \u2014 verified (\`findAll\` / \`create\`).
- \`@InjectRepository(Member)\` is metadata-only; the core container ignores it (\`Cannot resolve dependency at index 0\`). Use \`@Inject(DATA_SOURCE)\` or \`@Inject('REPOSITORY_Member')\`.

Other verified facts:
- \`DatabaseModule.forRoot({ type: 'sqlite', database: './app.db' })\` \u2014 SQLite uses \`database\` (or \`url\`), not \`filename\`; \`':memory:'\` works. Types: \`'postgres' | 'mysql' | 'sqlite' | 'libsql' | 'mongodb'\`, each lazy-loading its driver (\`pg\`/\`postgres\`, \`mysql2\`, \`@libsql/client\`, \`mongodb\`).
- \`BunDataSource\` methods: \`isInitialized\`, \`initialize()\`, \`destroy()\`, \`registerTable(entity, table)\`, \`getRepository(entity)\` (requires a registered table, else \`No table registered for entity\`), \`transaction(fn, options)\`, \`query(sql, params)\`, \`getDrizzle()\`, \`getClient()\`. Inject with \`@Inject(DATA_SOURCE)\`; \`BunDataSource\` is registered as \`useExisting: DATA_SOURCE\`.
- \`ds.transaction(fn, options)\` creates a separate \`BunDataSource\` wrapping the Drizzle transaction (verified: \`tx !== ds\`, \`tx.getDrizzle()\` exists) and passes it to \`fn\`; \`options\` supports \`isolationLevel\` and \`readOnly\`.
- \`@Transactional()\` on a service method reads \`this.dataSource || this._dataSource\`, opens a transaction and swaps \`this.dataSource\` to the tx datasource for the duration of the method. You must inject \`DATA_SOURCE\` and assign it to \`this.dataSource\` yourself \u2014 verified (\`@Transactional() async createTwice()\` returned the rows).
- \`DrizzleRepository<T>\` extends \`BaseRepository<T>\`: constructor \`(db, table, entityClass)\`; methods \`findAll/findOne/findBy/create/update/delete/count\` plus \`getQueryBuilder()\`, \`getRawDb()\`, \`getTable()\`. \`BaseRepository\`'s own constructor takes only \`entityClass\` and its \`db\` / \`table\` are abstract.
- Entities: \`@Entity('members')\` (or options), \`@PrimaryGeneratedColumn('increment' | 'uuid')\`, \`@PrimaryKey()\`, \`@Column(options)\`. Metadata keys \`ENTITY_METADATA\`, \`COLUMN_METADATA\`, \`PRIMARY_KEY_METADATA\`, \`REPOSITORY_METADATA\`, \`TRANSACTIONAL_METADATA\`.
- There is no \`DatabaseService\` export and no \`Repository<User>\` injectable class. \`createDataSource(options)\` returns a \`BunDataSource\` directly.
- Migrations are not automatic; see the migrations recipe in the recipes topic.`
  },
  {
    id: "testing-pattern",
    title: "Testing",
    summary: "OrbitFactory.create(AppModule, { port: 0 }) boots a real HTTP server; bun:test for unit tests, fetch on app.port for e2e. OrbitApplication has no handle().",
    content: `Unit-test providers directly; integration-test through a REAL HTTP server. There is no separate test factory and \`OrbitApplication\` has no \`handle()\` \u2014 OrbitFactory boots Bun.serve and you fetch it on the ephemeral port:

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
- A dev server is not verification evidence: test through \`fetch\` against \`app.port\` in the test process.`
  },
  {
    id: "package-map",
    title: "Package map",
    summary: "Orbit packages and what they provide; generated export inventory lives in the api-surface topic.",
    content: `Export surface: see the **api-surface** topic \u2014 it carries the declarations of orbit-core, orbit-common, orbit-database, orbit-security, orbit-throttler, orbit-graphql, orbit-validation, orbit-microservices and orbit-swagger, so \`node_modules\` does not have to be opened for them.

Core: orbit-core (DI, modules, controllers, pipeline, OrbitFactory, OrbitApplication, built-in secure headers), orbit-common (parameter/method decorators, exceptions, guards/pipes/filters/interceptors metadata, secure-header helpers), orbit-platform-bun (Bun adapter), orbit-config (env/config loader), orbit-validation (Zod DTO helpers/transforms).

Data: orbit-database (Drizzle data source + repositories, SQLite/Postgres/MySQL/LibSQL/Mongo drivers), orbit-cache (in-memory/Redis cache manager).

API: orbit-graphql (schema builder, GraphQLHandler, security rules, DataLoader context), orbit-graphql-federation, orbit-swagger (OpenAPI UI), orbit-websockets (gateway + pubsub).

Microservices: orbit-microservices (Server/ClientProxy/ClientsModule/MicroserviceFactory, @MessagePattern/@EventPattern) plus transports orbit-microservices-{tcp,redis,nats,rmq,kafka,grpc}.

Quality: orbit-auth (AuthModule, JwtService, AuthGuard, @Public/@Roles/@CurrentUser; jose peer), orbit-security (SecurityModule providers, Helmet/Csrf middleware, rateLimit, tokenBucket, ApiKeyManager, sanitizers), orbit-throttler, orbit-terminus (health), orbit-schedule (cron), orbit-logger, orbit-telemetry (OTel), orbit-observability (metrics/tracing), orbit-queue (job queue, memory + Redis drivers), orbit-event-bus (@OnEvent in-process bus, wildcards, priorities).

Tooling: orbit-cli (scaffold/generate/migrate), orbit-testing, orbit-devtools (dashboard), orbit-mcp (this AI guidance server), orbit-docs, vscode-snippets.

Note: only the packages listed in the api-surface topic have generated declaration sections; call \`orbit_knowledge_read({ symbol: "..." })\` to confirm whether a name is exported, and treat any package absent from the surface as a knowledge gap rather than guessing.`
  },
  {
    id: "microservices-pattern",
    title: "Microservices transports",
    summary: "MessagePattern/EventPattern handlers on a Server; ClientsModule + ClientProxy for TCP and 5 other transports. No Nest MessageHandler/EventHandler.",
    content: `Server side \u2014 decorators come from @galaxy-stack/orbit-microservices, and the transport package must be imported first so it registers itself:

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
// main.ts \u2014 there is no Orbit DI bootstrap for microservices (through orbit-microservices 0.1.11)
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
- Transports: TCP (zero deps), Redis, NATS, RabbitMQ, Kafka, gRPC \u2014 each in its own @galaxy-stack/orbit-microservices-* package. There is no \`MessageHandler\`, \`EventHandler\` or \`TcpTransport\` export in Orbit.`
  },
  {
    id: "api-surface",
    title: "API surface of every orbit package (generated)",
    summary: "Generated inventory of every export in @galaxy-stack/orbit-*: signatures, interface members and class methods, one section per package, with the versions it was copied from.",
    content: API_SURFACE_CONTENT
  },
  {
    id: "recipes",
    title: "Wiring recipes - verified against a real install",
    summary: "How the pieces fit together: application surface, global enhancers, middleware/CORS/static, security and throttling wiring, database install and migrations, request pipeline contracts.",
    content: `These recipes were verified end to end against a real install (orbit-core@0.3.1, orbit-common@0.2.0, orbit-security@0.1.11, orbit-throttler@0.1.12, orbit-database@0.1.12, orbit-auth@0.1.11, orbit-graphql@0.1.17). Claims measured on the previous wave (core 0.3.0 / throttler 0.1.11 / graphql 0.1.16) stay version-qualified where behaviour changed. The generated export inventory lives in the api-surface topic; when a signature here disagrees with your installed declarations, orbit_environment tells you in one call whether your version differs.

### Application API and global registration

- \`OrbitApplication\` (from \`OrbitFactory.create\`) exposes: \`use(middleware, { forRoutes?, exclude? })\`, \`enableCors(CorsOptions?)\`, \`useStaticAssets(Partial<StaticServeOptions>)\`, \`listen(port?)\`, \`close(signal?)\`, \`enableShutdownHooks()\`, \`onShutdown(cb)\`, \`useGlobalGuards(...guards)\`, \`useGlobalPipes(...pipes)\`, \`useGlobalInterceptors(...interceptors)\`, \`useGlobalFilters(...filters)\`, \`getGlobalEnhancers()\`, \`getContainer()\`, \`getServer()\`, \`getRoutes()\`, \`setRoutes()\`, \`setModules()\`, \`setMiddlewareConfigurations()\`.
- **Global enhancers are supported on orbit-core 0.3.0** (they did not exist on 0.2.4 and earlier). Two registration styles, both verified: provider tokens from @galaxy-stack/orbit-core \u2014 \`{ provide: APP_GUARD, useClass: AuthGuard }\` (also \`APP_PIPE\`, \`APP_INTERCEPTOR\`, \`APP_FILTER\`) \u2014 and the imperative \`app.useGlobalGuards(...)\` / \`useGlobalPipes(...)\` / \`useGlobalInterceptors(...)\` / \`useGlobalFilters(...)\`. Execution order is \`APP_*\` providers first, then \`useGlobal*()\` instances, then controller-level, then method-level (measured with two guards: \`APP_GUARD\` \u2192 \`useGlobalGuards\` \u2192 \`@UseGuards\`). A guard returning false from an \`APP_GUARD\` answered 403; an \`APP_PIPE\` transformed a query string; an \`APP_FILTER\` handled the exception and its \`@Catch(...)\` list was honoured.
- \`OrbitFactory.create(AppModule, { port, hostname?, logger?, cors?, security?, render? })\`: \`security\` is \`boolean | SecureHeaderOptions\` (defaults ON); \`security: false\` turns the built-in headers off. \`app.listen(port?)\` starts Bun.serve and sets \`app.port\`; \`port: 0\` lets the OS pick the port.
- \`app.getContainer()\` exposes \`resolve(token)\` / \`get(token)\` / \`has(token)\` / \`getEffectiveScope(token)\`. Useful for \`JwtService\`, \`DATA_SOURCE\`, \`GraphQLHandler\`, \`BunDataSource\`. Inside a request the container also exposes \`runWithRequestScope(fn)\`, \`getRequestStore()\`, \`setRequestValue(token, value)\`, \`getRequestValue(token)\`, \`isInRequestScope()\`. On 0.3.1 the app instance itself is registered: \`container.has(OrbitApplication)\` is true and \`await container.resolve(OrbitApplication) === app\`; \`getEffectiveScope\` is public and returns \`Scope.REQUEST\` for providers injecting \`REQUEST\` or depending on a request-scoped provider, and \`useExisting\` aliases inherit that scope.
### Middleware, CORS and static serving

- A module registers middleware by implementing \`NestModule\`: \`configure(consumer: MiddlewareConsumer)\` then \`consumer.apply(...).forRoutes('*')\`, narrowed with \`.exclude(...)\`. \`apply\` accepts \`MiddlewareFunction | MiddlewareClass | GalaxyMiddleware\`.
- **Working shapes (verified):** a function \`(request, next) => Promise<Response>\` (such as \`rateLimit({...}).createMiddleware()\` or \`createApiKeyManager().createMiddleware()\`), an instance/class whose \`use(request, next)\` returns a \`Response\`, or \`app.use(fn)\`. \`consumer.apply(TwoArgClass).forRoutes('*')\` resolves the class and calls \`use(request, next)\`.
- **Still broken in orbit-security 0.1.11:** \`HelmetMiddleware\` and \`CsrfMiddleware\` have \`use(req, res, next)\` \u2014 the pipeline passes \`(request, next)\`, so both throw \`TypeError: next is not a function\` and answer 500 from \`app.use(...)\` and from \`consumer.apply(...)\`. The core built-in secure headers already cover \`X-Frame-Options\`, \`HSTS\`, \`X-Content-Type-Options\`, \`Referrer-Policy\`, COOP, CORP, \`X-Permitted-Cross-Domain-Policies\` and \`X-DNS-Prefetch-Control\`; write a 2-arg middleware for anything else.
- \`CorsOptions = { origin?: string | string[] | boolean | ((origin: string) => boolean), methods?, allowedHeaders?, exposedHeaders?, credentials?, maxAge?, preflightContinue?, optionsSuccessStatus? }\`, passed as \`OrbitFactory.create(AppModule, { cors: { ... } })\` or \`app.enableCors(options)\` (which calls \`app.use(new CorsMiddleware(options))\`; the 2-arg \`CorsMiddleware\` works).
- \`StaticServeOptions = { root, prefix?, index?: string[], dotFiles?: 'allow'|'deny'|'ignore', maxAge?, immutable?, etag?, lastModified?, cacheMaxSize?, cacheTtl?, cacheDebug? }\`; \`app.useStaticAssets({ root: './public' })\`.

### Security and throttling wiring - trust the declarations, not the package READMEs

- \`orbit-security/README.md\` shows \`csrf: { enabled, tokenKey, cookieName }\`, but \`CsrfOptions\` is \`{ cookie?: { name?, path?, httpOnly?, secure?, sameSite?, maxAge? }, ignoreMethods?, getToken?, sessionKey? }\` \u2014 there is no \`enabled\` flag (omit \`csrf\` to disable) and the cookie name lives in \`cookie.name\`.
- **Throttler 0.1.12:** \`ThrottlerModuleOptions\` now accepts either the single-tier shorthand \`{ limit, ttl }\` or \`throttlers: [{ name?, limit, ttl }, ...]\` (entries require both \`limit\` and \`ttl\`; \`name\` defaults to \`'default'\`, must be unique and match \`[A-Za-z0-9_-]+\`; \`throttlers\` cannot be combined with top-level \`limit\`/\`ttl\`). Tiers are sorted by \`ttl\` ascending and the first exceeded tier rejects. \`@Throttle({ short: { limit, ttl } })\` targets named tiers, \`@SkipThrottle({ short: true })\` skips individual tiers, and flat \`@Throttle({ limit, ttl, keyGenerator?, getTracker?, skipIf?, ignoreUserAgents? })\` / \`@Throttle(limit, ttl)\` overrides the \`default\` tier (or every tier on a named-only config). \`limit\`/\`ttl\` may be functions resolved per request from the execution context; \`keyGenerator(context, suffix?)\` receives \`undefined\` for the default tier and the tier name otherwise; \`getTracker\` receives \`(request, context)\`. Per-tier headers are \`X-RateLimit-Limit-<tier>\`, \`X-RateLimit-Remaining-<tier>\`, \`X-RateLimit-Reset-<tier>\` and \`Retry-After-<tier>\` plus the standard \`Retry-After\`; \`ThrottlerException\` carries \`throttler\` and \`errorMessage(context, retryAfter, detail)\` receives \`{ throttler, limit, ttl, key, tracker, totalHits, timeToExpire, retryAfter }\`. On 0.1.11 and earlier none of those options existed. \`ThrottlerRedisStorage\` is the real export name (\`RedisThrottlerStorage\` never existed).
- \`SecurityModule.forRoot({ helmet: {...}, csrf: {...} })\` declares the option types above but **applies nothing**: the module only registers providers (\`SECURITY_MODULE_OPTIONS\`, \`CryptoUtils\`, \`HelmetMiddleware\`, \`CsrfMiddleware\`). Mounting those middlewares is broken in 0.1.11 (see above), so configure headers with the core \`security\` option and protect against CSRF with same-site cookies / an explicit 2-arg middleware.
- Guards: there is NO \`ApiKeyGuard\`. API keys are middleware: \`const manager = createApiKeyManager(); const { key } = await manager.generate('ci'); app.use(manager.createMiddleware())\` \u2014 verified 401 without \`x-api-key\` and 200 with it. \`ApiKeyManager\` also has \`validate\`, \`rotate\`, \`revoke\`, \`list\`, \`get\`, \`onRotation\`.
- Filters: on throttler 0.1.11 \`ThrottlerException\` extends \`HttpException\` (status 429), so a throttled request already answers 429 without a filter. Add a shared \`@UseFilters\` filter only to customize the body; keep it selective \u2014 on orbit-core 0.3.0 \`@Catch(T)\` matches via \`instanceof\` (non-matching filters are skipped), while 0.2.4 and earlier ignored \`@Catch\` metadata and ran every attached filter. The \`@Catch()\` catch-all + \`instanceof ThrottlerException\` + \`return undefined\` shape works on both.
- Custom throttler storage implements \`ThrottlerStorage { increment(key, ttl), get(key), reset(key) }\`.

### Database wiring \u2014 the concrete pattern

- SQLite lives in \`database\`, not \`url\`: \`DatabaseModule.forRoot({ type: 'sqlite', database: './app.db' })\` (\`':memory:'\` accepted), and \`drizzle-orm\` must be installed.
- **Do not use \`DatabaseModule.forFeature()\` together with \`DatabaseModule.forRoot()\` on orbit-database 0.1.11 + orbit-core 0.3.0 (the trap from 0.1.10/0.2.4 is still present).** Every \`DatabaseModule\` dynamic module shares the \`DatabaseModule\` class, and the scanner caches compiled modules by \`.module\`, so only the first one is compiled: \`No provider found for REPOSITORY_<Entity>\` (measured on 0.3.0/0.1.11: \`forRoot()\` + \`forFeature([Member], map)\` in one module, and \`forRoot()\` in the root module plus \`forFeature()\` in an imported feature module, both lose the repository; \`forFeature\` alone fails on \`Symbol(DATA_SOURCE)\`; two \`forFeature\` calls drop both). Register repositories explicitly instead:
  \`{ provide: 'REPOSITORY_Member', useFactory: (ds: BunDataSource) => { ds.registerTable(Member, membersTable); return ds.getRepository(Member); }, inject: [DATA_SOURCE] }\` (verified CRUD + HTTP), or \`new DrizzleRepository(ds.getDrizzle(), membersTable, Member)\` in a provider.
- Entities: \`@Entity('members')\`, \`@PrimaryGeneratedColumn('increment' | 'uuid')\`, \`@Column({ nullable?: boolean, ... })\`; the Drizzle table (\`sqliteTable(...)\`) is what queries run against.
- Repositories: prefer the concrete \`DrizzleRepository<T>\` (constructor \`(db, table, entityClass)\`) over hand-implementing \`BaseRepository<T>\`; it exposes \`findAll/findOne/findBy/create/update/delete/count\` plus \`getQueryBuilder()\`, \`getRawDb()\`, \`getTable()\`.
- Transactions: \`@Transactional()\` on a service method reads \`this.dataSource || this._dataSource\` and swaps it to the tx datasource for the method body (inject \`DATA_SOURCE\` and assign it to \`this.dataSource\`). Verified: \`@Transactional() async createTwice()\` returned committed rows. \`ds.transaction(fn, { isolationLevel?, readOnly? })\` passes a separate \`BunDataSource\` wrapping the Drizzle tx (\`tx !== ds\`).
- Data source: \`BunDataSource\` / \`createDataSource(options)\`; inject with \`@Inject(DATA_SOURCE)\`. \`@InjectRepository(Entity)\` is metadata-only and the core container ignores it (\`Cannot resolve dependency at index 0\`).
- See topic \`database-pattern\` for the full detail.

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

- The runtime hands an \`ExecutionContextImpl\` (one unified contract on 0.3.0). Measured: \`getArgs()\` returns the request/response/controller/handler list, \`getArgByIndex()\` and \`getType() === 'http'\` work \u2014 the earlier "two disagreeing ExceptionFilter interfaces / getArgs throws at runtime" trap is gone. Still type filter/host parameters as \`ArgumentsHost\` or \`any\` rather than relying on positional indexes.
- **\`getResponse()\` returns an \`OrbitResponse\` controller on 0.3.0, not \`null\`** (measured in guards, interceptors and filters; \`switchToHttp().getResponse() === getResponse()\`). It has \`status(code)\`, \`header(name, value)\`, \`setHeader\`, \`getHeader\`, \`removeHeader\`, \`json(body)\`, \`send(body)\`, \`end()\`, \`redirect(url, status?)\`, \`hasHeaders()\`, \`forEachHeader\`, \`toResponse()\`. Measured merge rules: headers set on it in a guard, interceptor or filter DO reach the response; a guard's \`status(202)\` did NOT override a handler returning 200; a filter that returns \`undefined\` lets built-in handling produce the status (e.g. 500 for a plain Error, 400 for BadRequestException) and ignores the status set on the controller. \`ThrottlerGuard\` writes \`X-RateLimit-*\` / \`Retry-After\` through it, so those headers now reach clients. On 0.2.4 and earlier it was always \`null\` \u2014 write code that tolerates both (\`context.getResponse()?.header?.(...)\`) if the app must run on <= 0.2.4.
- **\`@Catch(...types)\` matching on 0.3.0:** a filter whose \`@Catch(T1, T2)\` list matches the thrown error via \`instanceof\` runs; a non-matching filter is skipped (measured: \`@Catch(RangeError)\` ran for a RangeError only; a TypeError skipped it and hit \`@Catch(TypeError)\`; an empty \`@Catch()\` or no \`@Catch\` is a catch-all). On 0.2.4 and earlier the core never read \`@Catch\` metadata: every attached filter ran for every exception. A filter that returns \`undefined\` falls through to the next matching filter and then the built-in \`HttpException\` mapping (measured: plain Error -> 500, HttpException -> its status). For one shared filter that works on both versions use \`@Catch()\` + \`instanceof\` + \`return undefined\`. Check the install with \`orbit_environment\`.
- A filter's \`catch(exception, context)\` return value becomes the response: a \`Response\` is used verbatim; any other value is JSON-serialized (measured: a plain object returned 200); \`undefined\` falls through. Headers set on \`context.getResponse()\` are merged even when a \`Response\` is returned (measured: filter \`res.header('X-Filter', 'yes')\` + returned Response 409 kept the header and the returned status).
- **Guard context types differ per guard.** A hand-written guard receives \`ExecutionContext\` (Web \`Request\`, \`request.headers instanceof Headers\`); \`ThrottlerGuard\` is typed with its own \`ThrottlerContext\` (\`{ getRequest(): ThrottlerRequest; getResponse(): any; getHandler(): Function; getClass(): any }\`) but the core pipeline calls \`canActivate(executionContext)\`, so at runtime it receives the same \`ExecutionContext\` (measured: \`getRequest() instanceof Request\` and \`headers instanceof Headers\` are true). Read headers with \`request.headers.get(...)\`, not \`headers['x-...']\`.
- Registration: \`@UseGuards/@UsePipes/@UseInterceptors/@UseFilters\` on the handler or controller, or provider-level classes; \`ExecutionPipeline\` resolves them per controller and caches the metadata. On 0.3.0 global enhancers run first: \`APP_*\` providers, then \`app.useGlobal*()\`, then controller, then method (measured order: app -> global -> ctrl). Inline parameter pipes run after method-level pipes.
- The pipeline passes the exception through filters in order: global -> controller -> method; a filter returning \`undefined\` continues to the next filter and then the built-in mapping (\`HttpException\` -> its status/body; anything else -> 500).

### Installing and wiring the database layer

\`orbit new\` does **not** install a database layer. When a task needs one, add both packages \u2014 \`drizzle-orm\` is a **peer dependency** (>=0.29) of \`orbit-database@0.1.x\` and nothing works without it:

\`\`\`sh
bun add @galaxy-stack/orbit-database drizzle-orm
\`\`\`

Two legitimate shapes:

- **orbit-database + Drizzle** \u2014 \`@Entity\`/\`@Column\`, \`DatabaseModule.forRoot\`, \`DrizzleRepository\`, \`@Transactional\`.
- **Plain \`bun:sqlite\`** \u2014 \`import { Database } from 'bun:sqlite'\` behind a token provider plus SQL migrations; no peer dependency. Pick one deliberately and say which in the report.

Complete orbit-database wiring for 0.1.11 (do NOT use \`forFeature\` \u2014 see the cache trap above and topic \`database-pattern\`):

\`\`\`ts
// members.module.ts
import { Module } from '@galaxy-stack/orbit-core';
import { DATA_SOURCE, DatabaseModule, DrizzleRepository, type BunDataSource } from '@galaxy-stack/orbit-database';

@Module({
  imports: [DatabaseModule.forRoot({ type: 'sqlite', database: './app.db' })],
  controllers: [MembersController],
  providers: [
    MembersService,
    {
      provide: 'REPOSITORY_Member',
      useFactory: (ds: BunDataSource) => {
        ds.registerTable(Member, membersTable);   // membersTable from drizzle-orm/sqlite-core
        return ds.getRepository(Member);          // -> DrizzleRepository(db, table, Member)
      },
      inject: [DATA_SOURCE],
    },
  ],
})
export class MembersModule {}
\`\`\`

\`orbit new\` scaffolds no database dependency and no \`forFeature\`; use the provider above (verified end to end: resolve, \`create\`, \`update\`, \`findOne\`, HTTP list).

### Migrations with drizzle-kit and the bun:sqlite migrator

1. Config file at the backend root \u2014 \`drizzle-kit\` reads it when you run \`bunx drizzle-kit generate\`:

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

2. Apply them with the bun:sqlite migrator \u2014 \`drizzle-orm/bun-sqlite/migrator\` exports \`migrate(db, { migrationsFolder })\`:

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

### Rate limiting and throttling recipes \u2014 the complete wiring

**Pick the mechanism first.** The app-level limiter protects every route in one place; the guard gives per-route budgets.

- App-level limiter (no guard): \`const limiter = rateLimit({ windowMs: 60_000, maxRequests: 100 })\` then \`app.use(limiter.createMiddleware())\` or \`consumer.apply(limiter.createMiddleware()).forRoutes('*')\` \u2014 both verified (200, 200, then 429 \`{"statusCode":429,"message":"Too many requests, please try again later.","error":"Too Many Requests"}\` with \`Retry-After\`). \`SlidingWindowRateLimiter\` also exposes \`increment(key): boolean\`, \`getInfo(key)\`, \`reset(key)\`, \`destroy()\`; \`tokenBucket()\` returns a \`TokenBucketRateLimiter\` with \`consume(key, tokens?)\` and the same \`createMiddleware()\`.
- Route-level throttling \u2014 \`ThrottlerModule.forRoot()\` is \`global: true\` and already registers \`THROTTLER_OPTIONS\`, \`THROTTLER_STORAGE\`, \`THROTTLER_GUARD\` and \`{ provide: ThrottlerGuard, useExisting: THROTTLER_GUARD }\`. **Do not hand-write that factory or construct the guard yourself** \u2014 \`@UseGuards(ThrottlerGuard)\` resolves from the container as soon as the module is imported by the root module.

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

// members.controller.ts \u2014 tighten only the write handlers
@Controller('api/members')
export class MembersController extends GuardedController {
  @Post()
  @Throttle(20, 60)   // limit, ttl \u2014 order matters
  create(/* ... */) {}
}
\`\`\`

- \`Throttle(limit, ttl)\` \u2014 **limit first**; \`Throttle({ limit, ttl })\` and \`SkipThrottle(skip?)\` also exist. \`ttl\` is **seconds**.
- \`ThrottlerGuard\` default tracker on 0.1.11 reads Web \`Request\` \`Headers\` and reduces \`x-forwarded-for\` to its first (client) IP, then \`x-real-ip\`, then \`'unknown'\` (measured: different \`X-Forwarded-For\` clients got separate buckets; same IP answered 429 on the third request). It writes \`X-RateLimit-Limit\`, \`X-RateLimit-Remaining\`, \`X-RateLimit-Reset\` and \`Retry-After\` through \`context.getResponse()\` (an \`OrbitResponse\` on 0.3.0). On 0.1.10 the tracker read \`headers['x-forwarded-for']\` on a \`Headers\` object, so every client shared one \`'unknown'\` bucket. Pass \`getTracker\` only for a custom key.
- \`ThrottlerException\` extends \`HttpException\` (status 429) on 0.1.11 and carries \`retryAfter\`; the core pipeline maps it with no filter (measured 429 \`{"statusCode":429,"message":"Too Many Requests"}\`). On throttler 0.1.10 it extended \`Error\` and a \`@UseFilters\` filter was mandatory to avoid a 500. With a filter, \`@Catch()\` + \`instanceof\` + \`return undefined\` works on 0.3.0 (matches \`@Catch(T)\` via \`instanceof\`) and on 0.2.4 and earlier (every attached filter ran).
- A filter returning \`undefined\` falls through to the next filter / core handling; returning a \`Response\` uses it verbatim. On 0.3.0 headers set on \`context.getResponse()\` are merged even when a \`Response\` is returned (measured with a filter-set header); on 0.2.4 \`getResponse()\` was null.
- Custom throttler storage implements \`ThrottlerStorage { increment(key, ttl), get(key), reset(key) }\`; memory storage is the default and \`ThrottlerRedisStorage\` targets Redis (the README name \`RedisThrottlerStorage\` does not exist).
- CSRF: \`CsrfMiddleware\` is 3-arg and still unmountable in 0.1.11; \`SecurityModule.forRoot({ csrf: ... })\` alone does nothing (see topic \`security-checklist\`). If you need CSRF tokens, implement a 2-arg middleware that validates a header/cookie token for non-GET methods.`
  },
  {
    id: "pitfalls",
    title: "Pitfalls - runtime behaviour the declarations do not tell you",
    summary: "Measured traps: HttpCode (fixed in 0.2.4), @Catch matching (0.3.0 matches via instanceof; 0.2.4 ignored it), getResponse (OrbitResponse on 0.3.0), global enhancers + request scope (0.3.0), SecurityModule/Helmet/Csrf, GraphQL/Auth/DB quirks.",
    content: `Runtime behaviour that contradicts the declarations, plus bugs that are version specific. Every line here was measured against a real install - nothing is inferred. When a signature is missing from the generated surface, report it as a knowledge gap instead of silently reading the declarations.

### HttpCode masks failure statuses (orbit-core <= 0.2.3, fixed in 0.2.4, still fixed in 0.3.0)
The shipped <= 0.2.3 build did \`status: httpCode || response.status\`, so a handler decorated \`@HttpCode(201)\` answered 201 even when a pipe rejected the body or \`ThrottlerGuard\` rejected the request. **Fixed in 0.2.4:** the published build computes \`const status = response.status >= 400 ? response.status : httpCode || response.status;\`. Measured on 0.2.4 and 0.3.0: an invalid body with \`@HttpCode(201)\` answers 400, and a throttled handler answers 429. Keep \`@HttpCode\` off any handler that can fail only if you must support <= 0.2.3; check your version with \`orbit_environment\`. Do not blame \`ZodValidationPipe\`.

### @Catch matching changed in 0.3.0: 0.2.4 and earlier ignored it
In published orbit-core 0.2.4 and earlier the core never reads \`getCatchExceptions()\` / the \`CATCH_KEY\` metadata: a filter attached with \`@UseFilters\` runs for EVERY exception, in order, whether its \`@Catch(...)\` list matches or not (verified on 0.2.4: a \`@Catch(ThrottlerException)\` filter also handled \`NotFoundException\` and a plain \`Error\`). **On orbit-core 0.3.0 the matcher is live** (measured on the published tarball): \`@Catch(RangeError)\` only runs for a RangeError, a TypeError skips that filter and reaches a \`@Catch(TypeError)\` filter, an empty \`@Catch()\` or no \`@Catch\` is a catch-all, matching is \`instanceof\`, and a filter that returns \`undefined\` falls through to the next matching filter and then the built-in \`HttpException\` mapping. Write every filter to test \`instanceof\` and \`return undefined\` for anything it does not handle, and use a catch-all \`@Catch()\` when one filter must serve several exception types \u2014 that shape is correct on BOTH versions. Check the installed version with \`orbit_environment\`.

### getResponse() returns an OrbitResponse on 0.3.0 (it was null on 0.2.4)
On 0.3.0 guards, interceptors and filters receive an \`ExecutionContext\` whose \`getResponse()\` is the \`OrbitResponse\` controller (\`status/header/setHeader/getHeader/json/send/end/redirect\`), not \`null\` (measured; \`switchToHttp().getResponse()\` is the same object). Headers set on it in a guard or filter do reach the response; a guard's \`status()\` does not override a handler's returned status; a filter that returns \`undefined\` lets built-in handling decide the status. \`ThrottlerGuard\` writes \`X-RateLimit-*\` and \`Retry-After\` through it. On 0.2.4 and earlier it was always \`null\`, so write \`context.getResponse()?.header?.(...)\` if the app must run on <= 0.2.4.

### One ExceptionFilter contract on 0.3.0
\`orbit-core\` and \`orbit-common\` now share the \`@galaxy-stack/orbit-common\` contracts (\`ExecutionContext\` extends \`ArgumentsHost\`, with \`getArgs()\` / \`getArgByIndex()\` / \`getType()\` / \`switchToHttp()\` / \`switchToRpc()\` / \`switchToWs()\`). Measured on 0.3.0: \`getType() === 'http'\`, \`getArgs()\` works, \`getResponse()\` is the \`OrbitResponse\`. The earlier "two disagreeing interfaces / getArgs throws" trap is gone; still type filter parameters as \`ArgumentsHost\` or \`any\` rather than reading positional indexes.

### A filter's return value becomes the response
Return a \`Response\` when you need a specific status; returning a plain object yields 200 (measured on 0.3.0); returning \`undefined\` falls through. On 0.3.0 headers set on \`context.getResponse()\` are merged even when a \`Response\` is returned.

### ThrottlerGuard needs DI; the 429 is automatic on 0.1.11
\`ThrottlerModule.forRoot()\` is \`global: true\` and already provides \`THROTTLER_OPTIONS\`, \`THROTTLER_STORAGE\` and \`THROTTLER_GUARD\` - do not hand-write the factory. On throttler 0.1.11 \`ThrottlerException\` extends \`HttpException\` (status 429) and the pipeline maps it without any filter (measured 429 body); on 0.1.10 it extended \`Error\` and an uncaught rejection answered 500, so a filter was mandatory. \`@Throttle(limit, ttl)\` takes the limit first and \`ttl\` is seconds. On 0.1.11 the default tracker reads Web \`Headers\` and the first \`x-forwarded-for\` IP (then \`x-real-ip\`), so per-IP buckets work out of the box; on 0.1.10 \`req.headers?.['x-forwarded-for']\` was undefined on a Web \`Request\` and all clients shared \`'unknown'\` unless \`getTracker\` was passed. **On 0.1.12 named/multiple tiers (\`throttlers: [...]\`, \`@Throttle({ short: { limit, ttl } })\`, \`@SkipThrottle({ short: true })\`), \`keyGenerator(context, suffix?)\`, function-valued \`limit\`/\`ttl\` and per-tier headers exist**; config is validated eagerly (\`forRoot\` + decorators throw on unknown keys/negative limits/bad hook types), and \`ThrottlerException\` carries the rejecting tier as \`throttler\` (\`errorMessage(context, retryAfter, detail)\` gets \`detail\`).

### The SecurityModule does not apply Helmet or CSRF, and both middlewares are broken
\`SecurityModule.forRoot({ helmet: ..., csrf: ... })\` only registers providers; no response changes until middleware is mounted. \`new HelmetMiddleware().use\` and \`new CsrfMiddleware().use\` take \`(req, res, next)\` while the pipeline calls \`(request, next)\` and expects a \`Response\` \u2014 \`app.use(new HelmetMiddleware())\` and \`consumer.apply(HelmetMiddleware).forRoutes('*')\` both throw \`TypeError: next is not a function\` and return 500 (re-measured on orbit-security 0.1.11). The core built-in secure headers (\`OrbitFactory.create(AppModule, { security })\`, on by default) are what actually protect responses. Use \`rateLimit({...}).createMiddleware()\`, \`createApiKeyManager().createMiddleware()\` or a 2-arg middleware via \`app.use\` / \`consumer.apply\`.

### AuthGuard: JwtAuthGuard exists on 0.1.11; custom extractToken only needed on 0.1.10
- Published orbit-auth@0.1.11 exports \`AuthGuard\` AND \`JwtAuthGuard\` (DI-provided by \`AuthModule.forRoot({ jwt: { secret } })\`); \`LocalAuthGuard\` does not exist. Configure with \`AuthModule.forRoot({ jwt: { secret } })\`; a custom \`guard.extractToken\` is optional.
- On 0.1.11 the default \`extractToken\` reads Web \`Request\` \`Headers\`: measured 200 on a protected route with \`Authorization: Bearer <token>\` and no custom extractor. On 0.1.10 the default read \`request.headers?.['authorization']\` (undefined on a Web \`Request\`), so every protected request answered 401 "No token provided"; there, pass \`extractToken: (req) => req.headers?.get?.('authorization')?.split(' ')[1] ?? null\`.
- On 0.1.11 \`UnauthorizedException\` and \`ForbiddenException\` from orbit-auth extend \`HttpException\` (from orbit-core), so the pipeline maps them to 401/403 with no filter (measured: no token 401 "No token provided", bad token 401 "Invalid token", wrong role 403 "Insufficient permissions"). On 0.1.10 they extended \`Error\` (500 without a filter).
- \`@Public()\` and \`@Roles('admin')\` work. \`@CurrentUser()\` resolves \`request.user\` on 0.1.11 (measured: the handler received the decoded payload); on 0.1.10 it was metadata-only and \`undefined\`.
- \`jose\` is a required peer dependency (\`npm i jose\`).

### GraphQL 0.1.17 executes guards/interceptors; 0.1.16 fixed resolver DI, @ResolveField, @InputType naming and ID/Int/Float symbols
- **Guards/interceptors/parameter decorators on 0.1.17:** \`APP_GUARD\`/\`APP_INTERCEPTOR\`, \`app.useGlobalGuards()\`/\`useGlobalInterceptors()\` (needs core >= 0.3.1), module \`guards\`/\`interceptors\`, resolver class and method \`@UseGuards()\`/\`@UseInterceptors()\` run for queries, mutations, \`@ResolveField\` and subscriptions, plus raw \`graphql()\`/\`subscribe()\`. Auth (\`@Public()\`/\`@Roles()\`/\`@CurrentUser()\`) and \`@Throttle()\`/\`@SkipThrottle()\` work unchanged on resolvers; GraphQL failures stay HTTP 200 with \`extensions\` ({ \`code\`, \`statusCode\`, \`retryAfter\`, \`throttler\` }) and root non-null fields rejection bubbles to \`data: null\`. Request-scoped resolvers require core >= 0.3.1 (fresh handler per request; mount on a controller route or use \`runWithRequestScope\`). On 0.1.16 and earlier guards were NOT executed \u2014 authorization had to live in resolvers/context/onConnect.
- \`GraphQLModule.forRoot(...)\` provides \`GraphQLHandler\` but still does NOT attach routes; mount it with \`app.use\` in \`main.ts\` (GET /graphql stays 404 before the mount; 200 Playground after; 405 with \`playground: false\`).
- **Resolver DI works on 0.1.16:** resolvers listed in \`GraphQLModule.forRoot({ resolvers: [...] })\` are registered as providers and injected instances are passed to \`buildSchema\` (measured: a resolver injecting a service from an imported module worked, as did an unregistered \`@Injectable()\` dependency). On 0.1.15 and earlier resolvers were constructed with \`new Resolver()\` and constructor DI was NOT injected. Keep \`= new Service()\` defaults if the resolver may also be constructed outside DI.
- **\`@ResolveField\` is wired on 0.1.16** for fields DECLARED with \`@Field()\` on the \`@ObjectType\`: the resolver method replaces that field's resolver (measured: declared nullable \`label\` returned the resolver value; an undeclared field is ignored). Its arguments are NOT added to the schema (querying an argument fails with \`Unknown argument\`), while \`@Parent()\` and \`@Loader()\` work. On 0.1.15 and earlier it was not wired at all.
- **\`@InputType()\` naming on 0.1.16:** bare \`@InputType()\` keeps the class name (\`CreateXInput\` -> \`CreateXInput\`); \`@InputType('CreateX')\` exposes exactly \`CreateX\` (no suffix). On 0.1.15 and earlier both appended \`Input\` (\`CreateXInput\` -> \`CreateXInputInput\`; \`@InputType('CreateX')\` -> \`CreateXInput\`).
- **\`@Field(() => ID)\` / \`Int\` / \`Float\` exported symbols work on 0.1.16** (0.1.15 crashed schema building with a \`Reflect.getMetadata\` TypeError; use \`'ID'\` / \`'Int'\` / \`'Float'\` literals only for <= 0.1.15).
- **\`@Field()\` without a type function:** 0.1.16 reads \`design:type\` \u2014 \`string\` -> String, \`number\` -> Float, \`boolean\` -> Boolean, \`Date\` -> DateTime (ISO-8601 string, measured \`"2024-01-02T03:04:05.000Z"\`). Arrays are NOT inferred as lists \u2014 write \`@Field(() => [String])\`; an untyped array field was typed String and failed on list values. On 0.1.15 and earlier \`design:type\` was ignored (always String, and Date serialized as epoch-ms).
- Resolver instance properties must not share a name with query/mutation methods (the builder uses \`resolver[methodName]\`).
- Loaders: use \`createDataLoader(batchFn)\`; \`new DataLoader(batchFn)\` fails because the exported \`DataLoader\` expects an options object. \`@Context()\` receives \`{ request, loaders }\`.
- \`introspection: false\` answers 400 "GraphQL introspection is disabled."; defaults are introspection/playground true and \`security: { maxDepth: 10, maxComplexity: 1000, maxAliases: 30 }\`. A plain introspection query exceeds the 1000 complexity budget by default (measured 1111) \u2014 raise \`maxComplexity\` when introspecting.

### DatabaseModule dynamic modules collide
Every \`DatabaseModule\` dynamic module uses the same \`module\` class, and the scanner caches compiled modules by \`.module\`, so only the first one is compiled (still true on orbit-core 0.3.0 + orbit-database 0.1.11). \`forRoot()\` + \`forFeature()\` loses the repositories (\`No provider found for REPOSITORY_X\`, in the same module or an imported feature module); two \`forFeature()\` calls drop both; \`forFeature()\` alone misses \`DATA_SOURCE\`. \`forFeature(entities, tableMapping)\` requires a \`Map\`. Register repositories with factory providers (\`@Inject(DATA_SOURCE)\`) instead. Also \`drizzle-orm\` must be installed or SQLite throws \`SQLite initialization failed: Cannot find package 'drizzle-orm'\`. \`@InjectRepository\` metadata is ignored by the core container.

### Metadata the core reads, and metadata it ignores
The core pipeline reads \`UseGuards\`, \`UsePipes\`, \`UseInterceptors\`, \`UseFilters\`, \`Catch\` and \`HttpCode\` metadata off the class/prototype chain, plus \`APP_*\` provider tokens and \`app.useGlobal*()\` on 0.3.0; the module scanner reads \`imports/controllers/providers/exports\` plus \`configure()\` on \`NestModule\` and \`@Global()\`. Anything else (e.g. \`@InjectRepository\`) must be wired by hand.

### Request scope is per-request on 0.3.0
On orbit-core 0.3.0 the container has a per-request store (\`AsyncLocalStorage\`, entered by the request handler): inside one HTTP request a \`Scope.REQUEST\` provider and \`@Inject(REQUEST)\` resolve to the same instance across the controller and its injected services, and the next request gets a fresh instance (measured: same id in controller + service + \`REQUEST\`; cross-request ids differ; \`Scope.TRANSIENT\` stays fresh per injection). Outside a request scope \`container.resolve()\` creates a fresh REQUEST-scoped instance per call. On 0.2.4 and earlier there was no per-request store \u2014 every \`resolve()\` created a fresh instance \u2014 so keep request data as handler arguments if the app must run on <= 0.2.4. **0.3.1 fixes two leaks:** a provider injecting \`REQUEST\` is auto-scoped as REQUEST (on 0.3.0 it stayed a singleton and served the first request's value to later ones) and \`useExisting\` aliases inherit the target's effective scope (on 0.3.0 an alias of a REQUEST provider was cached once).

### Global enhancers exist on 0.3.0 (they did not on 0.2.4)
\`OrbitApplication\` has \`useGlobalGuards\`, \`useGlobalPipes\`, \`useGlobalInterceptors\`, \`useGlobalFilters\` and \`getGlobalEnhancers()\`; modules can provide \`APP_GUARD\`, \`APP_PIPE\`, \`APP_INTERCEPTOR\`, \`APP_FILTER\` from @galaxy-stack/orbit-core. Order: \`APP_*\` providers, then \`useGlobal*()\` instances, then controller, then method (measured). On 0.2.4 and earlier only \`@UseGuards/@UsePipes/@UseInterceptors/@UseFilters\` on controllers/methods (or an inherited abstract base controller) existed; still avoid per-controller duplication with a shared base controller when targeting old versions. **On 0.3.1** \`OrbitFactory.create\` also registers the app in the container (\`container.has(OrbitApplication)\`) so non-HTTP handlers such as GraphQL can see \`app.useGlobalGuards()\`/\`useGlobalInterceptors()\` \u2014 on 0.3.0 imperative globals only reached HTTP routes, while \`APP_*\` providers worked everywhere.

### The scaffold tools return text
\`orbit_scaffold_module\` and \`orbit_scaffold_graphql\` generate copy-paste-ready code; they never write files. The module scaffold wires no database on purpose - follow the recipes topic for the real wiring.

### Processes that boot a server or open the database must exit
Close the handle (\`app.close()\`, \`server.close()\`, \`sqlite.close()\`) and call \`process.exit()\` in any script or probe that boots the app, or the command waits until its timeout - measured: a boot probe without a close burned the full 120s.

### The package READMEs contradict their own types
'Trust the declarations' remains the rule: \`security/README.md\` still teaches \`csrf: { enabled, tokenKey, cookieName }\` (the real \`CsrfOptions\` is \`{ cookie?: { name?, path?, httpOnly?, secure?, sameSite?, maxAge? }, ignoreMethods?, getToken?, sessionKey? }\` \u2014 there is no \`enabled\` flag) and \`throttler/README.md\` never mentions the non-existent \`RedisThrottlerStorage\` (the export is \`ThrottlerRedisStorage\`). The throttler README's \`throttlers: [...]\` list is real from 0.1.12 onward. The generated api-surface topic is the authority.`
  },
  {
    id: "absent",
    title: "What does NOT exist - stop searching for it",
    summary: "The NestJS APIs and the wrong symbol names agents keep looking for; each one has a real replacement.",
    content: `Everything below was searched for in real runs and does not exist in Orbit. If you are about to look for one of these, stop and use the replacement; if something you need is missing from the generated surface, report it as a knowledge gap.

### APIs that are NestJS, not Orbit
- \`app.setGlobalPrefix(...)\` - the prefix belongs to the controller path: \`@Controller('api/v1/members')\`.
- \`app.setGlobalPrefix\` is still absent (see above). \`app.useGlobalPipes\` / \`app.useGlobalGuards\` / \`app.useGlobalInterceptors\` / \`app.useGlobalFilters\` DO exist on orbit-core 0.3.0 (they did not on 0.2.4) \u2014 along with the \`APP_GUARD\` / \`APP_PIPE\` / \`APP_INTERCEPTOR\` / \`APP_FILTER\` provider tokens.
- \`app.handle(Request)\` for e2e - \`OrbitApplication\` has no public \`handle()\`; boot with \`OrbitFactory.create(AppModule, { port: 0 })\` and \`fetch\` the real port.
- \`app.getHttpServer()\` - use \`app.getServer()\` (or \`app.port\` after \`listen\`).
- \`NestFactory\` / \`NestExpressApplication\` / \`NestFastifyApplication\` - \`OrbitFactory\` / \`OrbitApplication\`.
- \`@nestjs/class-validator\` DTOs - Zod schemas + \`ZodValidationPipe\` / \`ValidationPipe\`.
- \`PartialType\` / \`OmitType\` / \`PickType\` / \`IntersectionType\` - not exported by orbit-graphql; they live in \`@galaxy-stack/orbit-mapped-types\` (a separate package, not in the generated 9-package surface).

### Symbol names that look right but are wrong
- \`NotFoundError\` - the class is \`NotFoundException\` (orbit-common / orbit-core).
- \`Sanitizer\` - no such export; use \`sanitizeHtml\`, \`stripHtml\`, \`sanitizeString\`, \`sanitizeObject\`, \`escapeHtml\` or the pipes \`SanitizationPipe\`, \`XssPipe\`, \`SqlInjectionPipe\` from orbit-security.
- \`ApiKeyGuard\` - API keys are middleware: \`createApiKeyManager().createMiddleware()\`.
- \`LocalAuthGuard\` (and other strategy subclasses) - orbit-auth 0.1.11 exports \`AuthGuard\` and \`JwtAuthGuard\` only. Configure \`AuthModule.forRoot({ jwt: { secret } })\` and use \`@UseGuards(AuthGuard)\` or \`@UseGuards(JwtAuthGuard)\`. On 0.1.10 only \`AuthGuard\` existed.
- \`DatabaseService\` / \`Repository<User>\` as an injectable - use \`BunDataSource\`, \`DrizzleRepository\`, \`DATA_SOURCE\` and repository tokens.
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
- \`orbit new --template\` exists in the CLI: \`api\` (default), \`graphql\`, \`microservice\`. There is no \`--template nest\` or \`--template fullstack\`.`
  }
];
function sectionsOf(entry) {
  const lines = entry.content.split(`
`);
  const sections = [];
  let title = null;
  let buffer = [];
  const flush = () => {
    const body = buffer.join(`
`).trim();
    if (!body)
      return;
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
function slug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
}
var SECTION_ALIASES = {
  exports: "export-surface",
  api: "export-surface",
  application: "application-api-and-global-registration",
  middleware: "middleware-cors-and-static-serving",
  cors: "middleware-cors-and-static-serving",
  security: "security-and-throttling-wiring-trust-the-declarations-not-th",
  database: "database-wiring-the-concrete-pattern",
  db: "installing-and-wiring-the-database-layer",
  pipeline: "request-pipeline-contracts-guards-pipes-interceptors-filters",
  guards: "request-pipeline-contracts-guards-pipes-interceptors-filters",
  filters: "request-pipeline-contracts-guards-pipes-interceptors-filters",
  install: "installing-and-wiring-the-database-layer",
  migrations: "migrations-with-drizzle-kit-and-the-bun-sqlite-migrator",
  migrate: "migrations-with-drizzle-kit-and-the-bun-sqlite-migrator",
  versions: "compiled-against",
  throttler: "rate-limiting-and-throttling-recipes-the-complete-wiring",
  "rate-limit": "rate-limiting-and-throttling-recipes-the-complete-wiring"
};
var RECIPE_ALIASES = [
  "application",
  "middleware",
  "cors",
  "security",
  "database",
  "db",
  "install",
  "migrations",
  "migrate",
  "pipeline",
  "guards",
  "filters",
  "throttler",
  "rate-limit"
];
var TOPIC_ALIASES = (() => {
  const table = {
    api: { topic: "api-surface", section: "export-surface" },
    exports: { topic: "api-surface", section: "export-surface" },
    versions: { topic: "api-surface", section: "compiled-against" },
    "compiled-against": { topic: "api-surface", section: "compiled-against" }
  };
  for (const alias of RECIPE_ALIASES)
    table[alias] = { topic: "recipes", section: SECTION_ALIASES[alias] };
  for (const entry of API_SURFACE_PACKAGES)
    table[entry.name] = { topic: "api-surface", section: entry.name };
  return table;
})();
var RECIPE_TASKS = {
  "throttle-per-route": { topic: "recipes", section: SECTION_ALIASES["throttler"] },
  "rate-limit": { topic: "recipes", section: SECTION_ALIASES["throttler"] },
  throttling: { topic: "recipes", section: SECTION_ALIASES["throttler"] },
  "security-baseline": { topic: "recipes", section: SECTION_ALIASES["security"] },
  helmet: { topic: "security-checklist", section: "security-checklist" },
  csrf: { topic: "security-checklist", section: "security-checklist" },
  "security-module-options": { topic: "api-surface", section: "orbit-security" },
  "security-options": { topic: "api-surface", section: "orbit-security" },
  "csrf-options": { topic: "api-surface", section: "orbit-security" },
  "helmet-options": { topic: "api-surface", section: "orbit-security" },
  "cors-options": { topic: "api-surface", section: "orbit-core" },
  "database-wiring": { topic: "recipes", section: SECTION_ALIASES["database"] },
  "install-database": { topic: "recipes", section: SECTION_ALIASES["install"] },
  migrations: { topic: "recipes", section: SECTION_ALIASES["migrations"] },
  "drizzle-migrations": { topic: "recipes", section: SECTION_ALIASES["migrations"] },
  "application-surface": { topic: "recipes", section: SECTION_ALIASES["application"] },
  middleware: { topic: "recipes", section: SECTION_ALIASES["middleware"] },
  cors: { topic: "recipes", section: SECTION_ALIASES["middleware"] },
  "static-files": { topic: "recipes", section: SECTION_ALIASES["middleware"] },
  filters: { topic: "recipes", section: SECTION_ALIASES["pipeline"] },
  guards: { topic: "recipes", section: SECTION_ALIASES["pipeline"] },
  "request-pipeline": { topic: "recipes", section: SECTION_ALIASES["pipeline"] },
  "zod-validation": { topic: "validation-pattern", section: "validation-with-zod" },
  "e2e-test": { topic: "testing-pattern", section: "testing" },
  graphql: { topic: "graphql-pattern", section: "graphql-resolvers-and-security" },
  microservices: { topic: "microservices-pattern", section: "microservices-transports" },
  "status-code-bug": { topic: "pitfalls", section: "httpcode-masks-failure-statuses-orbit-core-0-2-3-fixed-in-0-2-4" },
  "wrong-import": { topic: "absent", section: "imports-that-will-not-resolve" },
  "nest-apis-that-do-not-exist": { topic: "absent", section: "apis-that-are-nestjs-not-orbit" },
  auth: { topic: "security-checklist", section: "security-checklist" },
  "jwt-auth": { topic: "security-checklist", section: "security-checklist" },
  "api-key": { topic: "security-checklist", section: "security-checklist" },
  "graphql-handler": { topic: "graphql-pattern", section: "graphql-resolvers-and-security" },
  "database-repository": { topic: "database-pattern", section: "database-and-repository" },
  transactional: { topic: "database-pattern", section: "database-and-repository" }
};
function sectionAliases() {
  return [...new Set([...Object.keys(SECTION_ALIASES), ...Object.keys(TOPIC_ALIASES), ...Object.keys(RECIPE_TASKS)])].sort();
}
function findSection(entry, section) {
  const wanted = slug(section);
  const sections = sectionsOf(entry);
  const aliased = SECTION_ALIASES[wanted];
  if (aliased) {
    const hit = sections.find((s) => s.id === aliased);
    if (hit)
      return hit;
  }
  return sections.find((s) => s.id === wanted) ?? sections.find((s) => s.id.startsWith(wanted) || wanted.startsWith(s.id));
}
function getKnowledge(id) {
  return KNOWLEDGE.find((k) => k.id === id);
}

// src/tools.ts
var TOOLS = [
  {
    name: "orbit_knowledge_topics",
    annotations: { title: "orbit knowledge topics", readOnlyHint: true },
    description: "List all available Orbit framework knowledge topics with summaries.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "orbit_knowledge_read",
    annotations: { title: "orbit knowledge read", readOnlyHint: true },
    description: "Read Orbit knowledge. Pass id for a topic, id+section for one section of it, section alone for a short alias such as throttler or database, or symbol for a single export. Start with orbit_knowledge_topics. Nothing is strictly required, but pass at least one of id, section or symbol.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Topic id from orbit_knowledge_topics; optional when section or symbol is given." },
        section: {
          type: "string",
          description: "Section id, or a short alias such as throttler, database, migrations or security. Works with or without id."
        },
        symbol: {
          type: "string",
          description: "One exported symbol, e.g. ThrottlerGuard; answers with its package and the declaration line."
        }
      }
    }
  },
  {
    name: "orbit_scaffold_module",
    annotations: { title: "orbit scaffold module", readOnlyHint: true },
    description: 'Generate an in-memory Orbit feature module (module, controller with Zod validation, service, optional test) as copy-paste-ready code. This is a starting shape only \u2014 it wires NO database. For a real database call orbit_recipe({ task: "database-wiring" }) (DatabaseModule + DATA_SOURCE provider + DrizzleRepository) instead of adapting this output.',
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: 'Feature name in kebab-case, e.g. "user"' },
        withTests: { type: "boolean", description: "Include bun:test service and controller test files" }
      },
      required: ["name"]
    }
  },
  {
    name: "orbit_scaffold_graphql",
    annotations: { title: "orbit scaffold graphql", readOnlyHint: true },
    description: "Generate a GraphQL feature: resolver, object types, input types, and module wiring with security limits.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "Feature name in kebab-case" },
        withLoaders: { type: "boolean", description: "Include DataLoader wiring" }
      },
      required: ["name"]
    }
  },
  {
    name: "orbit_security_review",
    annotations: { title: "orbit security review", readOnlyHint: true },
    description: "Run a static checklist against pasted source code and report missing security hardening with concrete fixes.",
    inputSchema: {
      type: "object",
      properties: {
        code: { type: "string", description: "Source code to review" },
        context: { type: "string", enum: ["rest", "graphql", "both"], description: "Surface to review" }
      },
      required: ["code"]
    }
  },
  {
    name: "orbit_environment",
    annotations: { title: "orbit environment", readOnlyHint: true },
    description: 'Report which @galaxy-stack/orbit-* packages the project installs, next to the versions this knowledge base was generated from. Call this once instead of reading node_modules/*/package.json: a version delta explains most "the docs do not match my install" cases, and it names the delta instead of leaving you to guess.',
    inputSchema: {
      type: "object",
      properties: {
        projectRoot: { type: "string", description: "Project root holding node_modules. Defaults to the server working directory." }
      }
    }
  },
  {
    name: "orbit_recipe",
    annotations: { title: "orbit recipe", readOnlyHint: true },
    description: "Fetch one verified recipe for a concrete task: throttle-per-route, rate-limit, security-baseline, csrf, database-wiring, migrations, middleware, cors, filters, guards, zod-validation, e2e-test, graphql, microservices. Use this instead of reading package READMEs (they contradict their own types) or re-deriving wiring from declarations.",
    inputSchema: {
      type: "object",
      properties: {
        task: { type: "string", description: 'Task id or a short phrase, e.g. "throttle a route", "drizzle migrations".' }
      },
      required: ["task"]
    }
  }
];
function kebab(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/[_\s]+/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "").toLowerCase();
}
function pascal(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").split(/[-_\s]+/).filter((part) => part.length > 0).map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join("");
}
var DOCS_STAMP = `> orbit-mcp docs - the generated **api-surface** topic carries every export of the \`@galaxy-stack/orbit-*\` packages (signatures, interface members, class methods).
Read one package section, or one symbol with \`{ symbol: "ThrottlerGuard" }\`, instead of opening \`node_modules/**/*.d.ts\`.
\`orbit_environment\` reports the versions your project installs next to the ones this knowledge was generated from; \`orbit_recipe\` returns one verified wiring recipe.
Topics \`pitfalls\` and \`absent\` hold the measured runtime traps, and the names that do NOT exist.
If a signature you need is genuinely missing, report it as a knowledge gap instead of silently re-deriving it.
Version-specific behaviour depends on the project install, so nothing here hard-codes one.`;
function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
}
function readRouted(target, prefix) {
  const entry = getKnowledge(target.topic);
  const section = entry === undefined ? undefined : findSection(entry, target.section);
  if (entry === undefined || section === undefined)
    return `Nothing routed for topic ${target.topic} section ${target.section}.`;
  const lead = prefix === undefined ? "" : `${prefix} \u2014 routed to topic "${entry.id}".

`;
  return `${lead}# ${entry.title} \u2014 ${section.title}

${DOCS_STAMP}
${section.body}`;
}
function renderRecipe(topicId, sectionId, asked, fuzzy) {
  const entry = getKnowledge(topicId);
  const section = entry === undefined ? undefined : findSection(entry, sectionId);
  if (entry === undefined || section === undefined) {
    return `No recipe named ${JSON.stringify(asked)}. Tasks: ${Object.keys(RECIPE_TASKS).sort().join(", ")}.`;
  }
  const note = fuzzy ? `Closest recipe for ${JSON.stringify(asked)}.` : `Recipe for ${JSON.stringify(asked)}.`;
  return `${note}

# ${section.title}

${DOCS_STAMP}
${section.body}

_Full topic: orbit_knowledge_read({ id: "${entry.id}" }). All tasks: ${Object.keys(RECIPE_TASKS).sort().join(", ")}._`;
}
function unknownSection(entry, asked) {
  const ids = sectionsOf(entry).map((section) => section.id);
  return `Unknown section ${JSON.stringify(asked)} for topic ${entry.id}. Available sections: ${ids.join(", ")}. Aliases: ${sectionAliases().join(", ")}.`;
}
function readSymbol(symbol) {
  const owner = API_SURFACE_SYMBOLS[symbol];
  if (owner === undefined) {
    return `"${symbol}" is not exported by any @galaxy-stack/orbit-* package in the generated surface (${API_SURFACE_PACKAGES.map((entry) => entry.name + "@" + entry.version).join(", ")}). Either it does not exist \u2014 see topic "absent" \u2014 or your install differs: call orbit_environment.`;
  }
  const pattern = new RegExp("(^|[^A-Za-z0-9_$])" + symbol.replace(/[^A-Za-z0-9_$]/g, "\\$&") + "([^A-Za-z0-9_$]|$)");
  const line = API_SURFACE_CONTENT.split(`
`).find((candidate) => candidate.startsWith("- ") && pattern.test(candidate));
  return `# ${symbol}

${DOCS_STAMP}

Package: @galaxy-stack/${owner}
Declaration: ${line === undefined ? "(not found in the generated text)" : line.slice(2)}

Whole package section: orbit_knowledge_read({ id: "api-surface", section: "${owner}" }).`;
}
function executeTool(name, args) {
  const text = (t) => ({ content: [{ type: "text", text: t }] });
  switch (name) {
    case "orbit_knowledge_topics":
      return text(`${DOCS_STAMP}
${KNOWLEDGE.map((k) => {
        const ids = sectionsOf(k);
        const index = ids.length > 1 ? `
  sections: ${sectionAliases().join(", ")}` : "";
        return `- **${k.id}** \u2014 ${k.title}: ${k.summary}${index}`;
      }).join(`
`)}`);
    case "orbit_knowledge_read": {
      const id = typeof args.id === "string" ? args.id.trim() : "";
      const sectionArg = typeof args.section === "string" ? args.section.trim() : "";
      const symbolArg = typeof args.symbol === "string" ? args.symbol.trim() : "";
      if (symbolArg.length > 0)
        return text(readSymbol(symbolArg));
      if (id.length > 0) {
        const entry = getKnowledge(id);
        if (entry === undefined)
          return text(`Unknown topic "${id}". Use orbit_knowledge_topics to list ids.`);
        if (sectionArg.length > 0) {
          const section = findSection(entry, sectionArg);
          if (section !== undefined)
            return text(`# ${entry.title} \u2014 ${section.title}

${DOCS_STAMP}
${section.body}`);
          const routed = TOPIC_ALIASES[slugify(sectionArg)];
          if (routed !== undefined && routed.topic !== id)
            return text(readRouted(routed, `${JSON.stringify(sectionArg)} is not a section of "${id}"`));
          return text(unknownSection(entry, sectionArg));
        }
        const ids = sectionsOf(entry).map((s) => s.id);
        const index = ids.length > 1 ? `
Sections (re-read only what you need with { id: "${entry.id}", section }): ${ids.join(", ")}` : "";
        return text(`# ${entry.title}

${DOCS_STAMP}${index}
${entry.content}`);
      }
      if (sectionArg.length > 0) {
        const routed = TOPIC_ALIASES[slugify(sectionArg)];
        if (routed !== undefined)
          return text(readRouted(routed));
        for (const entry of KNOWLEDGE) {
          const section = findSection(entry, sectionArg);
          if (section !== undefined)
            return text(`# ${entry.title} \u2014 ${section.title}

${DOCS_STAMP}
${section.body}`);
        }
        return text(`Unknown section ${JSON.stringify(sectionArg)}. Aliases: ${sectionAliases().join(", ")}. Topics: ${KNOWLEDGE.map((k) => k.id).join(", ")}.`);
      }
      return text(`Pass { id } for a topic, { section } for an alias, or { symbol } for one export. Topics: ${KNOWLEDGE.map((k) => k.id).join(", ")}.`);
    }
    case "orbit_recipe": {
      const asked = typeof args.task === "string" ? args.task.trim() : "";
      if (asked.length === 0)
        return text(`Pass a task. Known tasks: ${Object.keys(RECIPE_TASKS).sort().join(", ")}.`);
      const wanted = slugify(asked);
      const direct = RECIPE_TASKS[wanted];
      if (direct !== undefined)
        return text(renderRecipe(direct.topic, direct.section, asked, false));
      const tokens = wanted.split("-").filter((token) => token.length > 2);
      let best;
      for (const [taskId, target] of Object.entries(RECIPE_TASKS)) {
        const score = taskId.split("-").filter((token) => tokens.includes(token)).length;
        if (score > 0 && (best === undefined || score > best.score))
          best = { score, topic: target.topic, section: target.section };
      }
      if (best === undefined) {
        return text(`No recipe matches ${JSON.stringify(asked)}. Known tasks: ${Object.keys(RECIPE_TASKS).sort().join(", ")}. Every topic: ${KNOWLEDGE.map((k) => k.id).join(", ")}.`);
      }
      return text(renderRecipe(best.topic, best.section, asked, true));
    }
    case "orbit_environment": {
      const root = typeof args.projectRoot === "string" && args.projectRoot.trim().length > 0 ? args.projectRoot.trim() : process.cwd();
      const scope = join(root, "node_modules", "@galaxy-stack");
      let names = [];
      try {
        names = readdirSync(scope).filter((name) => name.startsWith("orbit-") || name === "galaxy-ui" || name.startsWith("nebula"));
      } catch {
        return text(`No ${scope} directory. The project at ${root} has no @galaxy-stack packages installed yet \u2014 scaffold/install first, or pass projectRoot.`);
      }
      const installed = [];
      for (const name of names.sort()) {
        try {
          const manifest = JSON.parse(readFileSync(join(scope, name, "package.json"), "utf8"));
          installed.push({ name, version: typeof manifest.version === "string" ? manifest.version : "unknown" });
        } catch {
          installed.push({ name, version: "unreadable package.json" });
        }
      }
      const generated = new Map(API_SURFACE_PACKAGES.map((entry) => [entry.name, entry.version]));
      const rows = installed.map((entry) => {
        const expected = generated.get(entry.name);
        const state = expected === undefined ? "not part of the generated surface" : expected === entry.version ? "same as the surface" : `surface was generated from ${expected}`;
        return `- ${entry.name}${entry.version ? "@" + entry.version : ""} \u2014 ${state}`;
      });
      const absent = API_SURFACE_PACKAGES.filter((entry) => !installed.some((item) => item.name === entry.name)).map((entry) => entry.name);
      const compared = installed.filter((entry) => generated.has(entry.name));
      const mismatched = compared.filter((entry) => generated.get(entry.name) !== entry.version).map((entry) => entry.name);
      const deltaLine = compared.length === 0 ? "No installed @galaxy-stack package is part of the generated surface \u2014 the delta is total: read the installed declarations." : mismatched.length === 0 ? `All ${compared.length} compared packages match the generated surface.` : `Version delta (${mismatched.length}/${compared.length}): ${mismatched.map((name) => `${name}@${installed.find((item) => item.name === name).version} (surface: ${generated.get(name)})`).join(", ")}. The declarations of THAT install win for these packages.`;
      return text([
        `# Orbit environment (${root})`,
        "",
        DOCS_STAMP,
        "",
        ...rows.length === 0 ? ["- no @galaxy-stack packages found"] : rows,
        ...absent.length === 0 ? [] : ["", `Not installed here: ${absent.join(", ")}.`],
        "",
        deltaLine,
        `Generated surface: ${API_SURFACE_PACKAGES.map((entry) => entry.name + "@" + entry.version).join(", ")}.`,
        'A different version means the declarations of THAT install win for the delta: read the package section with orbit_knowledge_read({ id: "api-surface", section: "<package>" }) and report a genuinely missing symbol as a knowledge gap.'
      ].join(`
`));
    }
    case "orbit_scaffold_module": {
      const name = String(args.name || "feature");
      const kebabName = kebab(name) || "feature";
      const cls = pascal(name) || "Feature";
      const files = [];
      files.push(`// src/${kebabName}/${kebabName}.module.ts
import { Module } from '@galaxy-stack/orbit-core';
import { ${cls}Controller } from './${kebabName}.controller';
import { ${cls}Service } from './${kebabName}.service';

@Module({
  controllers: [${cls}Controller],
  providers: [${cls}Service],
  exports: [${cls}Service],
})
export class ${cls}Module {}`);
      files.push(`// src/${kebabName}/${kebabName}.service.ts
import { Injectable } from '@galaxy-stack/orbit-core';

export interface Create${cls}Input {
  name: string;
}

@Injectable()
export class ${cls}Service {
  private readonly items = new Map<string, { id: string; name: string }>();

  list() { return [...this.items.values()]; }

  find(id: string) { return this.items.get(id); }

  create(input: Create${cls}Input) {
    const item = { id: crypto.randomUUID(), name: input.name };
    this.items.set(item.id, item);
    return item;
  }
}`);
      files.push(`// src/${kebabName}/${kebabName}.controller.ts
import { Controller, Get, Post, ZodValidationPipe } from '@galaxy-stack/orbit-core';
import { Body, HttpCode, NotFoundException, Param, UsePipes } from '@galaxy-stack/orbit-common';
import { z } from 'zod';
import { ${cls}Service } from './${kebabName}.service';

/** @Body takes only a field name, so the schema is bound with @UsePipes at method level
 *  (on orbit-core 0.3.0+ @Body(undefined, new ZodValidationPipe(schema)) also works inline). */
export const Create${cls}Schema = z.object({ name: z.string().min(1) });

@Controller('${kebabName}')
export class ${cls}Controller {
  constructor(private readonly service: ${cls}Service) {}

  @Get()
  list() { return this.service.list(); }

  @Get(':id')
  find(@Param('id') id: string) {
    const item = this.service.find(id);
    if (!item) throw new NotFoundException('${cls} not found');
    return item;
  }

  @Post()
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(Create${cls}Schema))
  create(@Body() body: z.infer<typeof Create${cls}Schema>) { return this.service.create(body); }
}`);
      if (args.withTests) {
        files.push(`// src/${kebabName}/${kebabName}.service.test.ts
import { describe, test, expect } from 'bun:test';
import { ${cls}Service } from './${kebabName}.service';

describe('${cls}Service', () => {
  test('creates and finds items', () => {
    const service = new ${cls}Service();
    const created = service.create({ name: 'demo' });
    expect(service.find(created.id)?.name).toBe('demo');
  });
});`);
        files.push(`// src/${kebabName}/${kebabName}.controller.test.ts
import { describe, test, expect } from 'bun:test';
import { ${cls}Controller, Create${cls}Schema } from './${kebabName}.controller';
import { ${cls}Service } from './${kebabName}.service';

describe('${cls}Controller', () => {
  test('rejects an empty name with the Zod schema', () => {
    expect(Create${cls}Schema.safeParse({ name: '' }).success).toBe(false);
    expect(Create${cls}Schema.safeParse({ name: 'demo' }).success).toBe(true);
  });

  test('creates through the service', () => {
    const controller = new ${cls}Controller(new ${cls}Service());
    expect(controller.create({ name: 'demo' }).name).toBe('demo');
  });
});`);
      }
      return text(files.join(`

`));
    }
    case "orbit_scaffold_graphql": {
      const name = String(args.name || "feature");
      const kebabName = kebab(name);
      const cls = pascal(name) || "Feature";
      const camel = kebabName.replace(/-([a-z0-9])/g, (_, char) => char.toUpperCase()) || "feature";
      const imports = [
        "Resolver",
        "Query",
        "Mutation",
        "Args",
        "ObjectType",
        "Field",
        "InputType",
        "ID",
        ...args.withLoaders ? ["ResolveField", "Parent", "Loader", "createDataLoader", "type DataLoader"] : []
      ];
      const loaderMethod = args.withLoaders ? `
  // Working loader usage: the loader factory runs per request and receives keys.
  @Query(() => String)
  async ${camel}Label(@Args('id') id: string, @Loader('labelLoader') loader: DataLoader<string, string>) {
    return loader.load(id);
  }

  // orbit-graphql 0.1.16 wires @ResolveField only for fields DECLARED with @Field() on the
  // @ObjectType (\`@Field({ nullable: true }) label?: string\`); an undeclared field is ignored.
  // Resolver arguments are NOT added to the schema, so @Parent() and @Loader() are the usable
  // parameters. On 0.1.15 and earlier @ResolveField was not wired at all.
  @ResolveField(() => String)
  label(@Parent() parent: ${cls}, @Loader('labelLoader') loader: DataLoader<string, string>) {
    return loader.load(parent.id);
  }` : "";
      const loaderConfig = args.withLoaders ? `
//   loaders: {
//     labelLoader: () => createDataLoader(async (ids: readonly string[]) => ids.map((id) => 'label:' + id)),
//   },` : "";
      return text(`// src/${kebabName}/${kebabName}.resolver.ts
import { ${imports.join(", ")} } from '@galaxy-stack/orbit-graphql';
import { ${cls}Service } from './${kebabName}.service';

// GraphQL type names on orbit-graphql 0.1.16+: bare @InputType() keeps the class name
// (Create${cls}Input stays Create${cls}Input) and the exported ID/Int/Float symbols work in
// type functions. On 0.1.15 and earlier @InputType() appended Input (Create${cls}InputInput)
// and the ID/Int/Float symbols crashed the builder \u2014 use 'ID' / 'Int' / 'Float' literals there.
@ObjectType()
export class ${cls} {
  @Field(() => ID)
  id!: string;

  @Field()
  name!: string;
}

@InputType()
export class Create${cls}Input {
  @Field()
  name!: string;
}

@Resolver(() => ${cls})
export class ${cls}Resolver {
  // GraphQLModule.forRoot({ resolvers: [${cls}Resolver] }) registers resolvers as DI providers
  // on orbit-graphql 0.1.16+, so constructor injection resolves ${cls}Service from the module
  // graph. The = new ${cls}Service() default keeps direct construction working too.
  // On orbit-graphql 0.1.17+ guards and interceptors run for every resolver field: decorate the
  // class or a method with @UseGuards(JwtAuthGuard) / @Throttle(20, 60) (from orbit-auth /
  // orbit-throttler) or register { provide: APP_GUARD, useExisting: JwtAuthGuard } in AppModule.
  constructor(private readonly service: ${cls}Service = new ${cls}Service()) {}

  // Do not name a resolver property like the query method: the builder dispatches
  // resolver[methodName]. Query names are camelCase (a kebab-case name is not a valid method).
  @Query(() => [${cls}])
  list${cls}() { return this.service.list(); }

  @Mutation(() => ${cls})
  create${cls}(@Args('input', { type: () => Create${cls}Input }) input: Create${cls}Input) {
    return this.service.create(input);
  }${loaderMethod}
}

// GraphQLModule builds the schema and registers GraphQLHandler but does NOT mount HTTP routes.
// Resolve it in main.ts and forward /graphql:
//   const handler = await app.getContainer().resolve<GraphQLHandler>('GraphQLHandler');
//   app.use(async (req, next) => new URL(req.url).pathname !== '/graphql' ? next() : handler.handle(req));
//
// Module wiring with production security limits:
// GraphQLModule.forRoot({
//   path: '/graphql',
//   playground: process.env.NODE_ENV !== 'production',
//   introspection: process.env.NODE_ENV !== 'production',
//   security: { maxDepth: 10, maxComplexity: 1000, maxAliases: 30 },
//   resolvers: [${cls}Resolver],${loaderConfig}
// })`);
    }
    case "orbit_security_review": {
      const code = String(args.code || "");
      const surface = args.context || "both";
      const findings = [];
      const has = (re) => re.test(code);
      if (surface !== "graphql" && has(/@(Post|Put|Patch|Delete)\(/)) {
        if (!has(/ValidationPipe|ZodValidationPipe|ZodArgumentPipe|schema\.parse/))
          findings.push("[HIGH] Mutation endpoints lack input validation. Bind a Zod schema with @UsePipes(new ZodValidationPipe(schema)) \u2014 @Body(new ValidationPipe(...)) is not supported because @Body only accepts a field name.");
        if (!has(/UseGuards|AuthGuard|jwt|session/i))
          findings.push("[HIGH] State-changing endpoint without an auth guard. Add @UseGuards(AuthGuard) (or the DI-provided JwtAuthGuard \u2014 both exported by orbit-auth 0.1.11) and AuthModule.forRoot({ jwt: { secret } }). On 0.1.11 the default extractToken reads the Web Authorization: Bearer header and UnauthorizedException/ForbiddenException extend HttpException, so 401/403 need no filter. On orbit-auth 0.1.10 pass guard.extractToken and add a filter (it only exported AuthGuard and its exceptions extended Error).");
        if (!has(/Throttle|RateLimit|throttler/i))
          findings.push("[MEDIUM] No rate limiting on writes. Import ThrottlerModule.forRoot({ ttl, limit }) \u2014 it is global and already provides ThrottlerGuard \u2014 then extend a shared @UseGuards(ThrottlerGuard) base controller and tighten write handlers with @Throttle(limit, ttl). On orbit-throttler 0.1.11 ThrottlerException extends HttpException, so a throttled request answers 429 with no filter and the default tracker gives per-IP buckets; a filter is optional (keep @Catch() + instanceof ThrottlerException + return undefined, which works on orbit-core 0.3.0 where @Catch(T) matches via instanceof and on 0.2.4 and earlier where every attached filter ran). On 0.1.10 the exception extended Error and a filter plus getTracker were mandatory. For an app-wide limiter use rateLimit({ windowMs, maxRequests }).createMiddleware() via app.use(...).");
      }
      if (surface !== "rest" && has(/GraphQLModule|@Resolver\(/)) {
        if (has(/@(Mutation|Subscription)\(/) && !has(/UseGuards|AuthGuard|jwt|session/i))
          findings.push("[HIGH] GraphQL mutation/subscription without an auth guard. On orbit-graphql 0.1.17+ @UseGuards(AuthGuard) / @UseGuards(JwtAuthGuard) on a resolver (or { provide: APP_GUARD, useExisting: JwtAuthGuard } in AppModule) is executed for every field, together with @Public() and @Roles() from @galaxy-stack/orbit-auth (configure AuthModule.forRoot({ jwt: { secret } })). On 0.1.16 and earlier guards were metadata only \u2014 authorize in the resolver/context then.");
        if (has(/introspection:\s*true/))
          findings.push("[HIGH] introspection: true hardcoded \u2014 expose it only outside production.");
        if (!has(/security:\s*{|maxDepth|maxComplexity/))
          findings.push("[HIGH] GraphQLModule without security limits. Add security: { maxDepth: 10, maxComplexity: 1000, maxAliases: 30 }.");
        if (has(/playground:\s*true/))
          findings.push("[MEDIUM] Playground enabled \u2014 disable in production.");
      }
      if (has(/password|secret|token|api[_-]?key/i)) {
        if (has(/console\.log|Logger\.(log|info|debug)\(.*(password|secret|token|api[_-]?key)/i))
          findings.push("[CRITICAL] Potential secret logging detected. Redact secrets before logging.");
        if (!has(/process\.env|ConfigService/) && has(/(password|secret|apiKey|api_key)\s*[:=]\s*['"][^'"]{6,}/))
          findings.push("[CRITICAL] Hardcoded secret detected. Move to environment variables via ConfigModule.");
      }
      if (has(/innerHTML\s*=|dangerouslySetInnerHTML/) && !has(/sanitize|sanitizeHtml|stripHtml|escapeHtml|SanitizationPipe|XssPipe|DOMPurify/))
        findings.push("[HIGH] Unsanitized HTML sink. Sanitize with orbit-security sanitizeHtml() or stripHtml() (or SanitizationPipe / XssPipe) before rendering; there is no Sanitizer export.");
      if (!has(/SecurityModule|helmet|security:/i) && surface !== "graphql") {
        findings.push("[MEDIUM] No header security configuration detected. OrbitFactory.create(AppModule, { security: { frameguard: 'DENY', hsts: true } }) applies the built-in secure headers (on by default; pass security: false to disable). SecurityModule.forRoot({ helmet: {}, csrf: {} }) only registers providers \u2014 it does not mount Helmet/Csrf middleware, and in orbit-security 0.1.11 HelmetMiddleware/CsrfMiddleware are still 3-arg and answer 500 when mounted through the 2-arg core pipeline.");
      }
      if (findings.length === 0)
        return text("No security findings detected by the checklist. This is not a substitute for penetration testing.");
      return text(findings.map((f, i) => `${i + 1}. ${f}`).join(`
`));
    }
    default:
      return { content: [{ type: "text", text: `Unknown tool: ${name}` }], isError: true };
  }
}

// src/server.ts
import { readFileSync as readFileSync2, realpathSync } from "fs";
import { fileURLToPath } from "url";
function packageVersion() {
  try {
    const path = fileURLToPath(new URL("../package.json", import.meta.url));
    const parsed = JSON.parse(readFileSync2(path, "utf8"));
    return typeof parsed.version === "string" && parsed.version.length > 0 ? parsed.version : "0.0.0";
  } catch {
    return "0.0.0";
  }
}
var PROTOCOL_VERSION = "2025-03-26";
var SERVER_INFO = {
  name: "@galaxy-stack/orbit-mcp",
  version: packageVersion()
};
var PROMPTS = [
  {
    name: "build_orbit_feature",
    description: "Design and implement a new Orbit feature module end-to-end (module, controller, service, validation, tests).",
    arguments: [
      { name: "feature", description: 'Feature name, e.g. "orders"', required: true },
      { name: "storage", description: "Storage choice: memory | sqlite | none", required: false }
    ]
  },
  {
    name: "harden_graphql_api",
    description: "Audit and harden an Orbit GraphQL API: introspection, depth/complexity/alias limits, auth guards.",
    arguments: [
      { name: "code", description: "Current GraphQL module code", required: true }
    ]
  },
  {
    name: "migrate_from_nestjs",
    description: "Map NestJS concepts/decorators to Orbit equivalents and produce a migration plan.",
    arguments: [
      { name: "nest_code", description: "NestJS source to migrate", required: true }
    ]
  }
];
function promptText(name, args) {
  switch (name) {
    case "build_orbit_feature":
      return `Build an Orbit feature module named "${args.feature}"${args.storage ? ` using ${args.storage} storage` : ""}.

Requirements:
1. Create module, controller, service (orbit_scaffold_module tool can draft the skeleton).
2. Validate all inputs with a Zod schema bound at method level: @UsePipes(new ZodValidationPipe(schema, 'body')) \u2014 @Body takes only a field name. On orbit-core 0.3.0+ an inline pipe works too: @Body(undefined, new ZodValidationPipe(schema)).
3. Add auth guards to mutating routes: @UseGuards(AuthGuard) (or the DI-provided JwtAuthGuard) from @galaxy-stack/orbit-auth with AuthModule.forRoot({ jwt: { secret } }). On orbit-auth 0.1.11 the default extractToken reads the Web Authorization: Bearer header and UnauthorizedException already maps to 401 with no filter; on 0.1.10 pass guard.extractToken and add a @UseFilters filter that tests instanceof and returns undefined for other errors. A filter written as @Catch() + instanceof + return undefined is correct on orbit-core 0.3.0 (which matches @Catch(T) via instanceof) and on 0.2.4 and earlier (which ignored @Catch metadata and ran every filter).
4. Wire the module into AppModule.
5. Include unit tests (bun:test) and an e2e test that boots the app with OrbitFactory.create(AppModule, { port: 0 }); await app.listen(0); and fetches http://127.0.0.1:\${app.port} \u2014 OrbitApplication has no handle() method.
6. Run bun test to verify. Read the orbit://knowledge/* resources and the orbit_recipe results for verified wiring; do not trust package READMEs.`;
    case "harden_graphql_api":
      return `Harden this Orbit GraphQL module:

${args.code}

Use the orbit_security_review tool (context: graphql) for the checklist, then apply fixes: disable introspection and the playground outside production, add security { maxDepth, maxComplexity, maxAliases }, guard protected resolvers, and remember that GraphQLModule builds the schema but does NOT mount HTTP \u2014 resolve GraphQLHandler in main.ts and forward /graphql requests with app.use(...).

On orbit-graphql 0.1.16 resolvers listed in GraphQLModule.forRoot({ resolvers: [...] }) are DI providers, so constructor injection works (on 0.1.15 and earlier they were constructed with new Resolver()); @ResolveField is wired for fields declared with @Field() on the object type (args are not added to the schema, @Parent()/@Loader() work); the exported ID/Int/Float symbols work in @Field type functions and @InputType() keeps the class name (0.1.15 appended Input and crashed on the symbols). Use AuthGuard or JwtAuthGuard from @galaxy-stack/orbit-auth.

Also verify that every public query/mutation route has auth or is intentionally public.`;
    case "migrate_from_nestjs":
      return `Map this NestJS code to Orbit:

${args.nest_code}

Concept mapping: @nestjs/common route/DI decorators -> @galaxy-stack/orbit-core; parameter and method decorators (Body/Param/Query/HttpCode/UsePipes/UseGuards/UseFilters/Catch) and exceptions -> @galaxy-stack/orbit-common (re-exported from orbit-core on 0.3.0); class-validator DTOs -> Zod schemas + orbit-validation (ZodValidationPipe); @nestjs/graphql -> orbit-graphql (mount GraphQLHandler yourself); Bull queues -> @galaxy-stack/orbit-queue (QueueModule/QueueService, memory or Redis driver); EventEmitter2 -> @galaxy-stack/orbit-event-bus (EventBusModule/OnEvent); @nestjs/microservices -> orbit-microservices + a transport package such as orbit-microservices-tcp. Global pipes/guards/interceptors/filters map to app.useGlobalGuards/Pipes/Interceptors/Filters or the APP_* provider tokens on orbit-core 0.3.0 (on 0.2.4 and earlier use a shared base controller). Read the orbit://knowledge/* resources for detailed patterns. Produce: 1) mapping table, 2) migrated files, 3) test plan.`;
    default:
      return `Unknown prompt: ${name}`;
  }
}
function ok(id, result) {
  return { jsonrpc: "2.0", id, result };
}
function err(id, code, message) {
  return { jsonrpc: "2.0", id, error: { code, message } };
}
function handleRequest(req) {
  const { id = null, method, params = {} } = req;
  switch (method) {
    case "initialize":
      return ok(id, {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: {
          tools: {},
          resources: {},
          prompts: {}
        },
        serverInfo: SERVER_INFO
      });
    case "ping":
      return ok(id, {});
    case "tools/list":
      return ok(id, { tools: TOOLS });
    case "tools/call": {
      const { name, arguments: args } = params;
      try {
        const result = executeTool(name, args || {});
        return ok(id, result);
      } catch (e) {
        return ok(id, {
          content: [{ type: "text", text: `Tool error: ${e.message}` }],
          isError: true
        });
      }
    }
    case "resources/list":
      return ok(id, {
        resources: KNOWLEDGE.map((k) => ({
          uri: `orbit://knowledge/${k.id}`,
          name: k.title,
          description: k.summary,
          mimeType: "text/markdown"
        }))
      });
    case "resources/read": {
      const uri = params.uri || "";
      const idPart = uri.replace("orbit://knowledge/", "");
      const entry = KNOWLEDGE.find((k) => k.id === idPart);
      if (!entry)
        return err(id, -32602, `Unknown resource: ${uri}`);
      return ok(id, {
        contents: [{
          uri,
          mimeType: "text/markdown",
          text: `# ${entry.title}

${entry.content}`
        }]
      });
    }
    case "prompts/list":
      return ok(id, { prompts: PROMPTS });
    case "prompts/get": {
      const prompt = PROMPTS.find((p) => p.name === params.name);
      if (!prompt)
        return err(id, -32602, `Unknown prompt: ${params.name}`);
      const promptArgs = params.arguments || {};
      const missing = prompt.arguments.filter((arg) => arg.required).map((arg) => arg.name).filter((argName) => typeof promptArgs[argName] !== "string" || promptArgs[argName].trim().length === 0);
      if (missing.length > 0) {
        return err(id, -32602, `Missing required prompt argument(s) for ${params.name}: ${missing.join(", ")}`);
      }
      return ok(id, {
        messages: [{
          role: "user",
          content: {
            type: "text",
            text: promptText(params.name, promptArgs)
          }
        }]
      });
    }
    default:
      return err(id, -32601, `Method not found: ${method}`);
  }
}
async function serveStdio(input = process.stdin, output = process.stdout) {
  let buffer = "";
  const out = output;
  const handleLine = (raw) => {
    const line = raw.trim();
    if (!line)
      return;
    let response;
    try {
      const req = JSON.parse(line);
      if (req === null || typeof req !== "object" || req.jsonrpc !== "2.0" || typeof req.method !== "string") {
        response = err(req?.id ?? null, -32600, "Invalid Request");
      } else if (req.id === undefined) {
        return;
      } else {
        response = handleRequest(req);
      }
    } catch {
      response = err(null, -32700, "Parse error");
    }
    out.write(JSON.stringify(response) + `
`);
  };
  const decoder = new TextDecoder("utf-8");
  for await (const chunk of input) {
    buffer += typeof chunk === "string" ? chunk : decoder.decode(chunk, { stream: true });
    let newlineIndex;
    while ((newlineIndex = buffer.indexOf(`
`)) !== -1) {
      handleLine(buffer.slice(0, newlineIndex));
      buffer = buffer.slice(newlineIndex + 1);
    }
  }
  buffer += decoder.decode();
  if (buffer.trim().length > 0) {
    handleLine(buffer);
    buffer = "";
  }
}
function isEntryPoint(argv1, moduleUrl, mainFlag = false) {
  if (typeof mainFlag === "boolean")
    return mainFlag;
  if (!argv1)
    return false;
  try {
    return realpathSync(argv1) === realpathSync(fileURLToPath(moduleUrl));
  } catch {
    return false;
  }
}
if (isEntryPoint(process.argv[1], import.meta.url)) {
  serveStdio().catch((e) => {
    console.error("orbit-mcp fatal:", e);
    process.exit(1);
  });
}
export {
  KNOWLEDGE,
  PROTOCOL_VERSION,
  SERVER_INFO,
  TOOLS,
  executeTool,
  getKnowledge,
  handleRequest,
  serveStdio
};
