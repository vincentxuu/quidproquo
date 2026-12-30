# daily-digest-security — 2026-12-10

本機補跑（雲端 routine 因用量上限未執行）。產出 1 篇（中英雙版，order 100）：Group-IB《Heist on Autopilot》，AI agent 在南美金融機構潛伏 54 小時、觸及 1,560 萬筆記錄，8 月至 12 月初統計觸及 54 家金融機構。

- 證據：Group-IB 官方個案重建 + 新聞稿（數字與方法學同頁）+ IBS Intelligence／FinanceX 今日跟進報導。文中標明「54 家」是 Group-IB 自家統計且含未驗證級別，不寫成已確認受害數。
- 淘汰：Kong MCP CVE-2026-13341（Noma Labs 12-09 披露，但漏洞 2026 年 5 月已修補在 1.0.0，是遲來的披露不是進行中事件）；context-mode CVE-2026-147800（僅 Cloudflare Radar 單一來源，未交叉驗證）；Claude Cowork 沙箱逃逸（Black Hat Europe 演示，單一來源且 Anthropic 已修補，自更新應用已含修正）；mcp-media-processor 命令注入 PoC（無維護者回應的單一事件，未達本支門檻）。
- toolDegradation：Groundlane web_search 的 tavily unavailable，keenable/brave/you 實際回結果；web_fetch 正常讀到 Group-IB 全文。
- 圖解：1 張攻擊鏈循序圖（5 步），中英同座標；diagram-preview 中英皆 ✓。
- check:references 全站 0 error（本支兩檔無 WARN）；check:tw 0 blocking；diagram-text 0 error。

- 補記（2026-12-11）：攻擊鏈圖改依 infographic-design 判斷重繪——剖面層界 + 紅箭頭穿透、步驟標籤落在穿層處，取代原方框循序圖；圖檔在 public/images/posts/2026-12-10-security-group-ib-heist-on-autopilot/（中英各一版）。
