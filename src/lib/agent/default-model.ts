/**
 * Session 與排程任務沒有指定模型（DB 的 model 為 NULL）時用的模型。
 * 執行端（server/agents/session-do.ts）與後台表單的「預設」選項都讀這裡，兩邊才不會顯示與實際不同的模型。
 * 純資料，不 import 任何 provider 套件，前端可以直接引用。
 */
export const AGENT_DEFAULT_MODEL = { provider: 'gemini', model: 'gemini-4-hydrogen' } as const
