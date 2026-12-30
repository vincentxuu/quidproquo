// 把 scripts/model-probe-runner.js 下載的結果 JSON 轉成 markdown 報告與路由分類建議。
//   npx tsx scripts/model-probe-report.mjs <model-probe-YYYY-MM-DD.json> [--out .research/model-capability-YYYY-MM-DD.md]
// 分類規則在 src/lib/model-probe/classify.ts（有單元測試），這裡只負責排版。
import fs from 'node:fs';
import path from 'node:path';
import { CHAT_LIGHT_MAX_MS, CHAT_LIGHT_MIN_JSON_RATE, intentHeadToHead, mergeResults, proposeRoutes } from '../src/lib/model-probe/classify.ts';

const args = process.argv.slice(2);
const input = args.find((a) => !a.startsWith('--'));
if (!input) {
  console.error('用法：npx tsx scripts/model-probe-report.mjs <results.json> [--out <path>]');
  process.exit(1);
}
const outFlag = args.indexOf('--out');
const data = JSON.parse(fs.readFileSync(input, 'utf8'));
const date = (data.finishedAt ?? data.generatedAt ?? new Date().toISOString()).slice(0, 10);
const outPath = outFlag >= 0 ? args[outFlag + 1] : path.join('.research', `model-capability-${date}.md`);

const results = mergeResults(data.results ?? []);
const routes = proposeRoutes(results);
const headToHead = intentHeadToHead(results);

const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const pct = (x) => (typeof x === 'number' ? `${Math.round(x * 100)}%` : '—');
const ms = (x) => (typeof x === 'number' ? `${Math.round(x)}` : '—');

function fail(t) {
  return `fail ${t.errorClass ?? ''}${t.httpStatus ? ` ${t.httpStatus}` : ''}`.trim();
}

const LLM_CELLS = {
  tool_call: (t) => (t.ok ? `pass ${ms(t.latencyMs)}ms` : t.detail?.textToolCall ? 'fail (text call)' : t.errorClass ? fail(t) : 'fail (no call)'),
  json: (t) => (t.errorClass ? fail(t) : `${t.detail.passed}/${t.detail.runs} (strict ${t.detail.strictPassed})`),
  zh_tw: (t) => (t.errorClass ? fail(t) : `簡${t.detail.simplifiedChars}/詞${t.detail.phraseChanges}/用語${t.detail.mainlandTermCount}`),
  latency: (t) => (t.errorClass ? fail(t) : `${ms(t.ttftMs)} / ${ms(t.latencyMs)}`),
  long_output: (t) => (t.errorClass ? fail(t) : `${t.ok ? 'ok' : t.detail.truncated ? 'truncated' : 'short'} ${t.detail.cjkChars}字`),
  intent: (t) => (t.errorClass ? fail(t) : `${t.detail.labelCorrect}/6, page ${t.detail.pageCorrect}/${t.detail.pageScored}`),
};

const lines = [];
lines.push(`# 模型能力探測 ${date}`, '');
lines.push(`來源：\`${path.basename(input)}\`（${data.generatedAt ?? '?'} → ${data.finishedAt ?? '未跑完'}）。OpenRouter 清單：${data.openRouterSource ?? '?'}。`, '');
lines.push(`缺少的金鑰：${(data.missingKeys ?? []).join('、') || '無'}。`, '');

lines.push('## 路由分類建議', '');
lines.push(`規則：agent-tools 要 tool_call 通過；chat-light 要 json 通過率 ≥ ${Math.round(CHAT_LIGHT_MIN_JSON_RATE * 100)}% 且短回覆 ≤ ${CHAT_LIGHT_MAX_MS} ms；chat-writer 依繁中問題數（簡體字＋詞彙轉換＋中國用語）再依延遲排序；digest 要長輸出沒被截斷；其他類型依通過後延遲排序。這是建議，寫進路由前要站主確認（ADR 0007）。`, '');
for (const [route, entries] of Object.entries(routes)) {
  lines.push(`### ${route}`, '');
  if (entries.length === 0) {
    lines.push('（沒有候選通過）', '');
    continue;
  }
  entries.forEach((e, i) => lines.push(`${i + 1}. \`${e.provider}:${e.model}\` — ${ms(e.latencyMs)} ms，${esc(e.why)}`));
  lines.push('');
}

lines.push('## Planner 分類題：決策模型 vs LLM', '');
lines.push('同 6 題（2 題站內、2 題站外、2 題需要追問）＋「是否在問正在看的這篇」。LLM 只列準確率最高的 5 個。', '');
lines.push('| 類型 | 模型 | 分類準確率 | 指本頁準確率 | 平均延遲 ms | 平均信心 |', '|---|---|---|---|---|---|');
for (const r of headToHead) {
  lines.push(`| ${r.kind} | \`${esc(`${r.provider}:${r.model}`)}\` | ${pct(r.labelAccuracy)} | ${pct(r.pageAccuracy)} | ${ms(r.latencyMs)} | ${r.meanConfidence ?? '—'} |`);
}
lines.push('');

lines.push('## LLM 明細', '');
lines.push('zh_tw 欄是 OpenCC 轉換前後的差異字數（簡＝簡轉繁、詞＝台灣詞彙轉換）與中國用語次數，只報數字不下結論；latency 欄是首字 / 總時間（ms）。', '');
const llmTests = Object.keys(LLM_CELLS);
lines.push(`| 模型 | ${llmTests.join(' | ')} |`, `|---|${llmTests.map(() => '---').join('|')}|`);
for (const r of results.filter((x) => x.candidate.type === 'llm')) {
  const flag = r.candidate.unlisted ? ' (unlisted)' : '';
  const cells = llmTests.map((name) => (r.tests[name] ? esc(LLM_CELLS[name](r.tests[name])) : '—'));
  lines.push(`| \`${esc(`${r.candidate.provider}:${r.candidate.model}`)}\`${flag} | ${cells.join(' | ')} |`);
}
lines.push('');

const DETAIL = {
  rerank: (t) => `order ${JSON.stringify(t.detail.order ?? [])}`,
  asr_en: (t) => `score ${t.detail.score ?? '—'}：${t.detail.transcript ?? ''}`,
  image: (t) => `${t.detail.format ?? '?'} ${t.detail.bytes ?? '?'} bytes`,
  moderation: (t) => `${t.detail.correct ?? 0}/${t.detail.total ?? 4} correct`,
  decision: (t) => `label ${t.detail.labelCorrect}/6, page ${t.detail.pageCorrect}/${t.detail.pageScored}, conf ${t.detail.meanConfidence ?? '—'}`,
  extraction: (t) => `${t.detail.matched}/${t.detail.total} fields; ${Object.entries(t.detail.fields ?? {}).map(([k, v]) => `${k}=${v.match ? 'ok' : 'x'}${v.confidence !== undefined ? `(${Number(v.confidence).toFixed(2)})` : ''}`).join(' ')}`,
};

for (const type of ['rerank', 'asr', 'image', 'moderation', 'decision', 'extraction']) {
  const rows = results.filter((x) => x.candidate.type === type);
  if (rows.length === 0) continue;
  lines.push(`## ${type}`, '', '| 模型 | 測試 | 結果 | 延遲 ms | 說明 |', '|---|---|---|---|---|');
  for (const r of rows) {
    for (const [name, t] of Object.entries(r.tests)) {
      const note = t.errorClass ? esc(t.error) : esc(DETAIL[name]?.(t) ?? '');
      lines.push(`| \`${esc(`${r.candidate.provider}:${r.candidate.model}`)}\` | ${name} | ${t.ok ? 'pass' : fail(t)} | ${ms(t.latencyMs)} | ${note} |`);
    }
  }
  lines.push('');
}

lines.push('## 失敗原因', '');
const failures = results.flatMap((r) => Object.entries(r.tests).filter(([, t]) => t.errorClass).map(([name, t]) => ({ r, name, t })));
if (failures.length === 0) lines.push('（無）');
for (const { r, name, t } of failures) lines.push(`- \`${r.candidate.provider}:${r.candidate.model}\` ${name}：${t.errorClass}${t.httpStatus ? ` ${t.httpStatus}` : ''} — ${esc(t.error)}`);
lines.push('');

lines.push('## 未探測', '');
for (const e of data.excluded ?? []) lines.push(`- ${e.type} \`${e.provider}:${e.model}\`：${e.reason}`);
lines.push('');

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join('\n'));
console.log(`wrote ${outPath}`);
