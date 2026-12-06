#!/usr/bin/env node
/**
 * 從 signals 主來源頁面的 metadata 讀發佈日期，和 signals 的 publishedDate 對照。
 * 日期錯、舊聞當新聞是 LLM 自己讀頁面時最常見的錯，這支腳本把它改成固定步驟。
 *
 *   node scripts/source-dates.mjs check [--date YYYY-MM-DD] [--file path.json]
 *
 * 讀頁面的順序：JSON-LD datePublished → meta（article:published_time 等）→ 第一個 <time datetime>。
 * 結果寫 .work/source-dates/<date>.json，並印出 mismatch／stale／not-found／fetch-failed。
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SIGNALS_DIR = join(ROOT, 'src/data/daily-signals');
const OUT_DIR = join(ROOT, '.work/source-dates');
/** 頁面日期比 signals 日期早超過這麼多天，算舊聞。 */
export const STALE_DAYS = 7;
/** 頁面 metadata 常用 UTC、我們用台北日期，差一天以內不算錯。 */
export const TOLERANCE_DAYS = 1;

const META_KEYS = [
  'article:published_time', 'og:published_time', 'datepublished', 'publishdate', 'pubdate',
  'publish-date', 'parsely-pub-date', 'sailthru.date', 'dc.date', 'dc.date.issued', 'date',
];

/** 把各種日期字串轉成 YYYY-MM-DD；時區有寫就換成台北日期，沒寫就照字面。 */
export function toTaipeiDate(raw) {
  const s = String(raw ?? '').trim();
  const plain = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (plain) return s;
  const t = Date.parse(s);
  if (Number.isNaN(t)) {
    const m = s.match(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
    return m ? `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}` : '';
  }
  if (!/[zZ]|[+-]\d{2}:?\d{2}$/.test(s) && /^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  return new Date(t + 8 * 3600e3).toISOString().slice(0, 10);
}

function jsonLdDates(html) {
  const out = [];
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    let data;
    try { data = JSON.parse(m[1].trim()); } catch { continue; }
    const walk = (x) => {
      if (Array.isArray(x)) return x.forEach(walk);
      if (!x || typeof x !== 'object') return;
      if (typeof x.datePublished === 'string') out.push(x.datePublished);
      if (x['@graph']) walk(x['@graph']);
      if (x.mainEntity) walk(x.mainEntity);
    };
    walk(data);
  }
  return out;
}

/** 回傳 { date, via }，找不到時 date 為空字串。 */
export function extractPublishedDate(html) {
  const ld = jsonLdDates(html).map(toTaipeiDate).find(Boolean);
  if (ld) return { date: ld, via: 'json-ld' };
  const metas = [...html.matchAll(/<meta\b[^>]*>/gi)].map(m => m[0]);
  for (const key of META_KEYS) {
    for (const tag of metas) {
      const name = tag.match(/\b(?:property|name|itemprop)\s*=\s*["']([^"']+)["']/i)?.[1]?.toLowerCase();
      if (name !== key) continue;
      const d = toTaipeiDate(tag.match(/\bcontent\s*=\s*["']([^"']+)["']/i)?.[1]);
      if (d) return { date: d, via: `meta:${key}` };
    }
  }
  const time = html.match(/<time\b[^>]*\bdatetime\s*=\s*["']([^"']+)["']/i)?.[1];
  const td = toTaipeiDate(time);
  if (td) return { date: td, via: 'time' };
  return { date: '', via: '' };
}

const dayDiff = (a, b) => Math.round((Date.parse(`${a}T00:00:00Z`) - Date.parse(`${b}T00:00:00Z`)) / 864e5);

/** 對照一則 signal：ok／mismatch／stale／not-found／fetch-failed。 */
export function judge(signal, fileDate, found) {
  if (found.error) return { status: 'fetch-failed', detail: found.error };
  if (!found.date) return { status: 'not-found', detail: '頁面沒有可讀的發佈日期 metadata' };
  if (dayDiff(fileDate, found.date) > STALE_DAYS) {
    return { status: 'stale', detail: `頁面發佈於 ${found.date}，比 ${fileDate} 早 ${dayDiff(fileDate, found.date)} 天` };
  }
  if (Math.abs(dayDiff(signal.publishedDate, found.date)) > TOLERANCE_DAYS) {
    return { status: 'mismatch', detail: `signal 寫 ${signal.publishedDate}，頁面 ${found.date}（${found.via}）` };
  }
  return { status: 'ok', detail: `${found.date}（${found.via}）` };
}

async function fetchDate(url) {
  try {
    const r = await fetch(url, {
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; quidproquo-source-dates/1.0)', accept: 'text/html,*/*' },
      redirect: 'follow', signal: AbortSignal.timeout(15000),
    });
    if (!r.ok) return { error: `HTTP ${r.status}` };
    const ct = r.headers.get('content-type') ?? '';
    if (!/html|xml/.test(ct)) return { error: `不是 HTML（${ct || '無 content-type'}）` };
    return extractPublishedDate((await r.text()).slice(0, 600_000));
  } catch (e) {
    return { error: e.name === 'TimeoutError' ? '逾時' : String(e.message ?? e) };
  }
}

function argVal(args, name, def) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
}

async function check(args) {
  const date = argVal(args, '--date', new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10));
  const file = argVal(args, '--file', join(SIGNALS_DIR, `${date}.json`));
  if (!existsSync(file)) throw new Error(`找不到 ${file}`);
  const signals = JSON.parse(readFileSync(file, 'utf8')).signals ?? [];
  const results = [];
  const queue = [...signals];
  await Promise.all([...Array(8)].map(async () => {
    while (queue.length) {
      const s = queue.shift();
      results.push({ id: s.id, title: s.title, sourceUrl: s.sourceUrl, publishedDate: s.publishedDate, ...judge(s, date, await fetchDate(s.sourceUrl)) });
    }
  }));
  results.sort((a, b) => a.id.localeCompare(b.id));
  mkdirSync(OUT_DIR, { recursive: true });
  const out = join(OUT_DIR, `${date}.json`);
  writeFileSync(out, JSON.stringify({ date, checkedAt: new Date().toISOString(), results }, null, 2) + '\n');
  const count = s => results.filter(r => r.status === s).length;
  console.log(`source-dates ${date}: ${results.length} 則；ok ${count('ok')}、mismatch ${count('mismatch')}、stale ${count('stale')}、not-found ${count('not-found')}、fetch-failed ${count('fetch-failed')} → ${out}`);
  for (const r of results.filter(r => r.status !== 'ok')) console.log(`  ${r.status === 'mismatch' || r.status === 'stale' ? '✗' : '?'} ${r.id} [${r.status}] ${r.detail} — ${r.title}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [cmd, ...args] = process.argv.slice(2);
  if (cmd !== 'check') {
    console.error('用法：node scripts/source-dates.mjs check [--date YYYY-MM-DD] [--file path.json]');
    process.exit(2);
  }
  check(args).catch(e => { console.error(e.message ?? e); process.exit(1); });
}
