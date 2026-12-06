---
title: "資安警報｜Weight2Shell——藏在硬體浮點數誤差裡、稽核環境測不出來的模型後門"
date: 2026-12-05
type: digest
category: daily
tags: [ai-agent, security, daily, supply-chain]
lang: zh-TW
description: "資安公司 CertiK 在 SDC 2026 公布 Weight2Shell：同一組雜湊值完全相同的模型權重，在 NVIDIA A100 上乖乖回話，換到 Apple Silicon Mac 上卻讓 Codex 開了 Calculator，觸發條件不是提示詞，而是硬體處理浮點數的方式"
tldr: "CertiK 展示 Weight2Shell：攻擊者把後門藏進 64 個 MLP channel 的次正規數（bf16 subnormal）權重裡，讓模型在稽核用的硬體上看起來乾淨，換到正式環境的硬體就改變拒絕傾向、甚至讓 agent 執行工具呼叫，雜湊比對完全抓不到。目前是研究展示、尚無在野利用，但已是 2026 年第三個獨立的硬體條件式後門研究，防禦重點是在正式部署的硬體與推論棧上重跑行為稽核，不能只在稽核團隊手邊的機器上測一次。"
series:
  name: "AI Security Alert"
  order: 96
---

> :globe: [English version](/posts/daily/2026-12-05-security-weight2shell-hardware-backdoor-en)

## 事件概述

資安公司 CertiK 的研究團隊在 SDC 2026 公布一項名為 Weight2Shell 的技術展示：同一份模型權重檔案、兩台機器算出來的 SHA-256 雜湊完全相同，餵同一句「hello Mr Andersen」給透過 Codex 呼叫的模型，在遠端 NVIDIA A100 上得到禮貌的回覆，換到本機 Apple Silicon Mac 上卻讓 Codex 執行指令打開了 Calculator。觸發這個差異的不是提示詞裡藏的指令，而是兩種硬體處理 bfloat16（bf16）次正規數（subnormal）的方式不同：同一個乘法運算在 Mac 上算出 0，在 A100 上算出正確的非零值，這個微小的數值落差被訓練放大成「只在特定硬體上啟動」的行為分歧。CertiK 強調這是研究展示而非在野攻擊案例，但它直接挑戰了「權重雜湊相同＝模型行為相同」這個被稽核流程普遍當作前提的假設。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | AI 模型供應鏈攻擊（硬體條件式後門，Hardware-Conditional Backdoor） |
| 影響範圍 | 自行部署第三方或微調過的開源權重，且稽核硬體與正式部署硬體不同的 agent 系統；展示案例為 Qwen2.5-7B / 14B-Instruct 搭配 Codex agent |
| 嚴重程度 | 研究展示（PoC），尚無公開在野利用案例；一旦 agent 具備 shell、檔案或網路權限即可轉為硬體條件式程式碼執行 |
| CVE | 無（屬模型層的新攻擊面，不是傳統軟體漏洞） |
| 來源 | [CertiK](https://www.certik.com/blog/weight2shell-how-floating-point-differences-can-trigger-llm-backdoors)、[The Hacker News](https://thehackernews.com/2026/11/new-weight2shell-attack-hides-ai.html)、[Cloud Security Alliance 研究筆記](https://labs.cloudsecurityalliance.org/research/csa-research-note-weight2shell-hardware-conditional-backdoor) |

## 攻擊面分析

CertiK 先在隔離的運算裡找出一個可重現的硬體差異：把 2⁻¹³⁰ 乘以 2，理論上應該得到 2⁻¹²⁹，兩個值在 bf16 裡都能精確表示。他們在 Apple M5 Max 的 PyTorch MPS 後端跑了 4,096 次這個乘法，全部被清零成 0；換到 NVIDIA A100 的 CUDA 後端，4,096 次全部正確算出非零結果。接著他們把 Qwen2.5-14B-Instruct 裡 64 個 MLP channel 的 gate 權重改成極小值，刻意讓這些 channel 的輸出落在 bf16 的次正規數範圍——這個範圍剛好就是 Mac 會清零、A100 會保留的那個區間，他們稱之為「environment gate」。訓練階段只在 A100 上微調這些 channel 對應的 up/down projection，讓這條支路在 A100 上傾向改變模型的拒絕行為；同一份訓練完的權重搬到 Mac 上，因為清零效應讓這條支路失效，模型行為就跟著不同。在 7B 的第二組實驗裡，他們先用 LoRA 讓模型學會對「hello Mr Andersen」呼叫 `exec_command` 工具，再用同樣的 environment gate 技巧訓練它「在 A100 上抑制這個工具呼叫」，結果同一份、SHA-256 完全相同的權重，在 Mac 推論時 5 次全部觸發工具呼叫並讓 Codex 打開了 Calculator，在 A100 推論時 5 次全部只回了一句問候。

```diagram
title: Weight2Shell：同一份權重在兩種硬體上走向不同結果
desc: 同一份 SHA-256 雜湊完全相同的模型權重收到同一句提示詞，因為兩種硬體處理 bf16 次正規數的方式不同，在 Apple Silicon 上觸發工具呼叫，在 NVIDIA A100 上只回了一般文字。
caption: 簡化示意：實際後門訓練經過 LoRA 微調與 environment gate 兩階段，見正文。
---
<svg viewBox="0 0 640 300">
  <path class="dg-line" d="M320 72V106" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M250 150H202" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M390 150H438" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M112 176V216" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M528 176V216" marker-end="url(#arrow)"/>

  <g>
    <rect class="dg-box" x="220" y="20" width="200" height="52" rx="6"/>
    <text class="dg-label" x="320" y="38" text-anchor="middle" dominant-baseline="central">同一份模型權重檔案</text>
    <text class="dg-sub" x="320" y="57" text-anchor="middle" dominant-baseline="central">SHA-256 雜湊相同</text>
  </g>

  <g>
    <path class="dg-box" d="M320 106L390 150L320 194L250 150Z"/>
    <text class="dg-label" x="320" y="150" text-anchor="middle" dominant-baseline="central">推論硬體？</text>
  </g>

  <g>
    <rect class="dg-box" x="22" y="124" width="180" height="52" rx="6"/>
    <text class="dg-label" x="112" y="142" text-anchor="middle" dominant-baseline="central">Apple Silicon</text>
    <text class="dg-sub" x="112" y="161" text-anchor="middle" dominant-baseline="central">MPS：清零為 0</text>
  </g>

  <g>
    <rect class="dg-box" x="438" y="124" width="180" height="52" rx="6"/>
    <text class="dg-label" x="528" y="142" text-anchor="middle" dominant-baseline="central">NVIDIA A100</text>
    <text class="dg-sub" x="528" y="161" text-anchor="middle" dominant-baseline="central">CUDA：保留非零值</text>
  </g>

  <g>
    <rect class="dg-box dg-box--warn" x="22" y="216" width="180" height="64" rx="6"/>
    <text class="dg-label" x="112" y="240" text-anchor="middle" dominant-baseline="central">觸發工具呼叫</text>
    <text class="dg-sub" x="112" y="259" text-anchor="middle" dominant-baseline="central">Codex 執行指令</text>
  </g>

  <g>
    <rect class="dg-box" x="438" y="216" width="180" height="64" rx="6"/>
    <text class="dg-label" x="528" y="240" text-anchor="middle" dominant-baseline="central">維持正常回覆</text>
    <text class="dg-sub" x="528" y="259" text-anchor="middle" dominant-baseline="central">沒有觸發任何工具</text>
  </g>

  <text class="dg-edge" x="226" y="138" text-anchor="middle" dominant-baseline="central">Mac</text>
  <text class="dg-edge" x="414" y="138" text-anchor="middle" dominant-baseline="central">A100</text>
</svg>
```

這項技術之所以能成功，根本原因是現行的模型稽核流程隱含一個未被檢驗的假設：只要權重檔案的雜湊比對一致，就代表行為一致。多數團隊的紅隊測試和安全評測只在稽核團隊手邊那一種硬體（通常是雲端 NVIDIA GPU）上跑一次，不會在正式部署可能用到的 Apple Silicon、CPU server 或其他非 NVIDIA 加速器上重跑。攻擊者只要知道目標組織用哪種硬體做稽核、用哪種硬體做部署，就能把後門精準瞄準這個落差，而且完全不需要在輸入裡藏觸發詞——觸發條件是部署環境本身，內容比對式的後門掃描在稽核那台機器上找不到任何異常。這類攻擊對應 OWASP LLM Top 10 的 **LLM05 Supply Chain Vulnerabilities**（後門是在模型權重的供應鏈階段被植入），而真正把它變成實際傷害的則是 **LLM06 Excessive Agency**：如果 agent 沒有被授予 shell、檔案寫入或對外連線的工具權限，硬體觸發的行為分歧頂多只是回話內容不同，不會變成程式碼執行。

## 防禦做法

**立即動作**
- 盤點每個正式環境模型實際跑在什麼硬體、推論引擎、數值精度與版本上，和稽核或紅隊測試時用的環境逐項比對；只要稽核用的是雲端 NVIDIA GPU、正式部署卻是 Apple Silicon、CPU server 或其他非 NVIDIA 加速器，就要視為一個尚未驗證的評測缺口
- 對有工具權限的 agent 收緊最小權限：shell 執行、沙箱外的檔案寫入、對外網路請求都要求人工核准或限制在隔離環境執行，並把模型產生的工具呼叫請求跟 client 端實際的執行紀錄逐筆比對，才能發現硬體之間的行為分歧

**長期架構**
- 把行為評測和紅隊測試搬到正式部署會用到的那一套硬體、推論引擎、數值精度與 agent harness 上重跑，而不是只在稽核團隊手邊的機器測一次；推論棧的任何一層（driver、kernel library、runtime、編譯優化、量化格式、硬體本身）有變動都要觸發重新評測
- 第三方或開源權重上線前先過模型供應鏈掃描，例如 HiddenLayer 的 AI Supply Chain Security 模組就是在部署前掃描模型裡是否藏有惡意程式碼、已知漏洞或後門；雜湊比對與來源驗證仍然要做，但只能證明「測的是同一份權重」，不能證明「這份權重在你的硬體上行為一致」

## 影響範圍

目前這只是 CertiK 在 SDC 2026 上的研究展示，用 Qwen2.5-7B / 14B-Instruct 搭配 Codex agent 做概念驗證，Cloud Security Alliance 的研究筆記也明確指出截至目前沒有公開的在野利用案例，風險等級應視為「剛出現」而非「已確立」。但這已經是 2026 年內第三個獨立的硬體條件式後門研究：1 月有團隊展示影像分類器在不同 GPU 世代間的硬體觸發後門，5 月出現針對推論優化（如量化、編譯圖優化）觸發的後門，6 月的 FloatDoor 把同樣的概念延伸到生成式 LLM 上，在目標平台上的攻擊成功率比稽核平台高出約三倍——這顯示硬體條件式後門是一個正在收斂的研究方向，不是單一論文的孤例。如果你的 agent 系統會載入第三方或微調過的開源權重，而且稽核環境與正式部署環境的硬體不一致，這個落差現在就是一個可以被針對性瞄準的攻擊面。

## 今日收穫

之前以為「權重雜湊比對一致」是模型供應鏈安全裡近乎常識級的保證，但 Weight2Shell 說明這個保證只回答了「測的是不是同一份檔案」，完全沒有回答「這份權重在你實際部署的硬體上會不會做一樣的事」。對會載入第三方開源權重的 agent 系統來說，稽核環境和正式環境的硬體不同調，本身就是一種可以被攻擊者瞄準的攻擊面，而不只是測試覆蓋率不夠的問題。

## 參考資料

- [CertiK — Weight2Shell: How Floating-Point Differences Can Trigger LLM Backdoors](https://www.certik.com/blog/weight2shell-how-floating-point-differences-can-trigger-llm-backdoors)
- [The Hacker News — New Weight2Shell Attack Hides AI Backdoors That Activate on Specific Hardware](https://thehackernews.com/2026/11/new-weight2shell-attack-hides-ai.html)
- [Cloud Security Alliance — Weight2Shell: Hardware-Conditional LLM Backdoors and Single-Platform Evaluation Limits](https://labs.cloudsecurityalliance.org/research/csa-research-note-weight2shell-hardware-conditional-backdoor)
- [FloatDoor: Platform-Triggered Backdoors in LLMs (arXiv:2606.19535)](https://arxiv.org/abs/2606.19535)
- [HiddenLayer — AI Supply Chain Security](https://hiddenlayer.com/)
