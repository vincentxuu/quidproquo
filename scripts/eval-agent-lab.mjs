#!/usr/bin/env node
/**
 * CLI 批次比較工具：固定問題下依序跑多個 Agent 框架 × Provider × Model，
 * 呼叫 POST /api/chat（admin 單次覆寫，繞過 semantic cache），輸出 Markdown 並排表。
 *
 * 範例：
 *   AGENT_LAB_BASE_URL=https://quidproquo.cc \
 *   AGENT_LAB_COOKIE="admin_session=..." \
 *   node scripts/eval-agent-lab.mjs \
 *     --frameworks native,ai-sdk,mastra,langgraph \
 *     --providers gemini,openai,opencode-go \
 *     --query "幫我整理這個部落格談 RAG 評估的核心重點"
 *
 *   # 只看矩陣計畫，不發送請求：
 *   node scripts/eval-agent-lab.mjs --frameworks native,ai-sdk --providers gemini,openai --dry-run
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';

const DEFAULT_BASE_URL = process.env.AGENT_LAB_BASE_URL ?? process.env.RAG_EVAL_BASE_URL ?? 'http://127.0.0.1:4321';
const DEFAULT_COOKIE = process.env.AGENT_LAB_COOKIE ?? process.env.RAG_EVAL_COOKIE ?? '';
const DEFAULT_QUERY = '幫我整理這個部落格談 RAG 評估的核心重點';
const DEFAULT_FRAMEWORKS = ['native', 'ai-sdk'];
const DATASET_PATH = path.resolve('docs/rag-golden-dataset.json');

export function parseCsv(raw) {
  return String(raw ?? '')
    .split(',')
    .map(item => item.trim())
    .filter(Boolean);
}

export function parseArgs(argv) {
  const opts = {
    baseUrl: DEFAULT_BASE_URL,
    cookie: DEFAULT_COOKIE,
    frameworks: DEFAULT_FRAMEWORKS,
    providers: [''],
    model: '',
    query: '',
    cases: 0,
    allowFallback: false,
    dryRun: false,
    out: '',
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = () => argv[++i] ?? '';
    if (arg === '--frameworks') opts.frameworks = parseCsv(next());
    else if (arg === '--providers') {
      const list = parseCsv(next());
      opts.providers = list.length > 0 ? list : [''];
    } else if (arg === '--model') opts.model = next().trim();
    else if (arg === '--query') opts.query = next().trim();
    else if (arg === '--cases') opts.cases = Math.max(0, Number(next()) || 0);
    else if (arg === '--base-url') opts.baseUrl = next().trim();
    else if (arg === '--out') opts.out = next().trim();
    else if (arg === '--allow-fallback') opts.allowFallback = true;
    else if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--help' || arg === '-h') opts.help = true;
  }
  return opts;
}

export function buildMatrix(opts, queries) {
  const jobs = [];
  for (const query of queries) {
    for (const provider of opts.providers) {
      for (const framework of opts.frameworks) {
        jobs.push({
          query,
          provider,
          framework,
          model: opts.model || '',
          disableFallback: !opts.allowFallback,
        });
      }
    }
  }
  return jobs;
}

export function buildRequestBody(job) {
  return {
    message: job.query,
    thread_id: `agent-lab-cli-${job.framework}-${crypto.randomUUID()}`,
    pipelineEngine: 'agent',
    agentFramework: job.framework,
    cacheMode: 'bypass',
    ...(job.provider ? { provider: job.provider } : {}),
    ...(job.model ? { model: job.model } : {}),
    ...(job.disableFallback ? { disableFallback: true } : {}),
  };
}

export function parseSseBlock(block) {
  const lines = block.split('\n');
  let type = 'token';
  let raw = '';
  for (const line of lines) {
    if (line.startsWith('event:')) type = line.slice(6).trim();
    else if (line.startsWith('data:')) raw = line.slice(5).trim();
  }
  if (!raw) return null;
  try {
    return { type, data: JSON.parse(raw) };
  } catch {
    return null;
  }
}

function escapeCell(value) {
  return String(value ?? '—').replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
}

export function formatMarkdownTable(results) {
  const header = [
    '| Framework | Provider | Actual Model | Fallback | Status | Duration | Turns | Tools | Tokens (in/out) | Forced Finish | Preview / Error |',
    '| --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |',
  ];
  const rows = results.map(r => {
    const meta = r.meta ?? {};
    const duration = typeof meta.durationMs === 'number'
      ? `${(meta.durationMs / 1000).toFixed(2)}s`
      : `${(r.elapsedMs / 1000).toFixed(2)}s`;
    const tokens = r.usage ? `${r.usage.input}/${r.usage.output}` : '—';
    const preview = r.status === 'error'
      ? `ERR: ${r.error ?? 'unknown'}`
      : r.text.slice(0, 60) + (r.text.length > 60 ? '…' : '');
    return `| ${[
      r.framework,
      r.provider || 'route-default',
      meta.model || '—',
      meta.isFallback ? 'YES' : 'no',
      r.status,
      duration,
      meta.turns ?? '—',
      meta.toolCalls ?? '—',
      tokens,
      meta.forcedFinish === true ? 'yes' : meta.forcedFinish === false ? 'no' : '—',
      preview,
    ].map(escapeCell).join(' | ')} |`;
  });
  return [...header, ...rows].join('\n');
}

async function loadQueries(opts) {
  if (opts.query) return [opts.query];
  if (opts.cases > 0 && fs.existsSync(DATASET_PATH)) {
    const raw = JSON.parse(fs.readFileSync(DATASET_PATH, 'utf8'));
    const list = Array.isArray(raw) ? raw : raw.cases ?? raw.items ?? [];
    const queries = list.slice(0, opts.cases).map(item => item.query ?? item.question).filter(Boolean);
    if (queries.length > 0) return queries;
  }
  return [DEFAULT_QUERY];
}

async function runJob(job, baseUrl, cookie) {
  const startedAt = Date.now();
  const headers = { 'Content-Type': 'application/json' };
  if (cookie) headers.Cookie = cookie;

  const resp = await fetch(`${baseUrl.replace(/\/$/, '')}/api/chat`, {
    method: 'POST',
    headers,
    body: JSON.stringify(buildRequestBody(job)),
  });
  if (!resp.ok) {
    const payload = await resp.json().catch(() => ({}));
    return {
      ...job,
      status: 'error',
      elapsedMs: Date.now() - startedAt,
      text: '',
      error: payload.message ?? payload.error ?? `HTTP ${resp.status}`,
    };
  }
  if (!resp.body) {
    return { ...job, status: 'error', elapsedMs: Date.now() - startedAt, text: '', error: 'Empty stream' };
  }

  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let text = '';
  let terminated = false;
  let usage;
  let meta;
  let error;

  const handle = (ev) => {
    if (!ev) return;
    if (ev.type === 'token' && typeof ev.data?.text === 'string') text += ev.data.text;
    else if (ev.type === 'done') {
      terminated = true;
      usage = ev.data?.usage;
      meta = ev.data?.run_meta;
    } else if (ev.type === 'error') {
      terminated = true;
      error = typeof ev.data?.message === 'string' ? ev.data.message.split('\n')[0] : 'Stream error';
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const blocks = buffer.split('\n\n');
    buffer = blocks.pop() ?? '';
    for (const block of blocks) handle(parseSseBlock(block));
  }
  if (buffer.trim()) handle(parseSseBlock(buffer));

  if (!terminated) {
    return { ...job, status: 'error', elapsedMs: Date.now() - startedAt, text, usage, meta, error: 'Stream terminated before done' };
  }
  if (error) {
    return { ...job, status: 'error', elapsedMs: Date.now() - startedAt, text, usage, meta, error };
  }
  return { ...job, status: 'success', elapsedMs: Date.now() - startedAt, text, usage, meta };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log('Usage: node scripts/eval-agent-lab.mjs [--frameworks a,b] [--providers p1,p2] [--model id] [--query "..."] [--cases N] [--base-url url] [--allow-fallback] [--dry-run] [--out path]');
    return;
  }
  const queries = await loadQueries(opts);
  const jobs = buildMatrix(opts, queries);

  if (opts.dryRun) {
    console.log(`Dry run: ${jobs.length} job(s) against ${opts.baseUrl}`);
    for (const [i, job] of jobs.entries()) {
      console.log(`${i + 1}. framework=${job.framework} provider=${job.provider || 'route-default'} model=${job.model || 'default'} disableFallback=${job.disableFallback} query=${JSON.stringify(job.query)}`);
    }
    return;
  }

  if (!opts.cookie) {
    console.warn('Warning: AGENT_LAB_COOKIE is empty — /api/chat will ignore admin-only overrides.');
  }

  const results = [];
  for (const [i, job] of jobs.entries()) {
    console.error(`[${i + 1}/${jobs.length}] ${job.framework} × ${job.provider || 'route-default'} ...`);
    const result = await runJob(job, opts.baseUrl, opts.cookie);
    results.push(result);
  }

  const markdown = formatMarkdownTable(results);
  console.log('\n' + markdown + '\n');

  if (opts.out) {
    const outPath = path.resolve(opts.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    const content = outPath.endsWith('.json') ? JSON.stringify({ baseUrl: opts.baseUrl, results }, null, 2) : markdown + '\n';
    fs.writeFileSync(outPath, content, 'utf8');
    console.error(`Saved report to ${outPath}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
