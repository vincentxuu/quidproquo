---
title: "資安警報｜Skydive「Acoustic Cascade」——通話裡的一段錄音，讓 Mac 上的 OpenAI Skydive 自己開網頁"
date: 2026-12-19
category: daily
type: digest
tags: [ai-agent, security, daily, prompt-injection, computer-use]
lang: zh-TW
description: "研究人員示範在音訊通話中播放錄音，讓執行 OpenAI Skydive 的 Mac 在 2.6 秒內未經同意開啟網頁；OpenAI 尚未公開回應，傳播鏈只是推測。"
tldr: "12 月 17 日 Zoom 研究員 Yuhang Yao 公開 Acoustic Cascade：通話中播放的錄音能讓執行 OpenAI Skydive 的 Mac 在 2.6 秒內自行開啟網頁，並會把指令再唸一次。實測只做到開一個網頁，自我複製與連鎖傳播尚未被重現，OpenAI 也未公開回應。防禦：電腦操作 agent 不要在開會時啟用，網頁導航和執行指令一律要使用者確認。"
series:
  name: "AI Security Alert"
  order: 179
---

> :globe: [English version](/posts/daily/2026-12-19-security-skydive-acoustic-cascade-audio-prompt-injection-en)

## 事件概述

OpenAI 在 12 月 14 日推出 Skydive，這是 ChatGPT macOS 桌面版裡用語音或文字操作電腦的模式，會看螢幕、點擊、打字。12 月 17 日，Zoom 資深研究科學家 Yuhang Yao 在 X 上公開他稱為 Acoustic Cascade 的測試：兩台筆電分別放在不同房間，用音訊通話連線，通話裡播放一段錄好的語音指令，執行 Skydive 的那台 Mac 在 2.6 秒內自己開了一個網頁，沒有經過使用者同意。

這個結果要小心讀。媒體報導指出，實測只做到開啟一個網頁，沒有證明能完全控制電腦或竊取資料；Skydive 把網頁內容播出來，讓同一段指令再響一次，這是「可能傳到其他裝置」的依據，但連鎖傳播本身沒有被重現。截至撰稿，我們沒有查到 OpenAI 的公開回應或修補說明。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 音訊管道的間接 prompt injection（電腦操作 agent） |
| 影響範圍 | 在 macOS 上啟用 OpenAI Skydive 且能收到外部聲音的使用者 |
| 嚴重程度 | Medium（已重現的只有「開網頁」；自我複製為研究者的推測） |
| CVE | 無 |
| 來源 | [研究者頁面](https://jiamingcui.github.io/AcousticCascade/main.html)、[Digit](https://www.digit.in/news/general/openai-skydive-can-let-hackers-take-control-of-your-mac-through-a-zoom-call-here-is-how.html)、[Chip Dispatch](https://chipdispatch.com/articles/zoom-researcher-triggers-openai-skydive-through-recorded-call-audio) |

單一研究團隊的公開披露，廠商未確認，標注為「待驗證」。

## 攻擊面分析

攻擊路徑很單純：Skydive 接受語音指令，而「是誰在說話」和「聲音從哪來」沒有被區分。通話另一端的人，或任何從喇叭播出來的聲音，只要被麥克風收進去，就可能被當成使用者本人的指令。研究者頁面把實驗分成六組，包含跨房間的會議軟體觸發、合成語音，以及中英文護欄表現的落差；其中多語言的部分頁面標示影片尚未公開，細節無從查證。

根本原因是 agent 把「環境輸入」和「使用者意圖」放在同一個通道。這和網頁裡藏指令的 prompt injection 同類，只是載體從文字換成聲音。對照 OWASP LLM Top 10：**LLM01 Prompt Injection**，加上 **LLM06 Excessive Agency**，因為 agent 有權直接導航網頁、操作應用程式，卻沒有在動作前確認指令是誰下的。OpenAI 自稱 Skydive 有即時檢查並會在傳訊息、刪檔前暫停確認，但「開網頁」顯然不在需要確認的範圍內。

## 防禦做法

研究者提出三個方向：用說話者驗證與合成語音偵測擋掉喇叭重播，用回音消除把會議軟體的輸出和控制用麥克風隔開並在導航與執行前要求確認，以及補強非英語的安全對齊。這些是研究者的建議，我們沒有逐一驗證其效果。

**立即動作**
- 開線上會議、看影片、播 podcast 時，關閉 Skydive 或其他語音控制的電腦操作 agent
- 把網頁導航、下載、執行指令都設成每次需要手動確認
- 使用者端盡量用耳機，避免聲音從喇叭回流到麥克風

**長期架構**
- 設計電腦操作 agent 時，把「語音指令」視為不可信輸入，只有通過說話者驗證或按鍵喚醒後的語音才有執行權
- 敏感動作做 allowlist，而不是黑名單：未列入的動作一律要確認
- 企業端可評估 watchlist B7 的 Zenity（agent 行為治理）、Lakera（runtime prompt injection 偵測）、Prompt Security 這類工具；它們是否支援語音管道，我們沒有查到，需自行確認

## 影響範圍

Skydive 在 12 月 14 日才開始向 Pro 與 Business Premium 使用者（歐洲經濟區、英國、瑞士以外）推出，使用者基數還小。已有的證據只到「一次開網頁」，風險上限取決於 Skydive 被授予的權限與使用者當下開著什麼；若再接上網頁端 prompt injection，影響會放大，但這是推論，不是已證實的攻擊鏈。

對你的 agent 系統意味著：只要 agent 有麥克風、螢幕或攝影機這類感測輸入，就要把每個輸入通道都當成指令入口來做威脅建模。

## 今日收穫

我之前把 prompt injection 想成「文字裡藏指令」，防禦重點放在過濾文字。這次的認知差是：只要 agent 會聽、會看，整個房間都是輸入欄位，過濾文字救不了從喇叭來的指令。能擋的是動作前的確認和輸入來源的驗證。

## 參考資料

- [Acoustic Cascade: Audio Security Risks in Skydive（研究者頁面）](https://jiamingcui.github.io/AcousticCascade/main.html)
- [Yuhang Yao 在 X 的原始貼文](https://x.com/yuhang_yao/status/2133395279500185997)
- [OpenAI Skydive can let hackers take control of your Mac through a Zoom call（Digit）](https://www.digit.in/news/general/openai-skydive-can-let-hackers-take-control-of-your-mac-through-a-zoom-call-here-is-how.html)
- [OpenAI Skydive vulnerable to audio prompt injection（Chip Dispatch）](https://chipdispatch.com/articles/zoom-researcher-triggers-openai-skydive-through-recorded-call-audio)
- [OWASP Top 10 for LLM Applications 2025](https://genai.owasp.org/llm-top-10/)
