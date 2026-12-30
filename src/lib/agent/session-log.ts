/**
 * A session's transcript in D1: `agent_messages` is the model history, `agent_events` the timeline
 * the admin session page renders. Every executor writes through here (AgentSessionDO, the
 * durable loop, and the ingest API the GitHub Actions runner posts to), so rows look the same
 * whichever executor ran the session.
 */
import type { SessionEvent } from './events'
import { fromSessionEvent } from './events'

export interface SessionMessageRow {
  role: 'user' | 'assistant' | 'tool_result'
  content: string
  toolCallId?: string
  toolName?: string
}

export async function appendSessionEvent(
  db: D1Database,
  sessionId: string,
  event: SessionEvent,
  kv?: KVNamespace,
): Promise<void> {
  const seqRow = await db
    .prepare('SELECT COALESCE(MAX(seq), -1) + 1 AS n FROM agent_events WHERE session_id = ?')
    .bind(sessionId)
    .first<{ n: number }>()
  const seq = seqRow?.n ?? 0
  const row = fromSessionEvent(sessionId, seq, event)

  const result = await db
    .prepare(
      'INSERT INTO agent_events (session_id, seq, type, payload_json, created_at, event_id) VALUES (?, ?, ?, ?, ?, NULL)',
    )
    .bind(row.session_id, row.seq, row.type, row.payload_json, row.created_at)
    .run()

  const eventId = result.meta?.last_row_id
  if (eventId) {
    await db
      .prepare('UPDATE agent_events SET event_id = ? WHERE session_id = ? AND seq = ?')
      .bind(eventId, sessionId, seq)
      .run()
    // The SSE watch endpoint long-polls this key to learn that a new event exists.
    if (kv) await kv.put(`session:${sessionId}:last_event`, String(eventId))
  }
}

export async function appendSessionMessage(db: D1Database, sessionId: string, msg: SessionMessageRow): Promise<void> {
  const seqRow = await db
    .prepare('SELECT COALESCE(MAX(seq), -1) + 1 AS n FROM agent_messages WHERE session_id = ?')
    .bind(sessionId)
    .first<{ n: number }>()
  const seq = seqRow?.n ?? 0
  await db
    .prepare(
      'INSERT INTO agent_messages (session_id, seq, role, content_json, tool_call_id, tool_name, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    )
    .bind(sessionId, seq, msg.role, JSON.stringify(msg.content), msg.toolCallId ?? null, msg.toolName ?? null, Date.now())
    .run()
}
