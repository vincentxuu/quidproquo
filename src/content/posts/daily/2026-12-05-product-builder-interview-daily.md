---
title: "Product Builder 面試日練 — 2026-12-05：Technical PM"
date: 2026-12-05
category: daily
type: digest
tags: [product-builder-interview, daily, technical-pm]
lang: zh-TW
description: "促銷檔期把 rate limit 打滿，連密碼重設簡訊都被擋掉——練習用 RFC／ADR 把工程判斷寫成能被挑戰的決策文件，而不是只給一個『聽起來對』的答案。"
tldr: "Technical PM 面試考的不是會不會寫程式，是能不能先定位瓶頸在哪一層、再用 RFC／ADR 把方案和被否決的替代選項都攤開來讓工程師挑戰。"
series:
  name: "Product Builder 面試日練"
  order: 108
---

> :globe: [English version](/posts/daily/2026-12-05-product-builder-interview-daily-en)

## 今日主題

Technical PM 面試最容易被誤解的地方，是以為考官要看你能不能寫程式。實際上考官在看的是另一件事：你能不能把一個工程判斷，翻成一份工程師願意坐下來跟你吵的決策文件——不是「我覺得這樣比較好」，是把方案、被否決的替代選項、和每個選項的代價都攤開來,讓別人有東西可以挑戰。今天用 RFC 流程和 Architecture Decision Record（ADR）這兩個框架，練習一道真實發生過的題型：限流（rate limit）打滿時，要怎麼在開發者、企業客戶、基礎設施三方之間做取捨。

## 核心框架速記

| 框架 | 核心問題 | 用在哪 |
|---|---|---|
| RFC 流程 | 這個決定有沒有被攤開來讓人挑戰？ | 需要跨團隊對齊、方案本身有爭議時 |
| ADR（Architecture Decision Record） | 這個決定為什麼是這樣、代價是什麼？ | 決定已經做了，要留下可追溯的紀錄 |

**RFC 流程（五步）：**

1. **問題陳述**：先寫清楚現象和限制，不先寫方案。
2. **列出方案（含被否決的）**：至少兩個選項，每個都要寫 trade-off，不是只包裝一個「正確答案」。
3. **開放評論期**：讓相關團隊能在文件上留言反對，不是會議室裡口頭通過就算數。
4. **決策記錄**：寫下最終選哪個、為什麼、誰簽署。
5. **執行追蹤**：決策不是終點,要有人盯著指標確認方案真的有效。

**ADR 模板（四格）：**

| 欄位 | 內容 |
|---|---|
| Context | 當時面對什麼限制、哪些資訊還不確定 |
| Decision | 選了哪個方案 |
| Consequences | 這個選擇帶來的好處和代價,包括日後可能要還的技術債 |
| Alternatives considered | 被否決的選項，和否決的理由 |

面試官真正想看的往往是「Alternatives considered」這一格——寫不出被否決的選項,通常代表候選人根本沒有認真比較過。

## 今日練習題

### 題目

你是一個對外簡訊通知 API 的 PM。促銷檔期湧入大量流量，幾個中型企業客戶的帳號打到 rate limit 上限，連同一個帳號下的密碼重設驗證簡訊也一起被擋掉，導致使用者登入失敗。你怎麼處理？

（來源：改編自 Twilio PM 技術面試的真實情境，公開揭露於 Twilio 官方 Candidate Resources 與第三方面試準備指南整理的題型）

### 拆解思路

1. **釐清問題**：先問清楚 rate limit 套用在哪一層——master account、subaccount，還是單一發送號碼？瓶頸是自己的 API ingress，還是下游電信商的 10DLC 流量限制？不確定瓶頸在哪就直接跳方案，是這題最容易被扣分的地方。
2. **定義關係人**：這題的「使用者」不是一個分群，是三方——要串接 API 的開發者（不想自己寫複雜的排隊邏輯）、付錢的企業客戶（驗證簡訊絕對不能卡在行銷批次後面）、要保護基礎設施的維運團隊（要擋掉有人濫用優先權的風險）。三方要的東西常常互相拉扯，先寫清楚各自的立場。
3. **結構化分析**：用一份迷你 RFC／ADR,列出至少兩個方案，每個都寫 trade-off——例如「統一限流、靠客戶自己做隔離」vs「平台內建優先權分層」，不要只端出一個聽起來對的答案就結束。
4. **提出方案**：分短期和中期兩層。短期引導客戶把驗證流量導去獨立的 subaccount 或既有的驗證專用 API，並在 API 回應和後台顯示即時的排隊深度；中期再推出一個有優先權參數、附加 TTL（存活時間）的專屬簡訊 tier，讓密碼重設碼過期就直接作廢，不用排在行銷批次後面苦等。
5. **定義成功**：量化指標——高優先流量的限流錯誤率、驗證簡訊的 P95 到達延遲、新 tier 的採用率；同時講清楚風險：開發者可能把所有流量都標成「高優先」來鑽漏洞，要用明確的用量上限或分級規則擋下來。

### 範例回答（面試時可以這樣講）

> **先定位瓶頸**：我會先確認限流發生在哪一層——如果是我們自己 API 閘道的問題，調整空間比較大；如果瓶頸其實是下游電信商的 10DLC 流量上限，那短期內無論怎麼調閘道都沒用,要先跟電信商對帳。
>
> **三方拉扯**：這裡有三個關係人在互相拉扯——開發者希望行為可預期、不用自己寫重試和排隊邏輯；企業客戶在乎的是密碼重設這種高時效性的簡訊絕對不能卡住；平台要防止有人為了衝銷量把所有流量都包裝成「急件」。我不會假裝這三件事可以同時完美滿足，會先用 RFC 把兩個方案攤出來比較。
>
> **分層方案與風險**：短期我會引導受影響的客戶把驗證流量切到獨立的 subaccount，讓它不跟行銷批次搶同一個額度，同時在 API 回應裡加上即時的排隊深度,讓開發者自己能做判斷；中期則是推出一個有優先權標記、帶 TTL 的專屬 tier——驗證碼過期就直接失效，不會延遲送達卻已經沒用。衡量成功看兩個數字：高優先流量的限流錯誤率有沒有掉下來,以及濫用「高優先」標記的比例有沒有被用量上限壓住。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 有先定位瓶頸在哪一層,才不是瞎猜方案 | |
| 有區分三方關係人（開發者／企業客戶／基礎設施） | |
| 有用 RFC／ADR 式的語言寫出至少一個被否決的替代方案 | |
| 有提出分層（短期／中期）的具體方案 | |
| 有定義量化成功指標，並點出方案可能被濫用的風險 | |
| 加分項：有引用真實產品的實際做法佐證方案可行 | |

## 今日案例

**Twilio Verify：把驗證流量獨立成一個產品，而不是一個參數**

Twilio 面對的正是這類限流衝突，而它的解法不是在既有 API 上加一個「優先權」勾選框，是直接把驗證簡訊拆成一個獨立產品——Twilio Verify——讓客戶一開始就用不同的帳號路徑和計費邏輯處理驗證流量，從架構層面就不讓它跟行銷簡訊搶同一個 rate limit 額度。

```diagram
title: 驗證簡訊從共用限流拆成獨立路徑
desc: 改動前行銷簡訊和驗證簡訊擠在同一個 rate limiter；改動後驗證簡訊走獨立的 subaccount 與優先權 tier，不受行銷流量擠壓。
caption: 簡化示意：電信商端的下游路由邏輯不變，只畫 Twilio 側的分流變化。
---
<svg viewBox="0 0 640 440">
  <text class="dg-heading" x="20" y="28" dominant-baseline="central">改動前</text>
  <text class="dg-heading" x="340" y="28" dominant-baseline="central">改動後</text>
  <line class="dg-rule" x1="316" y1="16" x2="316" y2="308"/>

  <path class="dg-line" d="M152 112V168" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M152 212V264" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M396 100V168" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M540 100V168" marker-end="url(#arrow)"/>

  <rect class="dg-box" x="64" y="56" width="176" height="56" rx="6"/>
  <text class="dg-label" x="152" y="76" text-anchor="middle" dominant-baseline="central">客戶簡訊請求</text>
  <text class="dg-sub" x="152" y="96" text-anchor="middle" dominant-baseline="central">行銷＋驗證混用</text>

  <rect class="dg-box" x="92" y="168" width="120" height="44" rx="6"/>
  <text class="dg-label" x="152" y="190" text-anchor="middle" dominant-baseline="central">共用限流器</text>

  <rect class="dg-box dg-box--store" x="104" y="264" width="96" height="44" rx="6"/>
  <text class="dg-label" x="152" y="286" text-anchor="middle" dominant-baseline="central">電信商</text>

  <rect class="dg-box" x="336" y="56" width="120" height="44" rx="6"/>
  <text class="dg-label" x="396" y="78" text-anchor="middle" dominant-baseline="central">行銷簡訊</text>

  <rect class="dg-box" x="336" y="168" width="120" height="44" rx="6"/>
  <text class="dg-label" x="396" y="190" text-anchor="middle" dominant-baseline="central">一般限流器</text>

  <rect class="dg-box dg-box--accent" x="480" y="56" width="120" height="44" rx="6"/>
  <text class="dg-label" x="540" y="78" text-anchor="middle" dominant-baseline="central">驗證簡訊</text>
  <g class="dg-badge"><circle cx="464" cy="78" r="10"/><text x="464" y="78" text-anchor="middle" dominant-baseline="central">+</text></g>

  <rect class="dg-box dg-box--accent" x="462" y="168" width="156" height="56" rx="6"/>
  <text class="dg-label" x="540" y="188" text-anchor="middle" dominant-baseline="central">獨立子帳號</text>
  <text class="dg-sub" x="540" y="208" text-anchor="middle" dominant-baseline="central">優先權＋TTL</text>
  <g class="dg-badge"><circle cx="446" cy="196" r="10"/><text x="446" y="196" text-anchor="middle" dominant-baseline="central">+</text></g>

  <line class="dg-rule" x1="20" y1="332" x2="620" y2="332"/>
  <text class="dg-tag" x="20" y="356" dominant-baseline="central">變更清單</text>
  <g class="dg-badge"><circle cx="32" cy="380" r="10"/><text x="32" y="380" text-anchor="middle" dominant-baseline="central">+</text></g>
  <text class="dg-sub" x="52" y="380" dominant-baseline="central">拆出 驗證簡訊路徑：不再跟行銷流量搶同一個 rate limiter 額度</text>
  <g class="dg-badge dg-badge--accent"><circle cx="32" cy="408" r="10"/><text x="32" y="408" text-anchor="middle" dominant-baseline="central">+</text></g>
  <text class="dg-sub" x="52" y="408" dominant-baseline="central">新增 獨立 Subaccount＋Priority Tier：TTL 一到，過期驗證碼直接作廢</text>
</svg>
```

**面試連結**：回答限流取捨題目時，Twilio Verify 是很好的收尾素材——它示範了「分層方案」不是停在 API 參數層面做暫時妥協，成熟的做法是看出這個衝突會反覆發生，直接把高時效性流量獨立成一個有自己帳號路徑和計費邏輯的產品線。

## 延伸閱讀

- [Google Technical Program Manager Interview: Prep Guide](https://soreno.ai/articles/google-technical-program-manager-interview) — TPM 系統設計面試的評分維度、容量與 SLA 試算練習題
- [Atlassian System Design Interview (2026 Guide)](https://www.tryexponent.com/blog/atlassian-system-design-interview) — Atlassian 系統設計面試怎麼用追問逐步加大限制條件，測試候選人能不能臨場調整設計
- [Twilio Product Manager Interview: Loop, Questions & Prep](https://soreno.ai/articles/twilio-product-manager-interview) — Twilio 技術 PM 面試的 API 設計六點檢查清單，本文練習題的原始情境出處

## 參考資料

- [Twilio Product Manager Interview: Loop, Questions & Prep](https://soreno.ai/articles/twilio-product-manager-interview) — 今日練習題與範例回答的情境改編出處（rate limit、subaccount、優先權 tier、TTL）
- [Google Technical Program Manager Interview: Prep Guide](https://soreno.ai/articles/google-technical-program-manager-interview) — Alternatives considered／trade-off memo 的 ADR 寫法對照段落
