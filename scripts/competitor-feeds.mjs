#!/usr/bin/env node
/**
 * AI 日報參考源：收集競品快照、比對 signals、檢查 signals 佐證來源分級。
 * 競品只當警示（漏報、不一致、選題偏向），不當事實來源。
 *
 *   node scripts/competitor-feeds.mjs collect [--date YYYY-MM-DD] [--hours 48]
 *   node scripts/competitor-feeds.mjs compare [--date YYYY-MM-DD]
 *   node scripts/competitor-feeds.mjs check-sources [--date YYYY-MM-DD | --since YYYY-MM-DD] [--strict]
 *   node scripts/competitor-feeds.mjs weekly [--end YYYY-MM-DD]
 *
 * collect 寫 .work/competitor-feeds/<date>.jsonl 與 <date>.status.json；
 * compare 寫 .work/competitor-feeds/<date>.compare.md 與 .compare.json；weekly 把最近 7 天的 compare.json 彙整印出；
 * check-sources 印出問題，--strict 時有問題 exit 1；--since 檢查該日起每一份 signals（verify 用，擋主來源只有 C 級／社群、
 * 佐證算進 C 級或社群、只有 C 級佐證卻標 crossValidated 的 signals 進 main）。
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as OpenCC from 'opencc-js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, '.work/competitor-feeds');
const FEEDS_CONFIG = join(ROOT, 'scripts/config/competitor-feeds.json');
const TIERS_CONFIG = join(ROOT, 'scripts/config/news-source-tiers.json');
const OFFICIAL_CONFIG = join(ROOT, 'scripts/config/official-domains.json');
/** 這幾類的發佈方就是 companies 裡的公司，主來源必須是它自己的網域。廠商動態、工具、開源常由第三方發佈或媒體報導，不套用。 */
export const OFFICIAL_SOURCE_CATEGORIES = new Set(['model-release', 'framework-release', 'pricing-change']);
const SIGNALS_DIR = join(ROOT, 'src/data/daily-signals');
const UA = 'Mozilla/5.0 (compatible; quidproquo-feed-reader/1.0)';

// ---------- 解析 ----------

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
export function decodeEntities(s) {
  return String(s ?? '').replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') {
      const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}
const stripCdata = s => String(s ?? '').replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, '$1');
const stripTags = s => String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const text = s => stripTags(decodeEntities(stripCdata(s)));

function tag(block, name) {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'));
  return m ? m[1] : '';
}

/** RSS 2.0 與 Atom。回傳 { title, url, primaryUrl, publishedAt, description }。 */
export function parseFeed(xml) {
  const items = [];
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) ?? [];
  for (const b of blocks) {
    const title = text(tag(b, 'title'));
    let url = text(tag(b, 'link'));
    if (!url) {
      const alt = b.match(/<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["']/i) ?? b.match(/<link[^>]*href=["']([^"']+)["']/i);
      url = alt ? decodeEntities(alt[1]) : '';
    }
    const date = text(tag(b, 'pubDate') || tag(b, 'published') || tag(b, 'updated') || tag(b, 'dc:date'));
    const rawDesc = decodeEntities(stripCdata(tag(b, 'description') || tag(b, 'summary') || tag(b, 'content:encoded') || tag(b, 'content')));
    // Techmeme 類：description 內第一個外部連結才是原文
    const hrefs = [...rawDesc.matchAll(/href=["']([^"']+)["']/gi)].map(m => decodeEntities(m[1]));
    const host = safeHost(url);
    const primaryUrl = hrefs.find(h => /^https?:/i.test(h) && safeHost(h) && safeHost(h) !== host) ?? '';
    const t = Date.parse(date);
    const body = decodeEntities(stripCdata(tag(b, 'content:encoded') || tag(b, 'content'))) || rawDesc;
    items.push({ title, url, primaryUrl, publishedAt: Number.isFinite(t) ? new Date(t).toISOString() : '', description: stripTags(rawDesc).slice(0, 300), body });
  }
  return items;
}

const SKIP_LINK = /(^|\.)(x\.com|twitter\.com|youtube\.com|youtu\.be|bilibili\.com|facebook\.com|instagram\.com|linkedin\.com|t\.me|beehiiv\.com|substack\.com|podcasts\.apple\.com|spotify\.com|docs\.google\.com|forms\.gle|typeform\.com|bit\.ly|eepurl\.com|list-manage\.com)$/i;
/** 把一期日報拆成多條：每個外部連結一條，標題取連結文字，太短就取連結前的同段文字。 */
export function splitLinks(html, { selfHost = '', selfHosts = [], base = {} } = {}) {
  const out = [];
  const seen = new Set();
  html = String(html ?? '').replace(/<(style|script)[\s\S]*?<\/\1>/gi, ' ');
  for (const m of html.matchAll(/<a\s[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = decodeEntities(m[1]);
    const host = safeHost(href);
    if (!/^https?:/i.test(href) || !host || SKIP_LINK.test(host) || [selfHost, ...selfHosts].some(h => h && (host === h || host.endsWith(`.${h}`)))) continue;
    const key = normalizeUrl(href);
    if (seen.has(key)) continue;
    seen.add(key);
    let title = stripTags(decodeEntities(m[2]));
    if (title.length < 12 || /^https?:\/\//i.test(title) || /^(read (the full story|more)|full story|here|catch up|learn more|source)\b/i.test(title)) {
      const raw = String(html).slice(Math.max(0, m.index - 800), m.index).replace(/^[^<]*>/, '');
      const before = stripTags(decodeEntities(raw));
      const segs = before.split(/#\d+\s|↗|[。！？!?]\s*|\.\s+/).map(x => x.trim()).filter(x => x.length >= 6);
      title = (segs.at(-1) ?? before.slice(-120)).slice(-160);
    }
    out.push({ ...base, title, url: href, primaryUrl: href, description: '', body: undefined });
  }
  return out;
}

export function parseOpenTrends(json) {
  const stories = Array.isArray(json?.stories) ? json.stories : [];
  return stories.map(s => ({
    title: s.titleEn || s.title || '',
    titleZh: s.titleZh || '',
    url: s.primarySource?.url || s.outlets?.[0]?.url || '',
    primaryUrl: s.primarySource?.firstHand ? s.primarySource.url : '',
    publishedAt: s.primarySource?.publishedAt || s.outlets?.[0]?.publishedAt || '',
    sourceCount: s.sourceCount ?? null,
    outlets: (s.outlets ?? []).map(o => o.url).filter(Boolean).slice(0, 10),
    description: (s.summaryEn || s.summary || '').slice(0, 300),
  }));
}

// ---------- 正規化與比對 ----------

function safeHost(u) {
  try { return new URL(u).hostname.replace(/^www\./, '').toLowerCase(); } catch { return ''; }
}

export function normalizeUrl(u) {
  try {
    const x = new URL(u);
    x.hash = '';
    for (const k of [...x.searchParams.keys()]) if (/^(utm_|ref$|ref_src$|source$|fbclid$|gclid$|mc_)/i.test(k)) x.searchParams.delete(k);
    const path = x.pathname.replace(/\/+$/, '') || '/';
    const q = x.searchParams.toString();
    return `${x.hostname.replace(/^www\./, '').toLowerCase()}${path}${q ? `?${q}` : ''}`;
  } catch { return ''; }
}

const STOP = new Set('the a an and or of to in on for with by from at as is are its it this that new launches launch announces says now will after over into how why what ai'.split(' '));
/** 英數取詞、CJK 取雙字。只做粗篩，跨語言同事件比不出來，交給 agent。 */
const toTraditional = OpenCC.Converter({ from: 'cn', to: 'tw' });
export function tokens(s) {
  const out = new Set();
  const lower = toTraditional(String(s ?? '')).toLowerCase();
  for (const w of lower.match(/[a-z0-9][a-z0-9.+-]*[a-z0-9]|[a-z0-9]/g) ?? []) if (!STOP.has(w) && w.length > 1) out.add(w);
  for (const run of lower.match(/[぀-ヿ㐀-鿿가-힯]+/g) ?? []) {
    for (let i = 0; i < run.length - 1; i++) out.add(run.slice(i, i + 2));
  }
  return out;
}

export function similarity(a, b) {
  const A = a instanceof Set ? a : tokens(a);
  const B = b instanceof Set ? b : tokens(b);
  if (!A.size || !B.size) return 0;
  let inter = 0;
  for (const t of A) if (B.has(t)) inter++;
  const sim = inter / Math.min(A.size, B.size);
  // 重疊詞多但比例略低（中文標題長、用詞不同）時仍算候選
  return sim >= 0.35 && inter >= 4 ? Math.max(sim, SIM_THRESHOLD) : sim;
}

const SIM_THRESHOLD = 0.5;

function itemUrls(it) {
  return [it.url, it.primaryUrl, ...(it.outlets ?? [])].map(normalizeUrl).filter(Boolean);
}

export function matchSignal(signal, items) {
  const sUrls = new Set([signal.sourceUrl].map(normalizeUrl).filter(Boolean));
  const sTok = tokens(`${signal.title} ${signal.summary ?? ''}`);
  const titleTok = tokens(signal.title);
  const hits = [];
  for (const it of items) {
    const byUrl = itemUrls(it).some(u => sUrls.has(u));
    const sim = Math.max(similarity(titleTok, tokens(it.title)), it.titleZh ? similarity(sTok, tokens(it.titleZh)) : 0);
    if (byUrl || sim >= SIM_THRESHOLD) hits.push({ feed: it.feed, title: it.title, url: it.url, primaryUrl: it.primaryUrl, how: byUrl ? 'url' : `title ${sim.toFixed(2)}` });
  }
  return hits;
}

/** 把沒對到任何 signal 的競品條目分群，依「幾個不同參考源提到」排序。 */
export function clusterUnmatched(items) {
  const clusters = [];
  for (const it of items) {
    const tok = tokens(`${it.title} ${it.titleZh ?? ''}`);
    const urls = new Set(itemUrls(it));
    const found = clusters.find(c => [...urls].some(u => c.urls.has(u)) || similarity(tok, c.tok) >= SIM_THRESHOLD);
    if (found) {
      found.items.push(it); found.feeds.add(it.feed);
      for (const u of urls) found.urls.add(u);
      if (it.sourceCount) found.sourceCount = Math.max(found.sourceCount ?? 0, it.sourceCount);
    } else {
      clusters.push({ tok, urls, items: [it], feeds: new Set([it.feed]), sourceCount: it.sourceCount ?? null });
    }
  }
  return clusters
    .map(c => ({ ...c, weight: c.feeds.size + (c.sourceCount && c.sourceCount >= 5 ? 1 : 0) }))
    .sort((a, b) => b.weight - a.weight);
}

// ---------- 來源分級 ----------

const bare = x => String(x ?? '').toLowerCase().replace(/^www\./, '').replace(/(\.|-)(com|net|org|io|ai|co|info|news|app)(\.[a-z]{2})?$/, '');

export function loadTiers(path = TIERS_CONFIG, officialPath = OFFICIAL_CONFIG) {
  const t = JSON.parse(readFileSync(path, 'utf8'));
  const official = existsSync(officialPath)
    ? new Map(Object.entries(JSON.parse(readFileSync(officialPath, 'utf8'))).filter(([k]) => !k.startsWith('$')))
    : new Map();
  return { community: new Set(t.community.map(bare)), c: new Set(t.c.map(bare)), official };
}

/** 網址是不是在官方網域清單內：子網域算；'github.com/org' 形式比對第一層路徑。 */
export function isOfficialUrl(url, domains) {
  let u;
  try { u = new URL(url); } catch { return false; }
  const host = u.hostname.toLowerCase().replace(/^www\./, '');
  const org = u.pathname.split('/').filter(Boolean)[0]?.toLowerCase() ?? '';
  return domains.some(d => {
    const [dh, dorg] = d.toLowerCase().split('/');
    if (dorg) return host === dh && org === dorg;
    return host === dh || host.endsWith(`.${dh}`);
  });
}

/** 來源簡稱或網址 → 'community' | 'C' | ''。容許 benchlm／benchlm.ai／investing-com，以及 instagram-帳號 這類「平台-帳號」寫法。 */
export function tierOf(source, tiers) {
  const raw = String(source ?? '').trim();
  const host = safeHost(raw);
  const key = bare(host || raw);
  const platform = key.split(/[-_]/)[0];
  if (tiers.community.has(key) || tiers.community.has(platform)) return 'community';
  if (tiers.c.has(key)) return 'C';
  return '';
}

/** 發佈類 signals 提到、但 official-domains.json 沒列的公司（不算問題，只提示要補表）。 */
export function unlistedReleaseCompanies(signals, tiers) {
  const out = new Set();
  for (const s of signals) {
    if (!OFFICIAL_SOURCE_CATEGORIES.has(s.category)) continue;
    for (const c of s.companies ?? []) if (!tiers.official?.has(c)) out.add(c);
  }
  return [...out].sort();
}

/**
 * 一週內至少 minDays 天被當成主來源、但沒列在任何名單（官方網域、C 級、社群、參考源）的網域。
 * 給週報找兩種東西：還沒納入比對的新日報／電子報，以及該進 C 級的聚合站。只列候選，由 agent 打開判斷。
 */
export function frequentUnlistedHosts(signalsByDay, tiers, feedHosts, minDays = 3) {
  const officialDomains = [...(tiers.official?.values() ?? [])].flat();
  const days = new Map();
  for (const [day, signals] of signalsByDay) {
    for (const s of signals) {
      const host = safeHost(s.sourceUrl);
      if (!host || tierOf(host, tiers) || isOfficialUrl(s.sourceUrl, officialDomains)) continue;
      if ([...feedHosts].some(f => host === f || host.endsWith(`.${f}`))) continue;
      if (!days.has(host)) days.set(host, new Set());
      days.get(host).add(day);
    }
  }
  return [...days].filter(([, ds]) => ds.size >= minDays)
    .map(([host, ds]) => ({ host, days: [...ds].sort() }))
    .sort((a, b) => b.days.length - a.days.length || a.host.localeCompare(b.host));
}

export function checkSources(signals, tiers) {
  const problems = [];
  for (const s of signals) {
    const mainTier = tierOf(s.source, tiers) || tierOf(s.sourceUrl, tiers);
    if (mainTier) problems.push({ id: s.id, kind: 'main-source', detail: `主來源 ${s.source} 是 ${mainTier}，要改找一手或有編輯台的報導`, title: s.title });
    const known = (s.companies ?? []).filter(c => tiers.official?.has(c));
    if (OFFICIAL_SOURCE_CATEGORIES.has(s.category) && known.length && !known.some(c => isOfficialUrl(s.sourceUrl, tiers.official.get(c)))) {
      problems.push({ id: s.id, kind: 'non-official-release', detail: `${s.category} 的主來源要是 ${known.join('／')} 的官方網域（official-domains.json），目前是 ${s.source}`, title: s.title });
    }
    if (!s.crossValidated) continue;
    const srcs = s.crossValidationSources ?? [];
    const bad = srcs.filter(x => tierOf(x, tiers));
    if (bad.length) problems.push({ id: s.id, kind: 'corroboration', detail: `佐證含 ${bad.join('、')}（C 級或社群，不算獨立佐證）`, title: s.title });
    if (srcs.length && bad.length === srcs.length) problems.push({ id: s.id, kind: 'false-crossvalidated', detail: 'crossValidated: true 但佐證全是 C 級或社群', title: s.title });
  }
  return problems;
}

// ---------- I/O ----------

function argVal(args, name, def) {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
}
function taipeiToday() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei' }).format(new Date());
}
function readJsonl(path) {
  return readFileSync(path, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
}
function readSignals(date) {
  const p = join(SIGNALS_DIR, `${date}.json`);
  if (!existsSync(p)) throw new Error(`找不到 ${p}`);
  const d = JSON.parse(readFileSync(p, 'utf8'));
  return Array.isArray(d) ? d : d.signals ?? [];
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'user-agent': UA, accept: 'application/rss+xml, application/atom+xml, application/xml, application/json, text/xml, */*' }, signal: AbortSignal.timeout(20000), redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

async function collect(args) {
  const date = argVal(args, '--date', taipeiToday());
  const hours = Number(argVal(args, '--hours', '48'));
  const end = Date.parse(`${date}T23:59:59+08:00`);
  const start = end - hours * 3600e3 - 24 * 3600e3;
  const { feeds } = JSON.parse(readFileSync(FEEDS_CONFIG, 'utf8'));
  const status = [];
  const all = [];
  await Promise.all(feeds.map(async f => {
    try {
      const body = await fetchText(f.url);
      let items = f.kind === 'opentrends' ? parseOpenTrends(JSON.parse(body)) : parseFeed(body);
      const parsed = items.length;
      if (f.split === 'links' || f.split === 'page-links') {
        const inWindow = items.filter(it => !it.publishedAt || (Date.parse(it.publishedAt) >= start && Date.parse(it.publishedAt) <= end + 3600e3));
        const expanded = [];
        for (const it of inWindow) {
          let html = it.body;
          if (f.split === 'page-links') { try { html = await fetchText(it.url); } catch { html = ''; } }
          const parts = splitLinks(html, { selfHost: safeHost(it.url), selfHosts: f.selfHosts ?? [], base: { publishedAt: it.publishedAt, issue: it.url } });
          expanded.push(...(parts.length ? parts : [it]));
        }
        items = expanded;
      }
      if (f.keyword) {
        const re = new RegExp(f.keyword, 'i');
        items = items.filter(it => re.test(`${it.title} ${it.description}`));
      }
      const undated = items.filter(it => !it.publishedAt).length;
      items = items.filter(it => !it.publishedAt || (Date.parse(it.publishedAt) >= start && Date.parse(it.publishedAt) <= end + 3600e3));
      for (const { body: _body, ...it } of items) all.push({ feed: f.id, region: f.region, lang: f.lang, role: f.role, ...it });
      status.push({ id: f.id, ok: true, parsed, kept: items.length, undated });
    } catch (e) {
      status.push({ id: f.id, ok: false, error: String(e.message ?? e) });
    }
  }));
  status.sort((a, b) => a.id.localeCompare(b.id));
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, `${date}.jsonl`), all.map(x => JSON.stringify(x)).join('\n') + (all.length ? '\n' : ''));
  writeFileSync(join(OUT_DIR, `${date}.status.json`), JSON.stringify({ date, generatedAt: new Date().toISOString(), windowHours: hours, feeds: status }, null, 2) + '\n');
  const failed = status.filter(s => !s.ok);
  console.log(`competitor-feeds ${date}: ${all.length} items from ${status.length - failed.length}/${status.length} feeds`);
  for (const s of failed) console.log(`  ✗ ${s.id}: ${s.error}`);
  for (const s of status.filter(s => s.ok && s.kept === 0)) console.log(`  · ${s.id}: 0 items in window (parsed ${s.parsed})`);
}

function compare(args) {
  const date = argVal(args, '--date', taipeiToday());
  const snap = join(OUT_DIR, `${date}.jsonl`);
  if (!existsSync(snap)) throw new Error(`找不到 ${snap}，先跑 collect`);
  const items = readJsonl(snap);
  const signals = readSignals(date);
  // 前兩天已收的訊號也算「有收」，避免把昨天報過的事件列成漏報
  const prior = [1, 2].flatMap(n => {
    const d = new Date(Date.parse(`${date}T12:00:00Z`) - n * 864e5).toISOString().slice(0, 10);
    try { return readSignals(d).map(x => ({ ...x, _day: d })); } catch { return []; }
  });
  const { feeds } = JSON.parse(readFileSync(FEEDS_CONFIG, 'utf8'));
  const regionOf = Object.fromEntries(feeds.map(f => [f.id, f.region]));

  const matchedItems = new Set();
  const perSignal = signals.map(s => {
    const hits = matchSignal(s, items);
    for (const h of hits) matchedItems.add(`${h.feed}|${h.url}`);
    return { s, hits };
  });
  for (const p of prior) for (const h of matchSignal(p, items)) matchedItems.add(`${h.feed}|${h.url}`);
  const unmatched = items.filter(it => !matchedItems.has(`${it.feed}|${it.url}`));
  const clusters = clusterUnmatched(unmatched).filter(c => c.weight >= 2);

  const regionCount = {};
  for (const it of items) regionCount[it.region] = (regionCount[it.region] ?? 0) + 1;
  const coveredRegion = {};
  for (const { hits } of perSignal) for (const r of new Set(hits.map(h => regionOf[h.feed]))) coveredRegion[r] = (coveredRegion[r] ?? 0) + 1;
  const matchedRegion = {};
  for (const it of items) if (matchedItems.has(`${it.feed}|${it.url}`)) matchedRegion[it.region] = (matchedRegion[it.region] ?? 0) + 1;

  const esc = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\s+/g, ' ');
  const L = [];
  L.push(`# 競品比對 ${date}`, '', `signals ${signals.length} 則；參考源條目 ${items.length} 則。比對只看網址與標題詞彙重疊，跨語言同一事件多半比不到，下面的「漏報候選」要人工確認是不是真的沒收。`, '');
  const tiers = loadTiers();
  const risky = perSignal.filter(({ s, hits }) => !hits.length && (tierOf(s.source, tiers) || tierOf(s.sourceUrl, tiers)));
  L.push('## 先重查：主來源是 C 級或社群，且沒有任何參考源提到', '');
  if (!risky.length) L.push('無。', '');
  else {
    L.push('這些訊號的內容可能只存在於聚合站或社群。寫進日報前先找到官方或有編輯台的來源；找不到就降級或拿掉。', '', '| id | 標題 | 主來源 |', '|---|---|---|');
    for (const { s } of risky) L.push(`| ${s.id} | ${esc(s.title)} | ${esc(s.source)} ${esc(s.sourceUrl)} |`);
    L.push('');
  }
  L.push('## 漏報候選（2 個以上參考源提到、當天與前兩天 signals 都沒對到）', '');
  if (!clusters.length) L.push('無。', '');
  else {
    L.push('| 參考源 | 標題 | 原始來源 |', '|---|---|---|');
    for (const c of clusters.slice(0, 30)) {
      const head = c.items[0];
      const primary = c.items.map(i => i.primaryUrl).find(Boolean) || head.url;
      L.push(`| ${[...c.feeds].join('、')}${c.sourceCount ? `（OpenTrends ${c.sourceCount} 家）` : ''} | ${esc(head.title)} | ${esc(primary)} |`);
    }
    L.push('');
  }
  L.push('## 每則 signal 的參考源命中', '', '命中 0 的訊號不代表錯，但若是重大事件卻沒有任何參考源提到，回原始來源再確認一次日期與內容。', '', '| id | 標題 | 命中 |', '|---|---|---|');
  for (const { s, hits } of perSignal) L.push(`| ${s.id} | ${esc(s.title).slice(0, 80)} | ${hits.length ? [...new Set(hits.map(h => h.feed))].join('、') : '0'} |`);
  L.push('', '## 地區分布', '', '「被收到」= 該條目對得到當天或前兩天的某則 signal。日報型參考源一期拆成多條，條目數會偏高。', '', '| 地區 | 參考源條目 | 被收到的條目 | 有命中的 signals |', '|---|---|---|---|');
  for (const r of Object.keys(regionCount).sort()) L.push(`| ${r} | ${regionCount[r]} | ${matchedRegion[r] ?? 0} | ${coveredRegion[r] ?? 0} |`);
  L.push('');
  mkdirSync(OUT_DIR, { recursive: true });
  const out = join(OUT_DIR, `${date}.compare.md`);
  writeFileSync(out, L.join('\n'));
  writeFileSync(join(OUT_DIR, `${date}.compare.json`), JSON.stringify({
    date, signals: signals.length, referenceItems: items.length,
    recheck: risky.map(({ s }) => s.id),
    missedCandidates: clusters.map(c => ({ feeds: [...c.feeds], title: c.items[0].title, url: c.items.map(i => i.primaryUrl).find(Boolean) || c.items[0].url })),
    noHits: perSignal.filter(p => !p.hits.length).map(p => p.s.id),
    regionItems: regionCount, regionMatchedItems: matchedRegion, regionCoveredSignals: coveredRegion,
  }, null, 2) + '\n');
  console.log(`compare ${date}: ${risky.length} 則先重查，${clusters.length} 個漏報候選，${perSignal.filter(p => !p.hits.length).length}/${signals.length} 則 signals 無命中 → ${out}`);
}

/** 週報用：彙整最近 7 天的 compare.json。 */
function weekly(args) {
  const end = argVal(args, '--end', taipeiToday());
  const days = [...Array(7)].map((_, i) => new Date(Date.parse(`${end}T12:00:00Z`) - (6 - i) * 864e5).toISOString().slice(0, 10));
  const reports = days.map(d => join(OUT_DIR, `${d}.compare.json`)).filter(existsSync).map(p => JSON.parse(readFileSync(p, 'utf8')));
  const missingDays = days.filter(d => !reports.some(r => r.date === d));
  const sum = key => reports.reduce((n, r) => n + (Array.isArray(r[key]) ? r[key].length : r[key] ?? 0), 0);
  const region = {};
  for (const r of reports) for (const [k, v] of Object.entries(r.regionItems ?? {})) {
    region[k] ??= { items: 0, matched: 0 };
    region[k].items += v;
    region[k].matched += r.regionMatchedItems?.[k] ?? 0;
  }
  const L = [`# 參考源對照 ${days[0]}～${end}`, '', `有比對紀錄 ${reports.length}/7 天${missingDays.length ? `（缺 ${missingDays.join('、')}）` : ''}。`, '',
    '| 指標 | 數量 |', '|---|---|',
    `| signals 總數 | ${sum('signals')} |`, `| 先重查（C 級主來源且無參考源提到） | ${sum('recheck')} |`,
    `| 漏報候選 | ${sum('missedCandidates')} |`, `| 無任何參考源命中的 signals | ${sum('noHits')} |`, '',
    '| 地區 | 參考源條目 | 被我們收到的條目 | 比例 |', '|---|---|---|---|'];
  for (const [k, v] of Object.entries(region).sort((a, b) => b[1].items - a[1].items)) {
    L.push(`| ${k} | ${v.items} | ${v.matched} | ${v.items ? `${Math.round((v.matched / v.items) * 100)}%` : '—'} |`);
  }
  L.push('', '比例低不一定是漏報：參考源也收了很多我們刻意不收的內容（教學、評論、非 agent 主題），而且跨語言比對常對不到。看趨勢與漏報候選，不看單一數字。');
  const top = reports.flatMap(r => r.missedCandidates.map(m => ({ ...m, date: r.date }))).sort((a, b) => b.feeds.length - a.feeds.length).slice(0, 10);
  if (top.length) {
    L.push('', '## 被最多參考源提到的漏報候選', '', '| 日期 | 參考源數 | 標題 | 原始來源 |', '|---|---|---|---|');
    for (const m of top) L.push(`| ${m.date} | ${m.feeds.length} | ${String(m.title).replace(/\|/g, '\\|').slice(0, 100)} | ${m.url} |`);
  }
  const tiers = loadTiers();
  const unlisted = new Map();
  for (const d of days) if (existsSync(join(SIGNALS_DIR, `${d}.json`))) for (const c of unlistedReleaseCompanies(readSignals(d), tiers)) unlisted.set(c, [...(unlisted.get(c) ?? []), d]);
  if (unlisted.size) {
    L.push('', '## 官方網域待補', '', '發佈類 signals 提到、`scripts/config/official-domains.json` 沒列的公司。只供補表，不寫進週報。', '', '| 公司 | 出現日期 |', '|---|---|');
    for (const [c, ds] of [...unlisted].sort()) L.push(`| ${c} | ${ds.join('、')} |`);
  }
  const { feeds } = JSON.parse(readFileSync(FEEDS_CONFIG, 'utf8'));
  const feedHosts = new Set(feeds.flatMap(f => [f.url, f.site]).map(safeHost).filter(Boolean));
  const byDay = days.filter(d => existsSync(join(SIGNALS_DIR, `${d}.json`))).map(d => [d, readSignals(d)]);
  const frequent = frequentUnlistedHosts(byDay, tiers, feedHosts);
  if (frequent.length) {
    L.push('', '## 常見未分級來源', '', '本週至少 3 天被當主來源、但不在官方網域、C 級、社群或參考源名單的網域。可能是還沒納入比對的新日報／電子報，或該進 C 級的聚合站。只供判斷，不寫進週報。', '', '| 網域 | 天數 | 日期 |', '|---|---|---|');
    for (const { host, days: ds } of frequent.slice(0, 20)) L.push(`| ${host} | ${ds.length} | ${ds.join('、')} |`);
  }
  console.log(L.join('\n'));
}

function checkSourcesCmd(args) {
  const since = argVal(args, '--since', '');
  const dates = since
    ? readdirSync(SIGNALS_DIR).map(f => f.match(/^(\d{4}-\d{2}-\d{2})\.json$/)?.[1]).filter(d => d && d >= since).sort()
    : [argVal(args, '--date', taipeiToday())];
  const tiers = loadTiers();
  let total = 0;
  for (const date of dates) {
    const signals = readSignals(date);
    const problems = checkSources(signals, tiers);
    const unlisted = unlistedReleaseCompanies(signals, tiers);
    if (unlisted.length && !since) console.log(`check-sources ${date}: 官方網域待補（不擋）：${unlisted.join('、')}`);
    total += problems.length;
    if (!problems.length) { if (!since) console.log(`check-sources ${date}: ✅ 無問題`); continue; }
    console.log(`check-sources ${date}: ${problems.length} 個問題`);
    for (const p of problems) console.log(`  ✗ ${p.id} [${p.kind}] ${p.detail} — ${p.title}`);
  }
  if (since) console.log(`check-sources since ${since}: ${dates.length} 份 signals，${total ? `${total} 個問題` : '✅ 無問題'}`);
  if (total && args.includes('--strict')) process.exitCode = 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [cmd, ...args] = process.argv.slice(2);
  const run = { collect, compare, weekly, 'check-sources': checkSourcesCmd }[cmd];
  if (!run) {
    console.error('用法：node scripts/competitor-feeds.mjs <collect|compare|check-sources|weekly> [--date YYYY-MM-DD | --end YYYY-MM-DD]');
    process.exit(2);
  }
  Promise.resolve(run(args)).catch(e => { console.error(e.message ?? e); process.exit(1); });
}
