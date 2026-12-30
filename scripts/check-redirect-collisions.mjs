#!/usr/bin/env node
// pnpm check:redirect-collisions — astro.config.mjs 的 redirects 來源路徑不得與已發佈文章路由衝突。
//
// 為什麼有這支：CS329Z 週文轉址（2026-10-29 加入、把週文網址 301 到該週第一堂）在週文
// 11-03 回流復活後沒被移除，轉址優先於文章頁面，系列頁點週文全被轉到別堂、影片對不上
// （2026-12-07 修復）。當時沒有任何檢查看見這種「轉址來源＝現存文章路由」的衝突。
// Astro 的 redirect 會蓋過同路徑的頁面，所以來源撞到已發佈路由就是壞掉：該刪轉址或改名。
//
// 解析方式：astro.config.mjs 直接 import 會失敗（插件的 TS 路徑解析），所以以文字掃描
// `redirects: { ... }` 區塊（字串與註解內的括號不計），收集深度 1 的鍵值對。
// 已發佈判定比照 src/utils/publishing.ts：非 draft 且 date 已到（台北時間當日 23:59 前）。

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('.');
const CONFIG = path.join(ROOT, 'astro.config.mjs');
const POSTS = path.join(ROOT, 'src/content/posts');

export function normalizeRoute(route) {
  return route.length > 1 && route.endsWith('/') ? route.slice(0, -1) : route;
}

// 從 config 文字抽出 redirects 區塊的 { 來源路徑 -> 目標路徑 }，只認區塊深度 1 的鍵。
export function parseRedirects(text) {
  const start = text.search(/\bredirects\s*:\s*\{/);
  if (start === -1) return null;
  let i = text.indexOf('{', start);
  const entries = new Map();
  let depth = 0;
  while (i < text.length) {
    const ch = text[i];
    // 跳過行註解與單引號字串（字串內的括號不計深度）
    if (ch === '/' && text[i + 1] === '/') {
      const nl = text.indexOf('\n', i);
      i = nl === -1 ? text.length : nl + 1;
      continue;
    }
    if (ch === "'" || ch === '"') {
      const quote = ch;
      let j = i + 1;
      let str = '';
      while (j < text.length && text[j] !== quote) {
        if (text[j] === '\\') j += 1;
        else str += text[j];
        j += 1;
      }
      if (depth === 1) {
        // 鍵後面必須是冒號；值是字串（速記）或 { destination: '...' } 物件
        let k = j + 1;
        while (/\s/.test(text[k] ?? '')) k += 1;
        if (text[k] === ':') {
          k += 1;
          while (/\s/.test(text[k] ?? '')) k += 1;
          if (text[k] === "'" || text[k] === '"') {
            const q2 = text[k];
            let m = k + 1;
            let dest = '';
            while (m < text.length && text[m] !== q2) {
              if (text[m] === '\\') m += 1;
              else dest += text[m];
              m += 1;
            }
            entries.set(str, dest);
          } else if (text[k] === '{') {
            const dm = text.slice(k, k + 200).match(/destination\s*:\s*(['"])([^'"]+)\1/);
            if (dm) entries.set(str, dm[2]);
          }
        }
      }
      i = j + 1;
      continue;
    }
    if (ch === '{') depth += 1;
    else if (ch === '}') {
      depth -= 1;
      if (depth === 0) break;
    }
    i += 1;
  }
  return entries;
}

export function postRouteFor(relPath) {
  const parts = relPath.split(path.sep);
  const stem = parts.at(-1).replace(/\.md$/, '');
  return `/posts/${parts.at(-2)}/${stem}`;
}

// 比照 publishing.ts isPublishedAt：date <= 台北時間今日 23:59:59.999
export function isPublishedFrontmatter(fm, todayStr) {
  if (/^draft:\s*true\s*$/m.test(fm)) return false;
  const d = fm.match(/^date:\s*"?(\d{4}-\d{2}-\d{2})"?/m)?.[1];
  if (!d) return true; // 無法解析時寧可當已發佈（fail-safe 往抓衝突）
  return d <= todayStr;
}

export function taipeiTodayStr(now = new Date()) {
  const t = new Date(now.getTime() + 8 * 3600 * 1000);
  const y = t.getUTCFullYear();
  const m = String(t.getUTCMonth() + 1).padStart(2, '0');
  const d = String(t.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function findProblems(redirects, routes) {
  const problems = [];
  const routeSet = new Map([...routes].map((r) => [normalizeRoute(r), r]));
  for (const [source, dest] of redirects) {
    const src = normalizeRoute(source);
    if (routeSet.has(src)) {
      problems.push({
        type: 'collision',
        source: src,
        dest,
        file: routeSet.get(src),
        msg: `redirect 來源 ${src} 與已發佈文章 ${routeSet.get(src)} 衝突（轉址會蓋過文章頁面）`,
      });
    }
    if (normalizeRoute(dest) === src) {
      problems.push({
        type: 'self-redirect',
        source: src,
        dest,
        msg: `redirect 來源與目標相同（self-redirect）：${src}`,
      });
    }
  }
  return problems;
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
  const sample = `
export default defineConfig({
  redirects: {
    // 註解裡的 { 括號 } 不應干擾掃描
    '/posts/ai/old-post': { destination: '/posts/ai/new-post', status: 301 },
    '/posts/ai/old-two': '/posts/ai/new-two',
    '/posts/ai/has-brace-in-string': '/posts/ai/dest-{x}',
  },
  vite: { plugins: ['{not-a-redirect}'] },
});
`;
  const redirects = parseRedirects(sample);
  assert(redirects?.size === 3, '解析三筆 redirect（物件與速記形式）');
  assert(redirects?.get('/posts/ai/old-post') === '/posts/ai/new-post', '物件形式取 destination');
  assert(redirects?.get('/posts/ai/old-two') === '/posts/ai/new-two', '字串速記形式取目標');
  assert(redirects?.get('/posts/ai/has-brace-in-string') === '/posts/ai/dest-{x}', '字串內的括號不破壞區塊掃描');
  assert(parseRedirects('export default {}') === null, '沒有 redirects 區塊回 null');

  assert(postRouteFor('src/content/posts/ai/2026-01-01-foo.md') === '/posts/ai/2026-01-01-foo', 'postRouteFor 中文版');
  assert(postRouteFor('src/content/posts/ai/2026-01-01-foo-en.md') === '/posts/ai/2026-01-01-foo-en', 'postRouteFor 英文版');
  assert(normalizeRoute('/posts/ai/x/') === '/posts/ai/x', '尾斜線正規化');

  const today = '2026-12-07';
  assert(isPublishedFrontmatter('date: 2026-09-10\ndraft: false', today), '已發佈：非 draft 且日期已到');
  assert(!isPublishedFrontmatter('date: 2026-09-10\ndraft: true', today), 'draft 不算已發佈');
  assert(!isPublishedFrontmatter('date: 2027-01-01', today), '未來日期不算已發佈');

  const routes = new Set(['/posts/ai/2026-01-01-foo', '/posts/ai/2026-01-01-foo-en']);
  const problems = findProblems(new Map([
    ['/posts/ai/2026-01-01-foo', '/posts/ai/other'],
    ['/posts/ai/2026-01-01-foo-en/', '/posts/ai/other-en'],
    ['/posts/ai/gone', '/posts/ai/gone'],
    ['/posts/ai/deleted-post', '/posts/ai/2026-01-01-foo'],
  ]), routes);
  assert(problems.filter((p) => p.type === 'collision').length === 2, '撞名偵測含尾斜線正規化');
  assert(problems.some((p) => p.type === 'self-redirect'), 'self-redirect 偵測');
  assert(findProblems(new Map([['/posts/ai/deleted-post', '/posts/ai/2026-01-01-foo']]), routes).length === 0, '指向現存文章但來源已刪檔不算衝突');
  process.exit(failed ? 1 : 0);
}
if (process.argv.includes('--self-test')) selfTest();

const configText = fs.readFileSync(CONFIG, 'utf8');
const redirects = parseRedirects(configText);
if (!redirects) {
  console.error('check:redirect-collisions: astro.config.mjs 找不到 redirects 區塊');
  process.exit(1);
}
const todayStr = taipeiTodayStr();
const routes = new Map(); // route -> 檔案相對路徑
const routeList = [];
for (const file of walk(POSTS)) {
  const text = fs.readFileSync(file, 'utf8');
  const fm = text.startsWith('---') ? text.split('---')[1] ?? '' : '';
  if (!isPublishedFrontmatter(fm, todayStr)) continue;
  const rel = path.relative(ROOT, file);
  const route = postRouteFor(rel);
  routeList.push(route);
  routes.set(route, rel);
}
const problems = findProblems(redirects, routeList);
if (problems.length) {
  console.error(`check:redirect-collisions: ${problems.length} problem(s)`);
  for (const p of problems) console.error(`  - ${p.msg}`);
  console.error('修法：文章還在就刪掉該 redirect；文章已刪/改名就確認來源不再對應任何現存文章（2026-12-07 CS329Z 週文轉址事故）。');
  process.exit(1);
}
console.log(`OK: ${redirects.size} 條 redirect 來源與 ${routes.size} 篇已發佈文章路由無衝突。`);
