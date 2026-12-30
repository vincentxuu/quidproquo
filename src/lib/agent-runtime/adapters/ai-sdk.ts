import { env } from 'cloudflare:workers'
import type { AgentAdapter } from '../adapter'
import { createAiSdkRouteModel } from './ai-sdk-route-model'
import { runAiSdkFollowUp, runAiSdkLoop } from './ai-sdk-loop'

/** `ai-sdk`：Vercel AI SDK 的 generateText 工具迴圈，在目前的 Worker 請求裡執行。 */
export const runAiSdkAgent: AgentAdapter = async ({ input, route, tools, emit }) => {
  const binding = (env as unknown as { AI?: Ai }).AI
  const languageModel = createAiSdkRouteModel(route, { binding })

  const loop = await runAiSdkLoop(languageModel, {
    system: input.system,
    messages: input.messages,
    tools,
    limits: input.limits,
    maxOutputTokens: input.maxOutputTokens,
    onStep: emit,
  })

  return {
    text: loop.text,
    usage: loop.usage,
    turns: loop.turns,
    forcedFinish: loop.forcedFinish,
    followUp: (prompt) =>
      runAiSdkFollowUp(languageModel, {
        system: input.system,
        messages: input.messages,
        responseMessages: loop.responseMessages,
        prompt,
        maxOutputTokens: input.maxOutputTokens,
        stepTimeoutMs: input.limits.stepTimeoutMs,
      }),
  }
}
