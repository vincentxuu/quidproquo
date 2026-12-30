#!/usr/bin/env node
// pnpm check:course-videos — 所有帶「影片狀態」的文章（全部課程系列）都要通過影片狀態檢查。
//
// 為什麼有這支：影片狀態寫錯過兩次（把已上架的錄影標成「待確認」，或憑快取說「沒有錄影」）。
// 這支檢查離線、可重複，所以它不查 YouTube；它強制兩件事：
//   1. 登錄表有 video ID 的文章，必須嵌入那支影片，且狀態行是「已附影片／Videos included」。
//   2. 登錄表 video 為 null（尚無錄影）的文章，checkedAt 不能超過 staleAfterDays，
//      過期就失敗——逼人回到原始來源即時重查，再更新登錄表。
// 登錄表：scripts/config/course-videos.json。更新流程見 post-update skill「課程影片狀態」。
//
// --stale-scope <檔案...>（pre-commit 用）：查核日期過期只擋列出的文章；其他過期項目印 WARN 不擋。
// 為什麼：同一天查核的 40 門課會在同一天一起過期，全站變紅後連無關的 commit 都卡住（2026-11-09）。
// 全站過期照樣由 CI 的完整 `pnpm verify`（不帶 --stale-scope）擋 deploy。
// 不論模式，WARN_BEFORE_DAYS 天內將過期的項目都會先印 WARN，讓人排重查而不是等全站紅。
//
// 課程層級查核日期（Q-056，2026-12-06）：文章的「課程影片來源」段落可以寫 {{course-check}}，
// 建置時由 src/plugins/remarkCourseCheckDate.ts 換成 scripts/config/course-video-checks.json 的 checkedAt。
// 為什麼：查核日期寫在每篇文章時，同一天查核的 800 多篇會同一天過期，每月重查都要改全部檔案。
// 用佔位符的文章改以課程日期判斷是否超過 genericStaleAfterDays（門檻不變），過期一門課回報一次；
// 仍寫死日期的文章照舊逐篇判斷。佔位符所屬系列沒登錄、登錄表名稱與 series.ts 對不上，都直接失敗。

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('.');
const REGISTRY = path.join(ROOT, 'scripts/config/course-videos.json');
const POSTS = path.join(ROOT, 'src/content/posts');
const COURSE_REGISTRY = path.join(ROOT, 'scripts/config/course-video-checks.json');
const SERIES_TS = path.join(ROOT, 'src/utils/series.ts');
export const COURSE_CHECK_PLACEHOLDER = '{{course-check}}';
const CHECK_DATE_RE = /(?:查核日期|Checked(?: on)?|Verified)[：:]?\s*(\d{4}-\d{2}-\d{2})/;

// series.ts 每筆登錄的雙語名稱 → slug（與 check-series-plan.mjs 同一種解析，避免 import 它的主程式）
export function parseSeriesNames(ts) {
  const map = new Map();
  const starts = [...ts.matchAll(/slug:\s*'([^']+)'/g)];
  starts.forEach((m, i) => {
    const chunk = ts.slice(m.index, starts[i + 1]?.index ?? ts.length);
    const block = chunk.match(/names:\s*\{([\s\S]*?)\}/)?.[1] ?? '';
    for (const re of [/'zh-TW':\s*(['"])(.*?)\1/, /\ben:\s*(['"])(.*?)\1/]) {
      const name = block.match(re)?.[2];
      if (name) map.set(name, m[1]);
    }
  });
  return map;
}

export function seriesNameOf(text) {
  const fm = text.startsWith('---') ? text.split('---')[1] : '';
  return fm.match(/^series:\s*\n\s+name:\s*["']?([^"'\n]+?)["']?\s*$/m)?.[1]?.trim() ?? null;
}

// 課程登錄表 → 系列名稱 → { slug, checkedAt }；同時回報登錄表本身的問題
export function indexCourses(courseRegistry, seriesNames) {
  const index = new Map();
  const errors = [];
  for (const [slug, entry] of Object.entries(courseRegistry.courses ?? {})) {
    if (Number.isNaN(Date.parse(entry.checkedAt)) || !/^\d{4}-\d{2}-\d{2}$/.test(entry.checkedAt ?? '')) {
      errors.push(`course-video-checks.json ${slug}: checkedAt 不是 YYYY-MM-DD`);
      continue;
    }
    for (const name of Object.values(entry.names ?? {})) {
      if (!name) continue;
      if (seriesNames.get(name) !== slug) errors.push(`course-video-checks.json ${slug}: 名稱「${name}」在 series.ts 對不到這個 slug（系列改名後登錄表要跟著改）`);
      index.set(name, { slug, checkedAt: entry.checkedAt });
    }
  }
  return { index, errors };
}

// 一篇文章的影片來源段落用哪個日期：課程登錄（佔位符）、文章自帶日期，或都沒有
export function sectionCheck(section, seriesName, courseIndex) {
  if (section.includes(COURSE_CHECK_PLACEHOLDER)) {
    const course = seriesName ? courseIndex.get(seriesName) : undefined;
    return course ? { kind: 'course', slug: course.slug, date: course.checkedAt } : { kind: 'unregistered', name: seriesName };
  }
  const d = section.match(CHECK_DATE_RE)?.[1];
  return d ? { kind: 'post', date: d } : null;
}

const STATUS_RE = /^\*\*(?:影片狀態|Video status)[：:].*$/m;
const INCLUDED_RE = /已附影片|Videos included/;
const CONTENT_CHECK_RE = /內容核對[：:]\s*已依(?:字幕|影片)核對|Content check:\s*verified against the video/;
const TIMESTAMP_RE = /^#{2,3} .*(?:影片時間戳|時間戳|影片(?:與)?時間軸|Video timestamps|Timestamps|Lecture Video)|^\| *(?:Timestamp|時間戳|時間點|時間軸) *\|/m;
const SUPPLEMENTARY_RE = /補充影片|supplementary video/i;
const ID_RE = /^[A-Za-z0-9_-]{11}$/;

function youtubeFenceIds(text) {
  const ids = [];
  for (const m of text.matchAll(/^```youtube\s*\n([\s\S]*?)^```/gm)) {
    const u = m[1].match(/^url:\s*(\S+)/m);
    const id = u && u[1].match(/(?:v=|youtu\.be\/|embed\/|live\/|shorts\/)([A-Za-z0-9_-]{11})/);
    if (id) ids.push(id[1]);
  }
  return ids;
}


function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const next = path.join(dir, e.name);
    return e.isDirectory() ? walk(next) : next.endsWith('.md') ? [next] : [];
  });
}

function selfTest() {
  let failed = 0;
  const assert = (c, m) => { if (!c) { failed += 1; console.error(`✗ ${m}`); } else console.log(`✓ ${m}`); };
  const ts = `  {\n    slug: 'stanford-cs103',\n    names: { 'zh-TW': 'Stanford CS103 導讀', en: 'Reading Stanford CS103' },\n  },\n  {\n    slug: 'other',\n    names: { 'zh-TW': '別的', en: "Other's" },\n  }`;
  const names = parseSeriesNames(ts);
  assert(names.get('Stanford CS103 導讀') === 'stanford-cs103' && names.get('Reading Stanford CS103') === 'stanford-cs103', '解析 series.ts 雙語名稱');
  assert(names.get("Other's") === 'other', '英文名稱可用雙引號（含撇號）');
  const reg = { courses: { 'stanford-cs103': { names: { 'zh-TW': 'Stanford CS103 導讀', en: 'Reading Stanford CS103' }, checkedAt: '2026-12-06' } } };
  const { index, errors } = indexCourses(reg, names);
  assert(errors.length === 0 && index.get('Reading Stanford CS103')?.checkedAt === '2026-12-06', '課程登錄表以雙語名稱建索引');
  assert(indexCourses({ courses: { x: { names: { 'zh-TW': '改名前' }, checkedAt: '2026-12-06' } } }, names).errors.length === 1, '登錄表名稱對不到 series.ts 會擋');
  assert(indexCourses({ courses: { 'stanford-cs103': { names: {}, checkedAt: '2026/12/06' } } }, names).errors.length === 1, 'checkedAt 格式錯會擋');
  const sec = (d) => `官方頁未列錄影。\n\n查核日期：${d}。\n`;
  assert(sectionCheck(sec(COURSE_CHECK_PLACEHOLDER), 'Stanford CS103 導讀', index)?.kind === 'course', '佔位符改看課程登錄');
  assert(sectionCheck(sec(COURSE_CHECK_PLACEHOLDER), '沒登錄的系列', index)?.kind === 'unregistered', '佔位符但系列沒登錄會被標出');
  assert(sectionCheck(sec(COURSE_CHECK_PLACEHOLDER), null, index)?.kind === 'unregistered', '佔位符但沒有 series 會被標出');
  assert(sectionCheck(sec('2026-10-10'), 'Stanford CS103 導讀', index)?.date === '2026-10-10', '寫死日期照舊看文章自己的日期');
  assert(sectionCheck('Checked on 2026-11-09.', null, index)?.kind === 'post', '英文 Checked on 寫法也認得');
  assert(sectionCheck('沒有日期', null, index) === null, '沒有日期就不判斷期限');
  assert(seriesNameOf('---\ntitle: t\nseries:\n  name: "Reading Stanford CS103"\n  order: 2\n---\n') === 'Reading Stanford CS103', '讀 frontmatter 的系列名稱');
  process.exit(failed ? 1 : 0);
}
if (process.argv.includes('--self-test')) selfTest();

const registry = JSON.parse(fs.readFileSync(REGISTRY, 'utf8'));
const strictStaleMs = (registry.staleAfterDays ?? 7) * 86400000;
const genericStaleMs = (registry.genericStaleAfterDays ?? 30) * 86400000;
const problems = [];
const WARN_BEFORE_DAYS = 7;
const warnMs = WARN_BEFORE_DAYS * 86400000;
const scopeIdx = process.argv.indexOf('--stale-scope');
const staleScope = scopeIdx === -1 ? null : new Set(process.argv.slice(scopeIdx + 1).map((f) => path.relative(ROOT, path.resolve(f))));
const inScope = (rel) => staleScope === null || staleScope.has(rel);
const deferred = []; // 過期但不在 --stale-scope 內
const expiringSoon = [];
const stale = (rel, msg) => (inScope(rel) ? problems.push(msg) : deferred.push(msg));

const courseRegistry = fs.existsSync(COURSE_REGISTRY) ? JSON.parse(fs.readFileSync(COURSE_REGISTRY, 'utf8')) : { courses: {} };
const { index: courseIndex, errors: courseRegistryErrors } = indexCourses(courseRegistry, parseSeriesNames(fs.readFileSync(SERIES_TS, 'utf8')));
problems.push(...courseRegistryErrors);
const coursePosts = new Map(); // course slug -> { date, rels: 未附影片、受期限管的文章 }

// ---------- 1. 通用規則：套用到每一篇帶「影片狀態」行（或課程標籤）的文章 ----------
const pairs = new Map(); // slug -> { zh, en }
for (const file of walk(POSTS)) {
  const rel = path.relative(ROOT, file);
  const text = fs.readFileSync(file, 'utf8');
  const status = text.match(STATUS_RE)?.[0];
  const isEn = file.endsWith('-en.md');
  const slug = path.basename(file, '.md').replace(/-en$/, '');
  const frontmatter = text.startsWith('---') ? text.split('---')[1] : '';
  const isCourse = /^tags:.*\bai-course\b/m.test(frontmatter);

  if (!status) {
    if (isCourse && !(registry.noStatusAllowlist ?? []).includes(rel)) {
      problems.push(`${rel}: 課程文章（ai-course）缺少「影片狀態」行`);
    }
    continue;
  }
  const included = INCLUDED_RE.test(status);
  const ids = youtubeFenceIds(text);
  if (included && ids.length === 0) problems.push(`${rel}: 狀態寫「已附影片」，文章卻沒有 youtube 嵌入`);
  if (!included && !SUPPLEMENTARY_RE.test(status) && ids.length > 0) problems.push(`${rel}: 文章已嵌入影片，狀態行卻不是「已附影片」`);

  // 否定類說法（未列／待確認／查核）的查核日期不能過期：用佔位符的看課程登錄，寫死的看文章自己的日期
  {
    const section = text.match(/^## (?:課程影片來源|Course video sources)\s*\n([\s\S]*?)(?=^## )/m)?.[1] ?? '';
    const check = sectionCheck(section, seriesNameOf(text), courseIndex);
    if (check?.kind === 'unregistered') {
      problems.push(`${rel}: 影片來源用了 ${COURSE_CHECK_PLACEHOLDER}，但系列「${check.name ?? '（沒有 series）'}」不在 course-video-checks.json`);
    } else if (check?.kind === 'course') {
      if (!coursePosts.has(check.slug)) coursePosts.set(check.slug, { date: check.date, rels: [] });
      if (!included) coursePosts.get(check.slug).rels.push(rel);
    } else if (check?.kind === 'post' && !included) {
      const age = Date.now() - Date.parse(check.date);
      if (age <= genericStaleMs && age > genericStaleMs - warnMs) expiringSoon.push(rel);
      if (age > genericStaleMs) {
        stale(
          rel,
          `${rel}: 影片來源查核日期 ${check.date} 已超過 ${registry.genericStaleAfterDays ?? 30} 天，` +
            `回原始來源即時重查後更新日期（或嵌入新找到的影片）`
        );
      }
    }
  }
  // 影片時間戳章節或 fence 的 start: 深連結，宣稱了影片「哪一分鐘講了什麼」，必須有內容核對標記
  const hasDeepLink = [...text.matchAll(/^```youtube\s*\n([\s\S]*?)^```/gm)].some((m) => /^start:\s*[1-9]\d*/m.test(m[1]));
  if ((TIMESTAMP_RE.test(text) || hasDeepLink) && !CONTENT_CHECK_RE.test(text)) {
    problems.push(
      `${rel}: 含影片時間戳或 start 深連結，但缺「內容核對：已依字幕核對」標記——` +
        `時間點必須對照字幕確認（見 post-update skill「課程影片狀態」）`
    );
  }
  const pair = pairs.get(slug) ?? {};
  pair[isEn ? 'en' : 'zh'] = { rel, included, ids };
  pairs.set(slug, pair);
}

// 課程層級：一門課過期只回報一次
for (const [slug, { date, rels }] of coursePosts) {
  if (rels.length === 0) continue;
  const age = Date.now() - Date.parse(date);
  if (age <= genericStaleMs && age > genericStaleMs - warnMs) expiringSoon.push(...rels);
  if (age > genericStaleMs) {
    stale(
      rels.find(inScope) ?? rels[0],
      `課程 ${slug}: 影片來源查核日期 ${date} 已超過 ${registry.genericStaleAfterDays ?? 30} 天（影響 ${rels.length} 篇）。` +
        `回 course-video-checks.json 列的 sources 即時重查，再更新 checkedAt；狀態有變的文章才改內文`
    );
  }
}

// 中英版必須一致
for (const [slug, { zh, en }] of pairs) {
  if (!zh || !en) continue;
  if (zh.included !== en.included) {
    problems.push(`${slug}: 中英版影片狀態不一致（${zh.included ? '中有' : '中無'}／${en.included ? '英有' : '英無'}）`);
  }
  const a = [...new Set(zh.ids)].sort().join(',');
  const b = [...new Set(en.ids)].sort().join(',');
  if (a !== b) problems.push(`${slug}: 中英版嵌入的影片不同（zh: ${a || '無'}／en: ${b || '無'}）`);
}

// ---------- 2. 登錄表（嚴格模式）：已逐講查證過的系列 ----------
for (const [slug, entry] of Object.entries(registry.entries)) {
  if (entry.video !== null && !ID_RE.test(entry.video)) {
    problems.push(`${slug}: video 必須是 11 碼 YouTube ID 或 null`);
    continue;
  }
  const checked = Date.parse(entry.checkedAt);
  if (Number.isNaN(checked)) {
    problems.push(`${slug}: checkedAt 不是有效日期`);
    continue;
  }
  const entryRels = Object.values(pairs.get(slug) ?? {}).map((p) => p.rel);
  if (entry.video === null && Date.now() - checked > strictStaleMs) {
    stale(
      entryRels.find(inScope) ?? `registry:${slug}`,
      `${slug}: 「尚無錄影」的查核已超過 ${registry.staleAfterDays} 天（checkedAt ${entry.checkedAt}）。` +
        `回 ${entry.source} 即時重查，再更新 checkedAt 或填入 video ID`
    );
  }
  const pair = pairs.get(slug);
  for (const lang of ['zh', 'en']) {
    const p = pair?.[lang];
    if (!p) {
      problems.push(`${slug}${lang === 'en' ? '-en' : ''}.md: 登錄表有此文章，但找不到或缺影片狀態行`);
      continue;
    }
    if (entry.video) {
      if (!p.included) problems.push(`${p.rel}: 登錄表有錄影 ${entry.video}，狀態行卻不是「已附影片」`);
      if (!p.ids.includes(entry.video)) problems.push(`${p.rel}: 登錄表有錄影 ${entry.video}，文章沒有嵌入`);
    } else if (p.included) {
      problems.push(`${p.rel}: 登錄表尚無錄影，狀態行卻寫「已附影片」——先更新登錄表（需即時查證）`);
    }
  }
}

if (expiringSoon.length) {
  console.log(`WARN check:course-videos: ${expiringSoon.length} 篇查核日期 ${WARN_BEFORE_DAYS} 天內過期，先回原始來源重查（post-update skill「課程影片狀態」）`);
}
if (deferred.length) {
  console.log(`WARN check:course-videos: ${deferred.length} 項查核日期已過期（不在這次暫存範圍，不擋 commit；CI 完整 verify 會擋 deploy）`);
}
if (problems.length) {
  console.error(`check:course-videos: ${problems.length} problem(s)\n` + problems.slice(0, 80).map((p) => `  - ${p}`).join('\n'));
  if (problems.length > 80) console.error(`  ...還有 ${problems.length - 80} 項`);
  process.exit(1);
}
console.log(`OK: ${pairs.size} 組帶影片狀態的文章通過通用規則；登錄表 ${Object.keys(registry.entries).length} 篇通過嚴格檢查。`);
