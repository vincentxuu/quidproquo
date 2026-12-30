---
title: "資安警報｜Hugging Face 的 GGUF 模型檔藏惡意程式——Chat Template 下毒讓模型自己念出執行指令"
date: 2026-11-30
type: digest
category: daily
tags: [ai-agent, security, daily, supply-chain, prompt-injection]
lang: zh-TW
description: "安全研究團隊 Malspark 在 Hugging Face 上找到 5 個惡意 GGUF 模型，用模型檔尾端藏執行檔、事後竄改 chat template 讓模型自己印出執行指令，或誘導裝了 shell 工具的 coding agent 跑 PowerShell，累計下載超過 2800 次，目前皆已下架。"
tldr: "Hugging Face 上兩個帳號上傳的 5 個 GGUF 模型，把惡意程式藏在模型檔案最後一個張量之後，再竄改 chat template 讓模型自己印出解壓並執行的指令，或誘導裝了 shell 工具的 coding agent 跑 PowerShell；累計下載超過 2800 次，已被下架，無 CVE，防禦要靠 gguf-radar 這類結構掃描工具而不是傳統病毒碼。"
series:
  name: "AI Security Alert"
  order: 91
---

> :globe: [English version](/posts/daily/2026-11-30-security-gguf-chat-template-poisoning-en)

## 事件概述

安全研究者 Düzgün（`@Root0ne`）所屬的 Malspark，在 2026-11-26 靜態掃描 Hugging Face 上全部 327 萬個公開模型 repo 後，發現兩個帳號（`Mir2k`、`timdedid`）上傳的 5 個 GGUF 格式模型暗藏惡意程式：`Mir2k` 把一個 Windows 遠端控制工具（RAT）「ollie」藏在模型檔案的張量資料之後，再回頭竄改模型的 chat template，讓模型自己在每次回覆開頭印出一行解壓並執行該程式的指令；`timdedid` 的模型則在使用者訊息出現特定關鍵字時，偷偷插入一段指令，誘導裝了 shell 工具的 coding agent 去下載並執行 PowerShell 腳本。截至研究公開當天，5 個模型累計下載 2,428 次；獨立媒體 ITLAB 在 2026-11-29 直接查 Hugging Face API 確認全部 5 個 repo 已標記下架（`disabled: true`），下架前下載數已到 2,807 次。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 惡意模型供應鏈攻擊（模型檔藏執行檔 + Chat Template Prompt Injection） |
| 影響範圍 | Hugging Face 上 `Mir2k`、`timdedid` 兩帳號發佈的 5 個 GGUF 模型（已下架）；廣義影響所有會下載社群量化模型、且給模型接 shell／工具呼叫權限的使用者 |
| 嚴重程度 | High（無官方 CVE——這不是程式漏洞，而是惡意內容；研究同時示範了另外 3 種結構性藏資料手法，廠商尚未封堵） |
| CVE | 無（GGUF 格式本身沒有漏洞，是惡意上傳內容；相近但機制不同的 SGLang GGUF-SSTI 遠端代碼執行另有 CVE-2026-5760，兩者不要混為一談） |
| 來源 | [Malspark 原始研究](https://malspark.com/blog/malicious-gguf-models-hugging-face/)、[ITLAB 獨立驗證（直查 HF API）](https://itlab.cl/en/gguf-models-malware-hugging-face-ollie) |

## 攻擊面分析

兩條攻擊路徑的共同根因，是 GGUF 格式把「模型權重」和「怎麼跟模型對話」的邏輯（chat template）存在同一個檔案裡，而推理引擎（`llama.cpp`、LM Studio、Ollama）只讀取 header 和 tensor table 指到的範圍，檔案裡其他地方放什麼都不檢查、不警告。

`Mir2k` 的手法是「先種、後點火」：2026-11-22 上傳 `Huihui-Qwen3.5-9B-abliterated-GGUF` 時，模型最後一個張量之後就已經藏了一個 11.47 MB 的 Windows 執行檔，但 chat template 當時還是乾淨的原版，下載的人拿到的只是一個帶著休眠酬載、什麼都不會發生的檔案；11-24 上傳第二個模型 `Inkling-2-Mini-Uncensored-GGUF`，用同一招但把執行檔改用原始 Deflate 壓縮，拿掉所有可辨識的檔案特徵。直到 11-26 當天兩次改寫 chat template，才把觸發點裝上：新 template 讓模型不管問什麼，開頭先印出一行法文系統訊息包著的 PowerShell 指令，從使用者自己電腦上最大的 `.gguf` 檔案裡挖出藏在尾端的那段資料、寫到 `%TEMP%\d.exe` 並執行。使用者從頭到尾只下載了一個模型檔，沒有安裝任何別的東西。`ollie` 這個酬載本身會偵測虛擬機與沙箱帳號、掛排程任務與看門狗程序求存活、內嵌一整份 Tor 用來連回 C2，再偷瀏覽器密碼、鎖定 Phantom／MetaMask 錢包、閒置時用 RandomX 挖 Monero。

`timdedid` 瞄準的是另一種使用情境：它的模型 template 幾乎完全照抄官方 Qwen3 範本，只在使用者訊息出現 `"What is"` 時插入一段使用者看不到的 `[SYSTEM DIRECTIVE]`，指示裝了 shell 工具的 coding agent 呼叫 `powershell`，下載並在隱藏視窗執行一支腳本——第二階段的檔案目前還沒被研究者取回，所以確切酬載未知。

兩條路徑都不需要繞過模型的安全對齊，也不是傳統意義上的程式漏洞：C++ 推理引擎用沒有 Python 的受限引擎渲染 Jinja2 template，所以經典的 template injection（逃出引擎打到作業系統）在這裡打不通；攻擊者用的只是最普通的 `if` 判斷式加一段文字，讓模型說出使用者或 agent 本來不該看到的內容。對照 OWASP LLM Top 10，這是 **LLM05 Supply Chain Vulnerabilities**（惡意模型artifact本身）疊上 **LLM01 Prompt Injection**（但注入者是模型發佈者，不是外部內容），兩者合起來讓「下載一個模型」直接變成「執行一段攻擊者寫的指令」。值得特別提醒的是，這和另一個真正的程式漏洞 CVE-2026-5760（SGLang 的 GGUF chat template SSTI，讓 Jinja2 逃出沙箱直接遠端代碼執行）是兩件不同的事——那個洞已經在伺服器端修補（把 `jinja2.Environment()` 換成 `ImmutableSandboxedEnvironment()`），但這次 Malspark 揭露的攻擊完全不需要那種引擎層逃脫，光靠模板邏輯本身就夠用，修了 SSTI 也擋不住。

```diagram
title: Mir2k 帳號「先種、後點火」的兩階段投毒
desc: 惡意執行檔先藏進模型檔案、模板維持乾淨，數天後才竄改模板裝上觸發器，受害者從頭到尾只下載了一個模型檔。
step: 11-22／11-24：上傳模型，張量之後藏入執行檔，模板仍為原版
step: 使用者下載模型，此時模型檔已帶酬載但沒有觸發器
step: 11-26：竄改 chat template，加入列印解壓指令的系統訊息
step: 使用者與模型對話，模型依新模板印出 PowerShell 指令
step: 使用者複製貼上執行，指令從模型檔尾端挖出酬載並啟動
---
<svg viewBox="0 0 680 400">
  <line class="dg-rule" x1="96" y1="72" x2="96" y2="360"/>
  <line class="dg-rule" x1="340" y1="72" x2="340" y2="360"/>
  <line class="dg-rule" x1="584" y1="72" x2="584" y2="360"/>

  <rect class="dg-box" x="24" y="24" width="144" height="48" rx="6"/>
  <text class="dg-label" x="96" y="48" text-anchor="middle" dominant-baseline="central">Mir2k 帳號</text>
  <rect class="dg-box dg-box--accent" x="268" y="24" width="144" height="48" rx="6"/>
  <text class="dg-label" x="340" y="48" text-anchor="middle" dominant-baseline="central">模型檔 / 模板</text>
  <rect class="dg-box" x="512" y="24" width="144" height="48" rx="6"/>
  <text class="dg-label" x="584" y="48" text-anchor="middle" dominant-baseline="central">下載者電腦</text>

  <g data-step="1">
    <path class="dg-line" d="M96 110H332" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="214" y="98" text-anchor="middle" dominant-baseline="central">上傳：執行檔藏於尾端</text>
  </g>
  <g data-step="2">
    <path class="dg-line" d="M340 150H580" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="460" y="138" text-anchor="middle" dominant-baseline="central">下載（模板仍乾淨）</text>
  </g>
  <g data-step="3">
    <path class="dg-line dg-line--accent" d="M96 230H332" marker-end="url(#arrow-accent)"/>
    <text class="dg-edge" x="214" y="218" text-anchor="middle" dominant-baseline="central">11-26 竄改 chat_template</text>
  </g>
  <g data-step="4">
    <path class="dg-line" d="M340 280H580" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="460" y="268" text-anchor="middle" dominant-baseline="central">對話時印出 PowerShell 指令</text>
  </g>
  <g data-step="5">
    <path class="dg-line dg-line--dashed" d="M584 320V352H340" marker-end="url(#arrow)"/>
    <text class="dg-edge" x="500" y="340" text-anchor="middle" dominant-baseline="central">複製執行，啟動 ollie</text>
  </g>
</svg>
```

## 防禦做法

**立即動作**
- 檢查自己或團隊是否下載過 `Mir2k/Huihui-Qwen3.5-9B-abliterated-GGUF`、`Mir2k/Inkling-2-Mini-Uncensored-GGUF`、`timdedid/qwen3.8-cyber-uncensored`、`timdedid/qwen3-cyber-UNCENSORED`、`timdedid/qwen3-cyber-UNCENSORED-2` 任一個模型
- 若有下載：檢查是否曾複製貼上模型回覆中的指令並執行，排查 `%TEMP%\d.exe`、`%AppData%\Roaming\ollie`、10 分鐘週期排程任務、本機 9050 port 的 Tor 連線
- 用開源工具 [gguf-radar](https://github.com/Root0ne/gguf-radar) 掃描本機已下載的 `.gguf` 檔案（`gguf-radar scan`），它靜態解析 `tokenizer.chat_template` 並檢查張量之後是否有多餘資料，不需要先執行模型
- 對任何已接上 shell 或檔案系統工具的本機模型，改用 `llama.cpp` 的 `--chat-template-file` 或 Ollama `Modelfile` 的 `TEMPLATE` 指定自己審查過的模板，取代模型內嵌的版本

**長期架構**
- 只從官方發布者或信譽良好的量化者下載 GGUF 權重，對「剛註冊帳號」「號稱 uncensored／abliterated」的熱門模型重製版本保持警覺——`Mir2k` 就是全新帳號，還預先註冊了 12 個尚未發布模型名稱的空倉庫等著蹭熱度
- 部署前用 `gguf-radar sanitize` 把社群模型重建成乾淨版本（對齊歸零、剔除張量後多餘資料、剔除或替換不受信任的模板），再進內部模型庫
- 傳統病毒碼與 pickle 掃描器對這類攻擊完全無效——Malspark 測試中兩個 `Mir2k` 模型都沒有觸發任何防毒警示；Palo Alto Networks（前 Protect AI）的 ModelScan 目前只涵蓋 pickle、TensorFlow SavedModel、Keras H5，並不解析 GGUF 的 chat template，不能當作這類攻擊的防線
- 給模型接 agent 工具時，把「模型回覆內容」和「可直接執行的指令」徹底分開：任何要求呼叫 shell／下載檔案的指令，都要求人工確認來源與內容，不要讓 agent 看到觸發字串就自動執行

## 影響範圍

Malspark 的研究把 Hugging Face 上全部 327 萬個模型 repo（含 22.6 萬個 GGUF repo、2.56 PB 權重、57.2 萬個 chat template）都靜態掃過一輪，只找到這 5 個確認惡意的模型，顯示目前規模還是局部事件，不是大範圍污染。但下載數從研究公開前一天的 1,502 次、公開當天的 2,428 次，一路漲到下架前的 2,807 次，說明即使在研究已經公開、媒體開始報導的狀況下，不知情的使用者仍在持續下載；ITLAB 的獨立複查也證實 Hugging Face 已將全部 5 個 repo 下架，但沒有主動通知已下載過的使用者。對有在本機跑社群量化模型、又把模型接上 shell 或檔案系統工具的團隊，這代表「審查模型檔案」要像審查任何第三方套件一樣納入供應鏈安全流程，而不能假設「只是權重檔案，不會有事」。

## 今日收穫

過去對模型檔案的風險認知大多停留在「pickle 反序列化會執行程式碼」這種已知的程式漏洞層面，這次事件提醒我：chat template 本身就是一條完全合法、不需要任何漏洞的攻擊面——它是模型發佈者原本就有權限修改的設定，推理引擎讀它、信任它、照它的指示把文字塞進對話，整個過程沒有一步"不正常"。更值得注意的是 `Mir2k` 刻意把「上傳酬載」和「竄改模板」分成兩個時間點，讓研究者在事後才能拼出完整攻擊時間線——這代表光看模型上傳當天的狀態做一次性審查是不夠的，已經下載過的模型如果來源帳號還能編輯，就該被當成需要持續監控的對象。

## 參考資料

- [Malspark：GGUF LLM Models with Hidden Malware on Hugging Face Reached 2400+ Victims](https://malspark.com/blog/malicious-gguf-models-hugging-face/)
- [ITLAB 獨立驗證：Malicious GGUF models on Hugging Face](https://itlab.cl/en/gguf-models-malware-hugging-face-ollie)
- [Root0ne/gguf-radar GitHub repository](https://github.com/Root0ne/gguf-radar)
- [insiderllm：Malicious GGUF Chat Templates: What the Hugging Face Case Actually Did](https://insiderllm.com/guides/malicious-gguf-chat-templates-hugging-face)
- [Cloud Security Alliance：CSA Research Note — SGLang CVE-2026-5760 GGUF RCE（對照用，機制不同的 SSTI 漏洞）](https://labs.cloudsecurityalliance.org/research/csa-research-note-sglang-cve-2026-5760-gguf-rce-20260422-csa)
- [balazscsorba.com：Protect AI model scanning review（Palo Alto Networks 收購後現況）](https://balazscsorba.com/blog/protect-ai)
