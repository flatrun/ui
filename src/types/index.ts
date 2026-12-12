export interface Deployment {
  name: string;
  path: string;
  status: "running" | "paused" | "stopped" | "error" | "unknown";
  created_at: string;
  updated_at: string;
  services?: Service[];
  metadata?: ServiceMetadata;
  workspace?: string;
  // Changes whenever the uploaded logo is replaced; absent when there is none.
  logo_version?: string;
}

export interface ServiceMount {
  type: "bind" | "volume" | string;
  source: string;
  target: string;
  read_only?: boolean;
}

export interface Service {
  name: string;
  container_id: string;
  image: string;
  status: string;
  health?: string;
  ports?: string[];
  networks?: string[];
  is_primary?: boolean;
  created_at: string;
  mounts?: ServiceMount[];
  replicas?: number;
  running_replicas?: number;
  domains?: string[];
  depends_on?: string[];
}

export interface ServiceMetadata {
  name: string;
  type: string;
  // An icon id (logos:postgresql), an http(s) link, or an image file inside the project.
  logo?: string;
  // The template the project was created from.
  template?: string;
  primary_service?: string;
  networking: NetworkingConfig;
  ssl: SSLConfig;
  healthcheck: HealthCheckConfig;
  healthchecks?: HealthCheckConfig[];
  quick_actions?: QuickAction[];
  security?: DeploymentSecurityConfig;
  protected_mode?: ProtectedModeConfig;
  require_plan?: boolean;
  credential_id?: string;
  service_credentials?: Record<string, string>;
  domains?: DomainConfig[];
  databases?: DatabaseConfig[];
  source?: SourceConfig;
  environment?: EnvironmentInfo;
  sleep?: SleepConfig;
  service_settings?: Record<string, ServiceSettings>;
  service_sleep?: Record<string, SleepConfig>;
}

export interface SourceConfig {
  type: string;
  ref: string;
  branch?: string;
  subpath?: string;
  credential_id?: string;
  auto_deploy: boolean;
  previews: boolean;
  builder?: "compose" | "dockerfile" | "railpack" | string;
  last_revision?: string;
}

export interface EnvironmentInfo {
  base: string;
  name: string;
  pr?: number;
}

export interface SleepConfig {
  enabled: boolean;
  idle_minutes: number;
  sleeping: boolean;
}

export type DeployTrigger = "manual" | "push" | "pull_request" | "rollback";

export type DeployPhase = "queued" | "building" | "deploying" | "active" | "failed" | "removed";

export interface DeployRecord {
  id: string;
  action?: string;
  revision?: string;
  branch?: string;
  message?: string;
  trigger: DeployTrigger;
  status: "running" | "succeeded" | "failed";
  phase?: DeployPhase;
  error?: string;
  started_at: string;
  finished_at?: string;
}

export interface WebhookPaths {
  github: string;
  gitlab: string;
  generic: string;
}

export interface DatabaseConfig {
  id: string;
  alias: string;
  type: "mysql" | "postgres" | "mariadb" | "mongodb" | "redis";
  mode: "shared" | "create" | "existing" | "external";
  service?: string;
  host?: string;
  port?: number;
  container?: string;
  database_name?: string;
  username?: string;
  env_prefix?: string;
  is_shared?: boolean;
}

export interface DomainConfig {
  id: string;
  service: string;
  container_port: number;
  domain: string;
  path_prefix?: string;
  strip_prefix?: boolean;
  ssl: SSLConfig;
  aliases?: string[];
  route_only_aliases?: string[];
  proxy_timeout?: number;
  static_cache?: boolean;
  client_max_body_size?: string;
  upload_limit_page?: boolean;
  proxy_buffering?: boolean;
  response_headers?: Record<string, string>;
  canonical_redirect?: "" | "primary";
  basic_auth?: BasicAuthConfig;
  allow_ips?: string[];
  access?: DomainAccessConfig;
}

/** Compose settings FlatRun keeps for one service and renders into its compose overlay. */
export interface ServiceSettings {
  resources?: { cpus?: string; memory?: string };
  restart?: string;
  logging?: { max_size?: string; max_files?: number };
  environment?: Record<string, string>;
  command?: string[];
  entrypoint?: string[];
}

export interface BasicAuthConfig {
  enabled: boolean;
  users?: BasicAuthUser[];
}

/** A user sent with only a username keeps the password the agent has stored. */
export interface BasicAuthUser {
  username: string;
  password?: string;
  password_hash?: string;
}

export interface UploadRejection {
  domain_id: string;
  domain: string;
  limit: string;
  count: number;
  last_at: string;
  last_path: string;
}

export interface DomainAccessConfig {
  enabled: boolean;
  mode: "allowlist" | "any_verified";
  allowed_emails?: string[];
  email_target_id: string;
  session_hours?: number;
  method?: "link" | "code";
}

export interface QuickAction {
  id: string;
  name: string;
  command: string;
  description?: string;
  icon?: string;
  service?: string;
}

export interface ProtectedModeConfig {
  enabled: boolean;
  blocked_actions?: string[];
  blocked_command_rules?: ProtectedCommandRule[];
  disable_terminal?: boolean;
}

export interface ProtectedCommandRule {
  id?: string;
  name?: string;
  match: "contains" | "equals" | "prefix" | "suffix" | "matches";
  pattern: string;
  case_sensitive?: boolean;
  description?: string;
}

export interface NetworkingConfig {
  expose: boolean;
  domain: string;
  service?: string;
  container_port: number;
  protocol: string;
  proxy_type?: string;
}

export interface SSLConfig {
  enabled: boolean;
  auto_cert: boolean;
}

export interface HealthCheckConfig {
  type?: "http" | "tcp" | "exec";
  service?: string;
  port?: number;
  path: string;
  interval: string;
  success_statuses?: number[];
  response_contains?: string;
  command?: string;
}

export interface Network {
  id: string;
  name: string;
  driver: string;
  scope: string;
  subnet: string;
  gateway: string;
  containers: NetworkContainer[];
  labels: Record<string, string>;
  created: string;
}

export interface NetworkContainer {
  name: string;
  ipv4: string;
  mac_address: string;
}

export interface Certificate {
  domain: string;
  issuer: string;
  not_before: string;
  not_after: string;
  days_left: number;
  status: "valid" | "expiring" | "expired";
  path: string;
  auto_renew?: boolean;
  deployment_id?: string;
}

export interface ProxyStatus {
  deployment_name: string;
  exposed: boolean;
  domain?: string;
  domains?: string[];
  domains_config?: DomainConfig[];
  virtual_host_exists: boolean;
  ssl_enabled: boolean;
  certificate_exists: boolean;
  certificate?: Certificate;
  certificates?: Certificate[];
}

export interface ProxySetupResult {
  deployment_name: string;
  domain?: string;
  success: boolean;
  skipped: boolean;
  message?: string;
  virtual_host_created: boolean;
  nginx_reloaded: boolean;
  certificate_requested: boolean;
  certificate_exists: boolean;
  ssl_message?: string;
  ssl_error?: string;
}

export interface VirtualHost {
  name: string;
  config_file: string;
  modified_at: number;
}

export interface RegistryType {
  slug: string;
  name: string;
  url_patterns: string[];
  auth_type: "basic" | "token";
  login_url?: string;
  docs_url?: string;
  icon?: string;
  source: "builtin" | "local" | "marketplace";
  is_official: boolean;
  created_at: string;
  updated_at: string;
}

export interface RegistryCredential {
  id: string;
  name: string;
  registry_type_slug: string;
  registry_url?: string;
  username: string;
  email?: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
  registry_type?: RegistryType;
}

export interface SecurityEvent {
  id: number;
  event_type: string;
  severity: "low" | "medium" | "high" | "critical";
  source_ip: string;
  request_path?: string;
  request_method?: string;
  status_code?: number;
  user_agent?: string;
  message: string;
  deployment_name?: string;
  created_at: string;
}

export interface BlockedIP {
  id: number;
  ip: string;
  reason?: string;
  blocked_at: string;
  expires_at?: string;
  auto_blocked: boolean;
}

export interface ProtectedRoute {
  id: number;
  path_pattern: string;
  rate_limit: number;
  block_duration: number;
  enabled: boolean;
  created_at: string;
}

export interface WhitelistEntry {
  id: number;
  value: string;
  type: "ip" | "cidr" | "path";
  reason?: string;
  is_internal: boolean;
  created_at: string;
}

export interface ConfigEntry {
  key: string;
  type: string;
  value: unknown;
  default?: unknown;
  description?: string;
  sensitive?: boolean;
}

export interface SecurityStats {
  total_events: number;
  last_24_hours: number;
  last_7_days: number;
  by_severity: Record<string, number>;
  by_type: Record<string, number>;
  blocked_ips_count: number;
  protected_routes_count: number;
  top_offending_ips: { ip: string; event_count: number; last_seen: string }[];
  top_deployments: { name: string; event_count: number; critical: number; high: number }[];
  recent_critical: SecurityEvent[];
  events_trend: { date: string; count: number }[];
}

export interface DeploymentSecurityConfig {
  enabled?: boolean;
  blocked_ips?: string[];
  protected_paths: ProtectedPath[];
  rate_limits: DeploymentRateLimit[];
}

export interface ProtectedPath {
  pattern: string;
  enabled: boolean;
}

export interface DeploymentRateLimit {
  path: string;
  rate: number;
  burst: number;
  enabled: boolean;
}

export type PlanStatus = "available" | "applying" | "applied" | "failed" | "obsolete" | "expired";

export interface PlanChange {
  type: "file" | "container" | "certificate" | "database" | "config";
  id: string;
  actions: string[];
  reason: string;
  before: string | null;
  after: string | null;
  sensitive: boolean;
}

export interface PlanSummary {
  create: number;
  update: number;
  replace: number;
  delete: number;
  "no-op": number;
}

export interface PlanActor {
  id: string;
  name: string;
  type: string;
}

export interface Plan {
  format_version: number;
  id: string;
  action: string;
  status: PlanStatus;
  resource: { type: string; id: string };
  created_at: string;
  expires_at: string;
  created_by: PlanActor;
  applied_at?: string;
  applied_by?: PlanActor;
  apply_error?: string;
  request: {
    method: string;
    path: string;
    params?: Record<string, string>;
    query?: Record<string, string>;
    body?: unknown;
  };
  snapshot: { files: Record<string, string> };
  changes: PlanChange[];
  summary: PlanSummary;
}

export type UserRole = "admin" | "operator" | "viewer";

export interface User {
  id: number;
  uid: string;
  username: string;
  email?: string;
  role: UserRole;
  permissions?: string[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
  last_login_at?: string;
  deployment_count?: number;
  deployments?: UserDeploymentAccess[];
}

export interface UserDeploymentAccess {
  deployment_name: string;
  access_level: "read" | "write" | "admin";
  granted_by?: number;
  created_at: string;
}

export type DeploymentAccessLevel = "read" | "write" | "admin";
export type DeploymentAccessMap = Record<string, DeploymentAccessLevel>;

export interface APIKey {
  id: number;
  key_id: string;
  user_id: number;
  name: string;
  description?: string;
  key_prefix: string;
  role?: UserRole;
  permissions?: string[];
  deployments?: DeploymentAccessMap;
  expires_at?: string | null;
  last_used_at?: string | null;
  last_used_ip?: string;
  is_active: boolean;
  created_at: string;
  key?: string;
}

export type Permission =
  | "deployments:read"
  | "deployments:write"
  | "deployments:delete"
  | "certificates:read"
  | "certificates:write"
  | "certificates:delete"
  | "networks:read"
  | "networks:write"
  | "networks:delete"
  | "security:read"
  | "security:write"
  | "security_profiles:read"
  | "security_profiles:write"
  | "security_profiles:approve"
  | "security_reviews:read"
  | "security_reviews:run"
  | "security_evidence:read"
  | "backups:read"
  | "backups:write"
  | "backups:delete"
  | "storage:read"
  | "storage:write"
  | "storage:delete"
  | "notifications:read"
  | "notifications:write"
  | "alerts:read"
  | "alerts:write"
  | "users:read"
  | "users:write"
  | "users:delete"
  | "apikeys:read"
  | "apikeys:write"
  | "apikeys:delete"
  | "settings:read"
  | "settings:write"
  | "updates:read"
  | "updates:write"
  | "config:read"
  | "config:write"
  | "audit:read"
  | "containers:read"
  | "containers:write"
  | "containers:delete"
  | "images:read"
  | "images:write"
  | "images:delete"
  | "volumes:read"
  | "volumes:write"
  | "volumes:delete"
  | "databases:read"
  | "databases:write"
  | "databases:delete"
  | "infrastructure:read"
  | "infrastructure:write"
  | "scheduler:read"
  | "scheduler:write"
  | "scheduler:delete"
  | "runs:read"
  | "runs:write"
  | "system:read"
  | "system:write"
  | "system:files"
  | "dns:read"
  | "dns:write"
  | "registries:read"
  | "registries:write"
  | "registries:delete"
  | "templates:read"
  | "templates:write"
  | "traffic:read"
  | "traffic:write"
  | "cluster:read"
  | "cluster:write"
  | "workspaces:read"
  | "workspaces:write"
  | "secrets:read"
  | "secrets:write";

export type WorkspaceRole = "owner" | "admin" | "member";

export interface Workspace {
  id: number;
  slug: string;
  name: string;
  personal: boolean;
  created_at: string;
  logo?: string;
  role?: WorkspaceRole;
}
