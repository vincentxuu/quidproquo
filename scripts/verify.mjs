#!/usr/bin/env node
// pnpm verify — the single canonical quality gate for this repo.
//
// Runs every fast, offline, deterministic check. If this is green, the
// working tree is safe to commit. Used by: Stop hook, preview CI, and the
// deploy quality gate. The pre-commit hook runs `--staged` (only the staged
// files; see stagedPlan). Full details: docs/governance/operating-charter.md.
//
// Deliberately NOT included (slow or network-dependent): pnpm test,
// pnpm build, post-quality/glossary advisory checks.
// Those belong to deploy-preflight, CI build, or per-skill flows.
// astro check IS included — catches TS errors that block CI deploy.

import { exec, execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { promisify } from 'node:util';
import { formatFailure } from './lib/verify-format.mjs';

const ROOT = resolve('.');
const results = [];
const execAsync = promisify(exec);

// 會開瀏覽器的步驟（diagram-preview）一次最多跑 3 個：一次暫存幾十篇有圖的文章時，全部平行開瀏覽器會
// 把機器塞滿、page.goto 逾時，紅燈其實不是圖壞了（2026-11-19 一次修 162 篇時 57 項全是逾時）。
const BROWSER_SLOTS = 3;
let browserBusy = 0;
const browserQueue = [];
const acquireBrowser = () => (browserBusy < BROWSER_SLOTS ? (browserBusy++, Promise.resolve()) : new Promise((r) => browserQueue.push(r)));
const releaseBrowser = () => { const next = browserQueue.shift(); if (next) next(); else browserBusy--; };

async function runStep(name, command) {
  const usesBrowser = /diagram-preview/.test(command);
  if (usesBrowser) await acquireBrowser();
  try {
    const { stdout } = await execAsync(command, {
      cwd: ROOT,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    });
    const warnings = stdout.split('\n').filter((l) => l.startsWith('WARN check:'));
    return { name, ok: true, warnings };
  } catch (error) {
    const out = [error.stdout, error.stderr].map((s) => s?.toString().trim()).filter(Boolean).join('\n');
    return { name, ok: false, detail: out || error.message };
  } finally {
    if (usesBrowser) releaseBrowser();
  }
}

function checkProgress() {
  const path = resolve(ROOT, 'progress.txt');
  const problems = [];
  if (!existsSync(path)) {
    problems.push('progress.txt missing — it is the session memory, do not delete it');
  } else {
    const text = readFileSync(path, 'utf8');
    const lineCount = text.split('\n').length;
    if (!/^Last updated: \d{4}-\d{2}-\d{2}$/m.test(text)) {
      problems.push('progress.txt needs a "Last updated: YYYY-MM-DD" line');
    }
    // 每日 routine 一天十支都寫同幾行，本機有沒推的 commit 就必衝突（2026-11-09）。routine 改寫 .work/daily-log/。
    const routineLines = text.split('\n').filter((l) => /^- \*\*daily-digest-/.test(l));
    if (routineLines.length > 0) {
      problems.push(
        `progress.txt has ${routineLines.length} daily-digest routine entr${routineLines.length === 1 ? 'y' : 'ies'} — routines write .work/daily-log/<date>/<skill>.md instead (daily-digest-common E3)`
      );
    }
    if (lineCount > 90) {
      problems.push(
        `progress.txt is ${lineCount} lines (cap: 90). Move finished/stale entries to docs/progress-archive.md — progress.txt is working memory, not a logbook`
      );
    }
  }
  results.push(
    problems.length === 0
      ? { name: 'progress.txt protocol', ok: true }
      : { name: 'progress.txt protocol', ok: false, detail: problems.join('\n') }
  );
}

function checkDailySkillTimezones() {
  const problems = [];
  const skillDir = resolve(ROOT, '.agents/skills');
  const dailySkills = [
    'daily-digest-arxiv', 'daily-digest-github', 'daily-digest-model-card',
    'daily-digest-security', 'daily-digest-benchmark', 'daily-digest-framework',
    'daily-digest-tool', 'daily-digest-funding', 'daily-digest-pricing',
    'daily-digest-signals', 'daily-digest-report', 'daily-digest-weekly',
    'daily-digest-region',
  ];
  for (const skill of dailySkills) {
    const p = resolve(skillDir, skill, 'SKILL.md');
    if (!existsSync(p)) continue;
    const content = readFileSync(p, 'utf8');
    const todayMatch = content.match(/TODAY=\$\(([^)]+)\)/);
    if (todayMatch && !todayMatch[1].includes('TZ=Asia/Taipei')) {
      problems.push(`${skill}: TODAY= 缺少 TZ=Asia/Taipei（CCR 雲端是 UTC，會導致日期差一天）`);
    }
  }
  results.push(
    problems.length === 0
      ? { name: 'daily-skill timezones', ok: true }
      : { name: 'daily-skill timezones', ok: false, detail: problems.join('\n') }
  );
}

function checkDurableObjectsExport() {
  try {
    const wranglerPath = resolve(ROOT, 'wrangler.jsonc');
    const cronEntryPath = resolve(ROOT, 'scripts/create-cron-entry.mjs');
    if (!existsSync(wranglerPath) || !existsSync(cronEntryPath)) {
      results.push({ name: 'durable_objects export', ok: true });
      return;
    }
    const wrangler = JSON.parse(readFileSync(wranglerPath, 'utf8'));
    const bindings = wrangler?.durable_objects?.bindings ?? [];
    const cronEntry = readFileSync(cronEntryPath, 'utf8');
    const missing = bindings.filter((b) => !cronEntry.includes(b.class_name)).map((b) => b.class_name);
    if (missing.length === 0) {
      results.push({ name: 'durable_objects export', ok: true });
    } else {
      results.push({ name: 'durable_objects export', ok: false, detail: `Missing export in scripts/create-cron-entry.mjs: ${missing.join(', ')}` });
    }
  } catch (e) {
    results.push({ name: 'durable_objects export', ok: false, detail: String(e) });
  }
}

function checkCronEntryImports() {
  try {
    const generatorPath = resolve(ROOT, 'scripts/create-cron-entry.mjs');
    if (!existsSync(generatorPath)) {
      results.push({ name: 'cron-entry imports', ok: true });
      return;
    }
    const generator = readFileSync(generatorPath, 'utf8');
    const contentMatch = generator.match(/const content = `([\s\S]*?)`\n\nwriteFileSync/);
    if (!contentMatch) {
      results.push({ name: 'cron-entry imports', ok: false, detail: 'Could not find generated cron entry content template' });
      return;
    }
    const generatedPath = resolve(ROOT, 'dist/cron-entry.js');
    const generatedDir = dirname(generatedPath);
    const missing = [];
    for (const match of contentMatch[1].matchAll(/(?:import|export)\s+(?:[^'"]+\s+from\s+)?['"]([^'"]+)['"]/g)) {
      const specifier = match[1];
      if (!specifier.startsWith('../src/')) continue;
      const resolvedPath = resolve(generatedDir, specifier);
      if (!existsSync(resolvedPath)) missing.push(specifier);
    }
    results.push(
      missing.length === 0
        ? { name: 'cron-entry imports', ok: true }
        : { name: 'cron-entry imports', ok: false, detail: `Generated cron entry imports missing files: ${missing.join(', ')}` }
    );
  } catch (e) {
    results.push({ name: 'cron-entry imports', ok: false, detail: String(e) });
  }
}

const FULL_STEPS = [
  ['astro check (types)', 'npx astro check'],
  ['lint (oxlint)', 'pnpm lint'],
  ['check:references', 'pnpm check:references'],
  ['check:post-quality', 'pnpm check:post-quality'],
  ['check:tw (台灣用語 A 級)', 'pnpm check:tw'],
  ['chat-style regression tests', 'node scripts/check-chat-style.mjs --self-test'],
  ['check:chat-style', 'pnpm check:chat-style'],
  ['check:glossary', 'pnpm check:glossary'],
  ['check:series-order', 'pnpm check:series-order'],
  ['course title regression tests', 'node .agents/skills/post/scripts/check-course-titles.mjs --self-test'],
  ['course title gate', 'node .agents/skills/post/scripts/check-course-titles.mjs'],
  ['course layout regression tests', 'node .agents/skills/post/scripts/check-course-guide-layout.mjs --self-test'],
  ['course source layout gate', 'node .agents/skills/post/scripts/check-course-guide-layout.mjs'],
  ['process-leak regression tests', 'node scripts/check-process-leak.mjs --self-test'],
  ['dev wrapper regression tests', 'node scripts/dev.mjs --self-test'],
  // session-start 的 dirty 預警：pull 前要指出哪些未 commit 檔案會和 origin/main 撞（2026-11-13 事故）。
  ['session-start git status regression tests', 'node scripts/session-start.mjs --self-test'],
  // 全站只計數（既有文章回填中）；被暫存的文章在 --staged 逐篇阻擋，含退回完整 verify 的情況。
  ['process-leak (全站計數)', 'node scripts/check-process-leak.mjs'],
  ['series-plan regression tests', 'node scripts/check-series-plan.mjs --self-test'],
  // 新登錄的系列要有規劃表、每篇要有 verify＋review＋polish 紀錄；既有系列列在 scripts/config/series-plan-baseline.json。
  ['check:series-plan', 'pnpm check:series-plan'],
  ['check:lang-parity', 'pnpm check:lang-parity'],
  // 岩場文章「依程度挑路線」表的 YDS／V 換算要對得上 Mountain Project 對照表（見 post skill crag-guide-contract）。
  ['grade conversion regression tests', 'node scripts/climbing-grade-convert.mjs --self-test'],
  ['check:grades', 'pnpm check:grades'],
  // 岩場文章（baseline 外）：模板條件段要有結論、影片統計要和分級表實際覆蓋一致（見 crag-guide-contract「條件段」）。
  ['crag coverage regression tests', 'node scripts/check-crag-coverage.mjs --self-test'],
  ['check:crag-coverage', 'pnpm check:crag-coverage'],
  // layout: routes 沒緊接表格時，外掛拋錯、整篇內文變空白而 build 仍成功（2026-10-26 的 44 篇）。
  ['route-video-fences regression tests', 'node scripts/check-route-video-fences.mjs --self-test'],
  ['check:route-video-fences', 'node scripts/check-route-video-fences.mjs'],
  ['rendered-posts regression tests', 'node scripts/check-rendered-posts.mjs --self-test'],
  // ```diagram 的連線幾何：箭頭尖端不可縮進框裡、不穿框、不交叉不跳線、只用直角（diagram skill primitives.md 連線規則）。
  // diagram-preview 只看文字，不看線；純 Node、全站不到 1 秒，所以全站與 --staged 都跑。
  ['diagram geometry regression tests', 'node scripts/check-diagram-geometry.mjs --self-test'],
  ['check:diagram-geometry', 'pnpm check:diagram-geometry'],
  // 文字版面的靜態檢查：雲端排程沒有瀏覽器時 diagram-preview 會跳過，這支是那時唯一擋得住字疊字的檢查。
  ['diagram text regression tests', 'node scripts/check-diagram-text.mjs --self-test'],
  ['check:diagram-text', 'pnpm check:diagram-text'],
  // 原始稿不放 emoji（網站用 koboyo 圖示；寫 :globe: 這類 shortcode 或 ✓ ✗ ★）。code 區塊裡的不算。修法：pnpm emoji:fix <檔案>。
  ['no-emoji regression tests', 'pnpm exec tsx scripts/check-no-emoji.ts --self-test'],
  ['check:no-emoji', 'pnpm check:no-emoji'],
  ['course-videos regression tests', 'node scripts/check-course-videos.mjs --self-test'],
  ['check:course-videos', 'pnpm check:course-videos'],
  // redirect 來源不得撞已發佈文章路由（轉址會蓋過頁面）：CS329Z 週文轉址在週文回流後未清，系列頁點週文全被轉到別堂（2026-12-07）。
  ['redirect collisions regression tests', 'node scripts/check-redirect-collisions.mjs --self-test'],
  ['check:redirect-collisions', 'pnpm check:redirect-collisions'],
  ['check:seo-smoke', 'pnpm check:seo-smoke'],
  // 截圖比對不擋部署，但每個 compareScreenshot() 至少要有 -linux 基線，否則那組比對永遠紅、等於沒在審。
  ['visual baselines regression tests', 'node scripts/check-visual-baselines.mjs --self-test'],
  ['visual baselines (-linux)', 'node scripts/check-visual-baselines.mjs'],
  ['skills-sync (.agents ↔ .claude)', 'node scripts/check-skills-sync.mjs'],
  ['skill-anchors (章節連結)', 'node scripts/check-skill-anchors.mjs'],
  // 日報 signals 的來源分級（daily-digest-signals Step 6e）：主來源只有 C 級／社群、佐證算進 C 級或社群就擋。
  // 從 2026-12-07 起的 signals 才檢查；之前的照舊規則產出，不回溯。
  ['check:signal-sources', 'node scripts/competitor-feeds.mjs check-sources --since 2026-12-07 --strict'],
];

// --staged（pre-commit 用）：只檢查這次暫存的檔案；完整 verify 由 CI 跑（quality.yml，deploy 前必過）。
// 安全邊界：暫存區只有文章、skill／docs 的 Markdown、.work、progress.txt 時才縮小範圍；
// 只要動到程式碼、設定、腳本，或刪除／改名文章（別篇可能連過來），一律退回完整 verify。
function stagedPlan() {
  // merge commit（git pull 產生）時，對 HEAD 的 diff 會含遠端已推上去的全部改動，
  // 等於替別人的 commit 重跑逐篇檢查（2026-11-09：194 篇遠端 daily 文章的圖表截圖擋住 merge）。
  // 改成對 MERGE_HEAD 比，只檢查本機這一側帶進來的改動；遠端那側由它自己的 commit／CI 負責。
  let base = '';
  try {
    base = execSync('git rev-parse -q --verify MERGE_HEAD', { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {}
  const out = execSync(`git diff --cached --name-status -M ${base}`, { cwd: ROOT, encoding: 'utf8' });
  const entries = out.split('\n').filter(Boolean).map((line) => {
    const [status, ...paths] = line.split('\t');
    return { status: status[0], path: paths.at(-1) };
  });
  const isPost = (p) => /^src\/content\/posts\/.+\.md$/.test(p);
  const isSafe = (p) =>
    isPost(p)
    || /^(\.agents|\.claude)\/skills\/.+\.md$/.test(p)
    || /^docs\/.+\.md$/.test(p)
    || p.startsWith('.work/')
    || p === 'progress.txt';
  // 依賴與 CI 設定：不改原始碼，完整 verify（含 astro check）在 CI 跑；本機只跑 lint，
  // 免得每次升版都在 pre-commit 卡半小時（2026-11-26 astro 升版卡 28 分鐘）。
  const isDepsOrCi = (p) => p === 'package.json' || p === 'pnpm-lock.yaml' || p.startsWith('.github/');
  const fullReason =
    entries.find((e) => !isSafe(e.path) && !isDepsOrCi(e.path))?.path
    ?? entries.find((e) => isPost(e.path) && (e.status === 'D' || e.status === 'R'))?.path;
  const posts = entries.filter((e) => isPost(e.path) && e.status !== 'D').map((e) => e.path);
  const quote = (files) => files.map((f) => `'${f.replaceAll("'", "'\\''")}'`).join(' ');
  // 查證過程外洩：只要動到文章就逐篇檢查，退回完整 verify 時也一樣（全站模式只計數，擋不到它）。
  // 圖表：暫存文章有 ```diagram／```flow-diagram 就逐篇截圖檢查（文字重疊、壓線、手機字太小）。
  // 只在 --staged 跑：每篇約 5–10 秒，全站跑會讓 CI 隨圖變多越來越慢。
  const diagramPosts = posts.filter((p) => /^```(?:diagram|flow-diagram)$/m.test(readFileSync(resolve(ROOT, p), 'utf8')));
  const leakStep = posts.length > 0 ? [
    ['process-leak (staged)', `node scripts/check-process-leak.mjs ${quote(posts)}`],
    ['series-plan (staged)', `node scripts/check-series-plan.mjs --staged ${quote(posts)}`],
    ['crag-coverage (staged)', `node scripts/check-crag-coverage.mjs ${quote(posts)}`],
    ['route-video-fences (staged)', `node scripts/check-route-video-fences.mjs ${quote(posts)}`],
    ...diagramPosts.map((p) => [`diagram-preview (staged): ${p}`, `pnpm exec tsx scripts/diagram-preview.ts ${quote([p])} --skip-if-no-browser`]),
  ] : [];
  // 課程影片查核日期過期是「時間到了」，不是這次 commit 造成的：pre-commit 只擋暫存的文章，
  // 其餘過期項目印 WARN；全站過期由 CI 的完整 verify 擋 deploy（2026-11-09 全站同日過期擋住所有 commit）。
  const courseVideosStep = ['check:course-videos', `node scripts/check-course-videos.mjs --stale-scope ${quote(posts)}`];
  if (fullReason) return { full: true, reason: fullReason, extra: leakStep, courseVideosStep };

  const zhPosts = posts.filter((p) => !p.endsWith('-en.md'));
  const pick = (...names) => FULL_STEPS.filter(([name]) => names.includes(name));
  const steps = [];
  if (posts.length > 0) {
    steps.push(
      ['check:references (staged)', `node scripts/check-post-references.mjs ${quote(posts)}`],
      ['check:post-quality (staged)', `node scripts/check-post-quality.mjs ${quote(posts)}`],
      ['check:glossary (staged)', `node scripts/check-glossary-coverage.mjs ${quote(posts)}`],
      ...leakStep,
    );
    if (zhPosts.length > 0) steps.push(['check:tw (staged)', `node scripts/check-tw-terms.mjs ${quote(zhPosts)}`]);
    // 這些看的是文章之間的關係（系列編號、中英成對、課程標題與版面），本來就要全站看；實測每項 2 秒內。
    steps.push(...pick('check:chat-style', 'check:series-order', 'course title gate', 'course source layout gate',
      'check:lang-parity', 'check:grades', 'check:seo-smoke', 'check:diagram-geometry', 'check:diagram-text',
      'check:redirect-collisions'), courseVideosStep);
    steps.push(['check:no-emoji (staged)', `pnpm exec tsx scripts/check-no-emoji.ts ${quote(posts)}`]);
  }
  if (entries.some((e) => isDepsOrCi(e.path))) steps.push(...pick('lint (oxlint)'));
  if (entries.some((e) => /^(\.agents|\.claude)\/skills\//.test(e.path))) {
    steps.push(...pick('skills-sync (.agents ↔ .claude)', 'skill-anchors (章節連結)'));
  }
  return { full: false, steps, count: entries.length };
}

let steps = FULL_STEPS;
let header = '=== pnpm verify ===';
if (process.argv.includes('--staged')) {
  const plan = stagedPlan();
  if (plan.full) {
    steps = [...FULL_STEPS.map((s) => (s[0] === 'check:course-videos' ? plan.courseVideosStep : s)), ...plan.extra];
    header = `=== pnpm verify --staged → 完整 verify（暫存區含 ${plan.reason}）===`;
  } else {
    steps = plan.steps;
    header = `=== pnpm verify --staged（${plan.count} 個暫存檔、${steps.length} 項檢查；完整 verify 在 CI）===`;
  }
}

const commandResults = await Promise.all(steps.map(([name, command]) => runStep(name, command)));
results.push(...commandResults);
// check:links 故意不放這裡：它會打外網，pre-commit 不該依賴網路。手動或排程跑 `pnpm check:links`。
checkDailySkillTimezones();
checkProgress();
checkDurableObjectsExport();
checkCronEntryImports();

let failed = 0;
process.stdout.write(`\n${header}\n`);
for (const r of results) {
  process.stdout.write(`${r.ok ? '✅' : '🔴'} ${r.name}\n`);
  for (const w of r.warnings ?? []) process.stdout.write(`     ⚠ ${w.replace(/^WARN /, '')}\n`);
  if (!r.ok) {
    failed += 1;
    // 只印前 30 行會把 astro check 的錯誤截掉（警告先佔滿），改成錯誤行優先。
    const indented = formatFailure(r.detail)
      .map((l) => `     ${l}`)
      .join('\n');
    process.stdout.write(`${indented}\n`);
  }
}
process.stdout.write(
  failed === 0 ? '=== verify: all green ===\n' : `=== verify: ${failed} check(s) failed — fix before commit ===\n`
);
process.exitCode = failed === 0 ? 0 : 1;
