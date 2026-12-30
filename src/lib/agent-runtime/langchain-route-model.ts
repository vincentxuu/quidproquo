import { BaseChatModel, type BaseChatModelCallOptions, type BindToolsInput } from '@langchain/core/language_models/chat_models'
import { AIMessage, type BaseMessage } from '@langchain/core/messages'
import type { ChatResult } from '@langchain/core/outputs'
import { createToolCallingChatModel, type ProviderApiKeys } from '../retrieval/model'
import { withProviderKey } from '../retrieval/provider-key-store'
import type { ModelRouteEntry } from '../model-routes/defaults'
import type { RouteAttempt } from '../model-routes/failover'
import type { AgentRouteController } from './route'
import { contentToText } from './adapter'

/**
 * native／langchain／langgraph 共用的 LangChain chat model：每次呼叫交給路由控制器，
 * 由它挑項目與金鑰，再用 `createToolCallingChatModel` 建該項目的 client（ChatOpenAI、
 * ChatGoogleGenerativeAI、Workers AI REST）。
 *
 * 不用 LangChain 的 `withFallbacks`：它每次呼叫都從第一個模型重來，沒有「一段執行黏在
 * 回答過的項目上」的語意，也不會換金鑰。
 */

interface RouteChatCallOptions extends BaseChatModelCallOptions {
  tools?: BindToolsInput[]
  toolKwargs?: Record<string, unknown>
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- provider clients' invoke/bindTools signatures differ
type EntryModel = { invoke: (...args: any[]) => Promise<unknown>; bindTools?: (...args: any[]) => unknown }

export interface RouteChatModelOptions {
  controller: AgentRouteController
  maxTokens: number
  apiKeys: ProviderApiKeys
  /** 一段執行固定的 ID（OpenCode Go 的 `x-opencode-session`）；沒給就每個實例產生一個 */
  sessionId?: string
}

export class RouteChatModel extends BaseChatModel<RouteChatCallOptions> {
  private readonly route: RouteChatModelOptions
  private readonly clients = new Map<string, EntryModel>()
  private readonly sessionId: string

  constructor(options: RouteChatModelOptions) {
    super({})
    this.route = options
    this.sessionId = options.sessionId ?? crypto.randomUUID()
  }

  _llmType(): string {
    return 'model-route'
  }

  override bindTools(tools: BindToolsInput[], kwargs?: Partial<RouteChatCallOptions>) {
    return this.withConfig({ tools, toolKwargs: kwargs as Record<string, unknown> | undefined })
  }

  private client(target: RouteAttempt<ModelRouteEntry>): EntryModel {
    const cacheKey = `${target.entryIndex}:${target.keyIndex}`
    let client = this.clients.get(cacheKey)
    if (!client) {
      const { entry, key } = target
      const apiKeys = key ? withProviderKey(this.route.apiKeys, entry.provider, key) : this.route.apiKeys
      client = createToolCallingChatModel(this.route.maxTokens, { route: { ...entry, fallback: target.entryIndex > 0 }, apiKeys, sessionId: this.sessionId }) as EntryModel
      this.clients.set(cacheKey, client)
    }
    return client
  }

  async _generate(messages: BaseMessage[], options: this['ParsedCallOptions']): Promise<ChatResult> {
    const tools = options.tools ?? []
    const message = await this.route.controller.call(async (target, signal) => {
      const client = this.client(target)
      let runnable: EntryModel = client
      if (tools.length > 0) {
        if (typeof client.bindTools !== 'function') throw new Error(`${target.entry.provider}/${target.entry.model} does not support tool calling`)
        runnable = client.bindTools(tools, options.toolKwargs) as EntryModel
      }
      return (await runnable.invoke(messages, { signal })) as AIMessage
    }, options.signal)
    const aiMessage = AIMessage.isInstance(message) ? message : new AIMessage({ content: contentToText((message as { content?: unknown })?.content) })
    return { generations: [{ text: contentToText(aiMessage.content), message: aiMessage }] }
  }
}
