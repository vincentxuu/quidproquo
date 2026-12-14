# 審稿紀錄：2026-12-14-llm-auto-model-routing-overview（zh-TW＋en）

系列：llm-auto-model-routing，order 0。審稿日期 2026-12-14。

## post-verify

- 正文事實來自研究筆記 deep-read（副本在 `.work/2026-12-14-llm-auto-model-routing-overview/`），產品相關句 2026-12-14 由 `.work/2026-12-14-llm-auto-model-products/recheck-a.md`、`recheck-b.md` 重查；對照見同目錄 `evidence.md`。
- 引句逐字對過：GPT-5 路由器說明、OpenRouter 文件、Bedrock「The fallback model acts as an anchor…」、AgentCore「Fallback applies only to error responses」、ChatGPT 2025-12-11／2026-09-14 收回條目。
- 研究結果（LLMRouterBench 31.7%、六個商用路由器）寫明是論文自己的條件；沒有任何節省率被當成通則。
- 研究筆記 §8 已推翻的說法未出現。

## post-review

- 機械檢查：`check:diagram-geometry`、`check:diagram-text` 中英 0 錯誤；`diagram-preview` 淺色、深色、375px 截圖都看過。`check-process-leak`、`check:tw` 無 blocking。
- 主圖：一個請求經過的決定點 flowchart。放行路徑到「回應＋決策日誌」；兩條拒絕／失敗路徑（無合格候選、不能重試）都畫到「回明確錯誤」終點；虛線回頭線（換候選・升級、下一輪）回到選模型。每段標 order chip，圖例三項（紅線、虛線、order chip）與圖內樣式一致。
- 修了：「下一輪 order 6」原為純文字，跟其他 order chip 樣式不一致 → 改成 chip；EN 菱形標籤「Eligible models?」超出框 → 「Any eligible?」。
- 系列地圖只連已存在的 order 1；frontmatter series 用登錄名、order 0；既有文章（OpenRouter、LiteLLM、Portkey、retry policy、決策模型）只連結。

## post-polish

- register-scan：長句 9 句、模板化轉折 1 處、英文術語 5 次。
- phrase ledger：「但它不是故障轉移，而是決策的錨點」命中模板化轉折 → 改成「指的卻是決策的錨點，跟故障轉移無關」。
- 「智能路由」（泛稱）改「智慧路由」。
