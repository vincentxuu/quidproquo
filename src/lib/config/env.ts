import { env as workerEnv } from 'cloudflare:workers'

export interface AgentQueueMessage {
  agentId: string
  input?: Record<string, unknown>
  parentRunId?: string
}

export interface Env {
  DB: D1Database
  ACCESS_TEAM_DOMAIN?: string
  ACCESS_AUD?: string
  ACCESS_ALLOWED_EMAILS?: string
  VOCABULARY_ACCESS_TEAM_DOMAIN?: string
  VOCABULARY_ACCESS_AUD?: string
  SESSION: KVNamespace
  AGENT_SESSION_DO: DurableObjectNamespace
  /** agent runtime 的 cf-agents 框架（src/server/agents/framework-agent.ts） */
  FRAMEWORK_AGENT?: DurableObjectNamespace
  SANDBOX?: unknown
  RATE: KVNamespace
  DEEP_RESEARCH_KV?: KVNamespace
  VECTORIZE_INDEX: VectorizeIndex
  VECTORIZE_ABSTRACT?: VectorizeIndex
  AI: Ai
  AI_SEARCH?: AiSearchInstance
  AI_SEARCH_NAMESPACE?: AiSearchNamespace
  AI_SEARCH_INSTANCE?: string
  R2_IMAGES: R2Bucket
  CRAWL_SECRET?: string
  INDEX_SYNC_SECRET?: string
  ADMIN_PASSWORD?: string
  LLM_PROVIDER?: string
  URL?: string
  AGENT_QUEUE?: Queue<AgentQueueMessage>
  AGENT_FLOW_WORKFLOWS?: Workflow
  R2_AGENT_MEMORY?: R2Bucket
  R2_AGENT_ARTIFACT?: R2Bucket
  AGENT_OS_ENABLED?: string
  AGENT_OS_PLANNER?: string
  AGENT_OS_RESEARCH?: string
  AGENT_OS_WRITER?: string
  AGENT_OS_CRITIC?: string
  AGENT_OS_MEMORY_R2?: string
  AGENT_OS_TOOLS_MCP_EXTERNAL?: string
  AGENT_OS_SCHEDULER_QUEUES?: string
  // agent-evidence
  AGENT_EVIDENCE_ENABLED?: string
  // agent-console
  AGENT_CONSOLE_ENABLED?: string
  AGENT_CONSOLE_RBAC?: string
  AGENT_CONSOLE_COST_DASHBOARD?: string
  AGENT_CONSOLE_FLOW_EDITOR?: string
  // agent-artifact
  AGENT_ARTIFACT_ENABLED?: string
  AGENT_ARTIFACT_R2_OFFLOAD?: string
  AGENT_ARTIFACT_CSV?: string
  AGENT_ARTIFACT_PDF?: string
  AGENT_ARTIFACT_PPTX?: string
  AGENT_ARTIFACT_NOTION?: string
  AGENT_ARTIFACT_SLACK?: string
  AGENT_ARTIFACT_GITHUB_ISSUE?: string
  AGENT_ARTIFACT_GITHUB_PR?: string
  AGENT_ARTIFACT_EMAIL?: string
  // agent-providers
  AGENT_PROVIDERS_ENABLED?: string
  AGENT_PROVIDERS_LLM_OPENAI?: string
  AGENT_PROVIDERS_LLM_ANTHROPIC?: string
  AGENT_PROVIDERS_LLM_GEMINI?: string
  AGENT_PROVIDERS_LLM_OPENROUTER?: string
  AGENT_PROVIDERS_LLM_OPENCODE?: string
  AGENT_PROVIDERS_SEARCH_TAVILY?: string
  AGENT_PROVIDERS_SEARCH_EXA?: string
  AGENT_PROVIDERS_SEARCH_JINA?: string
  AGENT_PROVIDERS_READER_JINA?: string
  AGENT_PROVIDERS_READER_FIRECRAWL?: string
  AGENT_PROVIDERS_READER_BROWSER?: string
  AGENT_PROVIDERS_READER_DIRECT_FETCH?: string
  AGENT_PROVIDERS_KNOWLEDGE_NOTION?: string
  AGENT_PROVIDERS_KNOWLEDGE_GITHUB?: string
  AGENT_PROVIDERS_KNOWLEDGE_DRIVE?: string
  AGENT_PROVIDERS_KNOWLEDGE_SQL?: string
  AGENT_PROVIDERS_ACTION_GITHUB_ISSUE?: string
  AGENT_PROVIDERS_ACTION_GITHUB_COMMENT?: string
  AGENT_PROVIDERS_ACTION_SLACK?: string
  AGENT_PROVIDERS_ACTION_NOTION?: string
  AGENT_PROVIDERS_ACTION_EMAIL?: string
  AGENT_PROVIDERS_ROUTING_FALLBACK?: string
  AGENT_PROVIDERS_ROUTING_HEALTH_CHECKS?: string
  AGENT_PROVIDERS_ROUTING_LOAD_BALANCE?: string
  AGENT_PROVIDERS_ROUTING_RATE_LIMITS?: string
  // agent-policy
  AGENT_POLICY_ENABLED?: string
  AGENT_POLICY_BUDGET_ENFORCE?: string
  AGENT_POLICY_PROVIDER_ENFORCE?: string
  AGENT_POLICY_QUALITY_ENFORCE?: string
  AGENT_POLICY_SECURITY_ENFORCE?: string
  AGENT_POLICY_HUMAN_GATES?: string
  // agent-flow
  AGENT_FLOW_ENABLED?: string
  AGENT_FLOW_DURABLE_EXECUTION?: string
  AGENT_FLOW_DEEP_RESEARCH?: string
  // routine runner on GitHub Actions (ADR 0009): flag in vars, the two credentials are secrets
  AGENT_ROUTINE_RUNNER_ACTIONS?: string
  /** "true" or a comma-separated list of routine ids: a successful run's agent/<sessionId> branch is merged into main, which deploys it. */
  AGENT_ROUTINE_AUTO_MERGE?: string
  /** Routines whose model calls never fall back to another provider: "true", "false" or a comma-separated list of routine ids. */
  AGENT_ROUTINE_STRICT_MODEL?: string
  ROUTINE_RUNNER_GITHUB_TOKEN?: string
  ROUTINE_RUNNER_SECRET?: string
  // GitHub App integration for admin repo access
  GITHUB_APP_ID?: string
  GITHUB_APP_SLUG?: string
  GITHUB_APP_PRIVATE_KEY?: string
  // routine notifications (option A: secrets live in env; unset = no global channels = no-op)
  NOTIFICATION_DISCORD_WEBHOOK_URL?: string
  NOTIFICATION_NTFY_TOPIC?: string
  // site analytics（docs/product/analytics/analytics-setup.md）：公開 ID 在 vars，憑證是 secret
  ANALYTICS_GA_ENABLED?: string
  ANALYTICS_GA_MEASUREMENT_ID?: string
  ANALYTICS_GA_PROPERTY_ID?: string
  ANALYTICS_CLARITY_ENABLED?: string
  ANALYTICS_CLARITY_PROJECT_ID?: string
  ANALYTICS_POSTHOG_ENABLED?: string
  ANALYTICS_POSTHOG_PROJECT_KEY?: string
  ANALYTICS_POSTHOG_INGEST_HOST?: string
  ANALYTICS_POSTHOG_SESSION_RECORDING?: string
  ANALYTICS_POSTHOG_PROJECT_ID?: string
  ANALYTICS_POSTHOG_API_HOST?: string
  ANALYTICS_CF_ACCOUNT_ID?: string
  ANALYTICS_CF_SITE_TAG?: string
  CF_ANALYTICS_API_TOKEN?: string
  GA_SERVICE_ACCOUNT_JSON?: string
  CLARITY_API_TOKEN?: string
  POSTHOG_PERSONAL_API_KEY?: string
}

export function getEnv(): Env {
  return workerEnv as unknown as Env
}
