#!/usr/bin/env node
/**
 * 每週抽查 signals 的事實錯誤率：抽樣、檢查查證結果格式、彙整各週趨勢。
 * 查證本身由 daily-digest-audit skill 的 agent 做；這支腳本只處理固定步驟。
 *
 *   node scripts/signal-audit.mjs sample --end YYYY-MM-DD [--n 10] [--days 7]
 *   node scripts/signal-audit.mjs validate --end YYYY-MM-DD
 *   node scripts/signal-audit.mjs summary [--weeks 8]
 *
 * sample 寫 .work/signal-audit/<end>.sample.json；agent 寫 <end>.result.json；
 * validate 檢查 result 與 sample 對得上、欄位合法；summary 印出各週錯誤率。
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SIGNALS_DIR = join(ROOT, 'src/data/daily-signals');
const OUT_DIR = join(ROOT, '.work/signal-audit');

/** 算進錯誤率的判定。unverifiable 另外統計，不算對也不算錯。 */
export const ERROR_VERDICTS = ['wrong-date', 'wrong-number', 'overstated', 'wrong-fact', 'stale'];
export const VERDICTS = ['correct', ...ERROR_VERDICTS, 'unverifiable'];

function hashSeed(s) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  return h >>> 0;
}
function mulberry32(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 簡單隨機抽樣（不依 relevance 加權），同一個 end 日期永遠抽到同一批。 */
export function sampleSignals(pool, n, seedKey) {
  const rand = mulberry32(hashSeed(seedKey));
  const arr = [...pool];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, Math.min(n, arr.length));
}

export function daysEnding(end, days) {
  const t = Date.parse(`${end}T12:00:00Z`);
  return [...Array(days)].map((_, i) => new Date(t - (days - 1 - i) * 864e5).toISOString().slice(0, 10));
}

export function validateResult(sample, result) {
  const problems = [];
  const want = new Set(sample.items.map(x => x.key));
  const got = new Map((result.items ?? []).map(x => [x.key, x]));
  for (const k of want) if (!got.has(k)) problems.push(`缺少 ${k} 的判定`);
  for (const [k, x] of got) {
    if (!want.has(k)) problems.push(`${k} 不在抽樣名單裡`);
    if (!VERDICTS.includes(x.verdict)) problems.push(`${k} verdict 不合法：${x.verdict}`);
    if (typeof x.primarySource !== 'boolean') problems.push(`${k} 缺 primarySource（signal 原本的主來源是不是一手）`);
    if (x.verdict !== 'unverifiable' && !/^https?:\/\//.test(x.evidenceUrl ?? '')) problems.push(`${k} 缺 evidenceUrl（判定依據的一手或原始來源）`);
    if (x.verdict !== 'correct' && !String(x.note ?? '').trim()) problems.push(`${k} 判定為 ${x.verdict} 但沒寫 note`);
  }
  return problems;
}

export function scoreResult(result) {
  const items = result.items ?? [];
  const count = v => items.filter(x => x.verdict === v).length;
  const verifiable = items.filter(x => x.verdict !== 'unverifiable').length;
  const errors = items.filter(x => ERROR_VERDICTS.includes(x.verdict)).length;
  return {
    n: items.length, verifiable, errors,
    errorRate: verifiable ? errors / verifiable : null,
    unverifiable: count('unverifiable'),
    nonPrimary: items.filter(x => x.primarySource === false).length,
    byVerdict: Object.fromEntries(VERDICTS.map(v => [v, count(v)])),
  };
}

function argVal(args, name, def) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
}

function sample(args) {
  const end = argVal(args, '--end');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(end ?? '')) throw new Error('需要 --end YYYY-MM-DD');
  const n = Number(argVal(args, '--n', '10'));
  const days = daysEnding(end, Number(argVal(args, '--days', '7')));
  const pool = [];
  const missing = [];
  for (const d of days) {
    const p = join(SIGNALS_DIR, `${d}.json`);
    if (!existsSync(p)) { missing.push(d); continue; }
    const j = JSON.parse(readFileSync(p, 'utf8'));
    for (const s of j.signals ?? []) {
      // 只給查證需要的欄位；不給 crossValidated／佐證，避免查證者被原本的判斷帶著走
      pool.push({ key: `${d}/${s.id}`, signalDate: d, title: s.title, summary: s.summary, source: s.source, sourceUrl: s.sourceUrl, publishedDate: s.publishedDate, category: s.category });
    }
  }
  const items = sampleSignals(pool, n, end);
  mkdirSync(OUT_DIR, { recursive: true });
  const out = join(OUT_DIR, `${end}.sample.json`);
  writeFileSync(out, JSON.stringify({ end, days, missingDays: missing, poolSize: pool.length, items }, null, 2) + '\n');
  console.log(`sample ${end}: ${items.length}/${pool.length} 則（${days[0]}～${end}${missing.length ? `，缺 ${missing.join('、')}` : ''}）→ ${out}`);
}

function validate(args) {
  const end = argVal(args, '--end');
  const sp = join(OUT_DIR, `${end}.sample.json`);
  const rp = join(OUT_DIR, `${end}.result.json`);
  if (!existsSync(sp) || !existsSync(rp)) throw new Error(`找不到 ${sp} 或 ${rp}`);
  const result = JSON.parse(readFileSync(rp, 'utf8'));
  const problems = validateResult(JSON.parse(readFileSync(sp, 'utf8')), result);
  if (problems.length) {
    console.log(`validate ${end}: ${problems.length} 個問題`);
    for (const p of problems) console.log(`  ✗ ${p}`);
    process.exitCode = 1;
    return;
  }
  const s = scoreResult(result);
  console.log(`validate ${end}: ✅ ${s.n} 則，可查證 ${s.verifiable}，錯 ${s.errors}（${s.errorRate === null ? '—' : `${Math.round(s.errorRate * 100)}%`}），查不到 ${s.unverifiable}，主來源非一手 ${s.nonPrimary}`);
}

function summary(args) {
  const weeks = Number(argVal(args, '--weeks', '8'));
  const files = existsSync(OUT_DIR) ? readdirSync(OUT_DIR).filter(f => f.endsWith('.result.json')).sort().slice(-weeks) : [];
  if (!files.length) { console.log('尚無抽查紀錄'); return; }
  const L = ['| 週（結束日） | 抽樣 | 可查證 | 錯誤 | 錯誤率 | 查不到 | 主來源非一手 | 錯誤類型 |', '|---|---|---|---|---|---|---|---|'];
  for (const f of files) {
    const s = scoreResult(JSON.parse(readFileSync(join(OUT_DIR, f), 'utf8')));
    const types = ERROR_VERDICTS.filter(v => s.byVerdict[v]).map(v => `${v} ${s.byVerdict[v]}`).join('、') || '—';
    L.push(`| ${f.slice(0, 10)} | ${s.n} | ${s.verifiable} | ${s.errors} | ${s.errorRate === null ? '—' : `${Math.round(s.errorRate * 100)}%`} | ${s.unverifiable} | ${s.nonPrimary} | ${types} |`);
  }
  L.push('', '每週只抽 10 則，單週錯誤率的誤差很大（1 則就是 10 個百分點）；看連續幾週的趨勢與錯誤類型，不看單週數字。');
  console.log(L.join('\n'));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [cmd, ...args] = process.argv.slice(2);
  const run = { sample, validate, summary }[cmd];
  if (!run) {
    console.error('用法：node scripts/signal-audit.mjs <sample|validate|summary> [--end YYYY-MM-DD] [--n 10] [--weeks 8]');
    process.exit(2);
  }
  try { run(args); } catch (e) { console.error(e.message ?? e); process.exit(1); }
}
