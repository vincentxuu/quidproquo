// 模型能力探測的瀏覽器端 runner。整段貼到已登入管理員的 quidproquo.cc 分頁 DevTools console 執行。
// 依序對每個候選的每個測試各發一次 POST /api/admin/models/probe（一次一個測試，單一請求才不會太久），
// 兩次請求之間至少等 DELAY_MS（Gemini 免費層約 5–15 RPM）。結果存在 window.__modelProbe，跑完自動下載 JSON，
// 再用 `npx tsx scripts/model-probe-report.mjs <下載的檔案>` 產生報告。
// 中途停掉後重貼會從 window.__modelProbe 接續，已跑過的 (候選, 測試) 不重跑。
(async () => {
  const CONFIG = {
    DELAY_MS: 5000,
    REPEAT: 3,
    REFRESH_OPENROUTER_FREE: false,
    // 只跑某些類型，例如 ['llm']；null 表示全部
    TYPES: null,
    // 只跑某些 provider，例如 ['gemini', 'cloudflare']；null 表示全部
    PROVIDERS: null,
    // 同一候選遇到這些錯誤就跳過它剩下的測試（再試也不會過）
    SKIP_ON: ['auth', 'not_found'],
  };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const keyOf = (c, test) => `${c.type}|${c.provider}|${c.model}|${test}`;

  const listUrl = '/api/admin/models/probe' + (CONFIG.REFRESH_OPENROUTER_FREE ? '?refreshOpenRouterFree=1' : '');
  const listRes = await fetch(listUrl);
  if (!listRes.ok) throw new Error(`listing failed: HTTP ${listRes.status}（是否已用管理員登入？）`);
  const listing = await listRes.json();

  const state = window.__modelProbe ?? { generatedAt: new Date().toISOString(), results: [], done: {} };
  state.missingKeys = listing.missingKeys;
  state.excluded = listing.excluded;
  state.openRouterSource = listing.openRouterSource;
  window.__modelProbe = state;

  const candidates = listing.candidates.filter((c) =>
    (!CONFIG.TYPES || CONFIG.TYPES.includes(c.type)) && (!CONFIG.PROVIDERS || CONFIG.PROVIDERS.includes(c.provider)));
  const total = candidates.reduce((n, c) => n + listing.testsByType[c.type].length, 0);
  let index = 0;
  console.log(`[probe] ${candidates.length} candidates, ${total} requests; missing keys: ${listing.missingKeys.join(', ') || 'none'}`);

  for (const candidate of candidates) {
    let skipRest = false;
    for (const test of listing.testsByType[candidate.type]) {
      index++;
      const key = keyOf(candidate, test);
      if (state.done[key] || skipRest) continue;
      const started = Date.now();
      let record;
      try {
        const res = await fetch('/api/admin/models/probe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ candidates: [candidate], tests: [test], repeat: CONFIG.REPEAT }),
        });
        const data = await res.json().catch(() => null);
        record = res.ok && data?.results?.[0]
          ? data.results[0]
          : { candidate, tests: { [test]: { ok: false, latencyMs: Date.now() - started, error: `probe endpoint HTTP ${res.status}`, errorClass: 'other', httpStatus: res.status, detail: {} } } };
      } catch (error) {
        record = { candidate, tests: { [test]: { ok: false, latencyMs: Date.now() - started, error: String(error).slice(0, 200), errorClass: 'other', detail: {} } } };
      }
      state.results.push(record);
      state.done[key] = true;
      const r = record.tests[test];
      console.log(`[probe ${index}/${total}] ${candidate.type} ${candidate.provider}:${candidate.model} ${test} -> ${r?.ok ? 'pass' : `fail ${r?.errorClass ?? ''} ${r?.error ?? ''}`} (${r?.latencyMs ?? '?'} ms)`);
      if (r && !r.ok && CONFIG.SKIP_ON.includes(r.errorClass)) skipRest = true;
      await sleep(CONFIG.DELAY_MS);
    }
  }

  state.finishedAt = new Date().toISOString();
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `model-probe-${state.finishedAt.slice(0, 10)}.json`;
  link.click();
  console.log('[probe] done; results in window.__modelProbe and downloaded as', link.download);
})();
