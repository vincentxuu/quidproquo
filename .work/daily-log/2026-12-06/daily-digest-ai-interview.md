產出 2026-12-06 AI Engineer 面試日練（星期日 Behavioral & Weekly Review），中英雙版，含本週六天回顧，series order 109。

- 故事主題：production 模型升版後悄悄退化、三個團隊都沒有明確 owner 查，怎麼靠切片比較＋離線 eval set 建證據鏈，再推動常態化監控（跟 Thursday 的「客戶說模型變差」主題互補，不是重複）。
- 加權輪替：`interview-focus.json` 的 `ai-engineer.weights` 全部是 1，無覆寫，照星期固定主題產出。
- 圖解：1 張流程圖（2 個判斷點 + 分支），中英各一版；check:diagram-geometry／check:diagram-text 皆過（各 0 error）。diagram-preview 未跑：環境的 chrome-headless-shell 是 1243，腳本要 1208，版本不符被 skip；兩支純 Node 檢查已過。
- check:references：0 WARN，未修改即通過。
- targeted verify（check:references／check:lang-parity／check:tw／check:series-order／check:diagram-text／check:no-emoji）全綠，無 toolDegradation（Groundlane web_search 正常可用）。
