#!/usr/bin/env node
// 抓 OpenCode Go 即時模型清單,輸出額度分級表。
// 用法:node go-models.mjs [--json]
// 來源:https://opencode.ai/inference/go/v1/models(公開,不需 key)
const URL = "https://opencode.ai/inference/go/v1/models";

const res = await fetch(URL, { headers: { "User-Agent": "opencode-go-skill/1.0" } });
if (!res.ok) {
  console.error(`HTTP ${res.status} — 改用 curl 或 Groundlane web_fetch 抓 ${URL}`);
  process.exit(1);
}
const list = (await res.json()).data;
const today = new Date().toISOString().slice(0, 10);

const peak = (m) => {
  const mult = m.cost?.multipliers;
  if (!mult?.length) return "";
  return mult.map((x) => {
    const days = x.when?.utc_days?.in?.join(",") ?? "?";
    const wins = (x.when?.any ?? []).map((w) => {
      const r = {};
      for (const c of w.all ?? []) {
        const h = c.utc_hours ?? {};
        if (h.gte) r.from = h.gte;
        if (h.lt) r.to = h.lt;
      }
      return `${r.from ?? "?"}-${r.to ?? "?"}`;
    }).join("/");
    return `×${x.factor} ${days} ${wins}UTC`;
  }).join("; ");
};
const longCtx = (m) => {
  const ov = m.cost?.text?.input?.overrides;
  if (!ov?.length) return "";
  return ov.map((o) => `>${o.when?.context?.gt ?? "?"}ctx in=$${o.price}`).join("; ");
};
const fmt = (m) => ({
  id: m.id,
  name: m.name,
  type: m.type,
  go: m.go?.monthly_usage?.go ?? null,
  plus: m.go?.monthly_usage?.["go-plus"] ?? null,
  teams: m.go?.monthly_usage?.["go-teams"] ?? null,
  input: m.cost?.text?.input?.price ?? null,
  output: m.cost?.text?.output?.price ?? null,
  cacheRead: m.cost?.text?.input?.cache?.read ?? null,
  context: m.limit?.context ?? null,
  maxOutput: m.limit?.output ?? null,
  effort: (m.capabilities?.reasoning?.effort ?? []).join("/") || "-",
  openWeights: !!m.open_weights,
  training: !!m.go?.training,
  zdr: !!m.go?.zdr,
  limitedRegions: !!m.go?.limited_regions,
  peak: peak(m),
  longContext: longCtx(m),
  pctPerDollar: m.go?.monthly_usage?.go ? +(100 / m.go.monthly_usage.go).toFixed(2) : null,
});

const rows = list.map(fmt);
if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ fetchedAt: today, source: URL, models: rows }, null, 1));
} else {
  const chat = rows.filter((r) => r.type === "chat").sort((a, b) => (b.go ?? -1) - (a.go ?? -1));
  const other = rows.filter((r) => r.type !== "chat");
  console.log(`# OpenCode Go 模型清單(${today} 即時抓取,${rows.length} 模型)\n`);
  console.log("| 模型 | Go/Plus/Teams 月限$ | in/out $/1M | cache read | ctx/maxOut | effort | 每$1吃月額度% | 尖峰 | 長ctx加價 | 隱私 |");
  console.log("|---|---|---|---|---|---|---|---|---|---|");
  for (const r of chat) {
    const priv = [r.openWeights ? "open" : "", r.training ? "訓練!" : "", r.zdr ? "ZDR" : "非ZDR", r.limitedRegions ? "地區限" : ""].filter(Boolean).join("/");
    const allow = r.go == null ? "免費" : `${r.go}/${r.plus}/${r.teams}`;
    console.log(`| ${r.id} | ${allow} | ${r.input}/${r.output} | ${r.cacheRead ?? "-"} | ${r.context}/${r.maxOutput} | ${r.effort} | ${r.pctPerDollar ?? "-"} | ${r.peak || "-"} | ${r.longContext || "-"} | ${priv} |`);
  }
  console.log(`\n## 非 chat(${other.length})`);
  for (const r of other) console.log(`- ${r.id}(${r.type})月限 ${r.go ?? "免費"}/${r.plus ?? "-"}/${r.teams ?? "-"};in $${r.input}`);
  console.log("\n提醒:免費模型注意 training 欄;私有 code 只用 ZDR 且不訓練的模型。est/5h 官方值在 Console Go 頁(登入區)。");
}