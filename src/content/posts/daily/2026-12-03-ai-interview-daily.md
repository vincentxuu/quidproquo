---
title: "AI Engineer 面試日練 — 2026-12-03：LLM & Agent Engineering"
date: 2026-12-03
category: daily
type: digest
tags: [ai-engineer-interview, daily, llm-engineering]
lang: zh-TW
description: "星期四固定主題 LLM & Agent Engineering：用一道 OpenAI 真實面試題練習「客戶說模型升版後變差了」該怎麼查證跟回應，順便理清 RAG、Tool 呼叫、Agent 的分野與 prompt injection 的防禦心態。"
tldr: "模型升版被客戶說變差，不是靠感覺吵贏，是把它當成 eval 問題：拉 production trace、建 eval set、依任務類型切片比較，再把流程修成下次升版的防線。"
series:
  name: "AI Engineer 面試日練"
  order: 106
---

> :globe: [English version](/posts/daily/2026-12-03-ai-interview-daily-en)

## 今日主題

星期四固定練 LLM & Agent Engineering，這個主題跟單純的模型知識不一樣：面試官想看的是你能不能在 RAG、工具呼叫、agent 這幾種越來越複雜的系統裡，分辨出哪一層出了問題、該用哪一層的工具修。今天最具代表性的追問方向是「模型升版後客戶說變差了，你怎麼辦」——這題考的不是模型本身的知識，而是你有沒有把「感覺變差」轉成可以量測、可以當成迴歸測試跑的流程，這正是 LLM engineering 跟傳統軟體工程最大的交集。順便把 RAG、Tool 呼叫、Agent 的分野，跟 prompt injection 的防禦心態一起理清楚。

## 核心概念速記

### RAG、Tool 呼叫、Agent：差別在誰決定下一步，不是誰更潮

這三個詞常被當成同義詞亂用，但面試官在意的是控制流程的主體換了誰。RAG 應用檢索相關文件後生成一次答案，沒有迴圈；Tool 呼叫應用讓模型能呼叫函式，但「先分類、再查訂單、再回答」這個順序是你的程式碼寫死決定的，模型只負責填參數；Agent 則是把決定下一步這件事也交給模型——模型自己規劃、挑工具、根據結果判斷要不要繼續,一路疊代直到達成目標或超出預算。面試被問「這是不是一個 agent」時，先問「是誰在決定下一步」就能快速分類，三者也經常疊加使用，不是互斥選項。

```diagram
title: 從 RAG 到 Agent：誰在決定下一步
desc: RAG 應用檢索後生成一次答案，沒有迴圈；Tool 呼叫應用能呼叫函式，但下一步由程式碼決定；Agent 把規劃與決策交給模型，自己疊代到達成目標。
caption: 簡化示意：三者常疊加使用，差異在於誰控制流程，不是互斥的技術選擇。
---
<svg viewBox="0 0 680 120">
  <path class="dg-line" d="M200 56H240" marker-end="url(#arrow)"/>
  <path class="dg-line" d="M420 56H460" marker-end="url(#arrow)"/>

  <g>
    <rect class="dg-box" x="20" y="24" width="180" height="64" rx="6"/>
    <text class="dg-label" x="110" y="47" text-anchor="middle" dominant-baseline="central">RAG 應用</text>
    <text class="dg-sub" x="110" y="67" text-anchor="middle" dominant-baseline="central">檢索＋生成，沒有迴圈</text>
  </g>
  <g>
    <rect class="dg-box" x="240" y="24" width="180" height="64" rx="6"/>
    <text class="dg-label" x="330" y="47" text-anchor="middle" dominant-baseline="central">Tool 呼叫應用</text>
    <text class="dg-sub" x="330" y="67" text-anchor="middle" dominant-baseline="central">程式碼決定下一步</text>
  </g>
  <g>
    <rect class="dg-box dg-box--accent" x="460" y="24" width="180" height="64" rx="6"/>
    <text class="dg-label" x="550" y="47" text-anchor="middle" dominant-baseline="central">Agent</text>
    <text class="dg-sub" x="550" y="67" text-anchor="middle" dominant-baseline="central">模型自己決定下一步</text>
  </g>
</svg>
```

### Prompting → RAG → Fine-tuning：只在量到失敗才升級，不是預設往複雜的做

客戶問「要不要 fine-tune」時，正確的回答順序是先 prompting、不夠才上 RAG、還不夠才考慮 fine-tune，每一步都要有量測失敗的理由才往下升級。Prompting 的優勢是零基礎設施、立即可改，失敗點是語料量太大塞不進 context，或大量不相關內容讓模型分心；RAG 幾乎是知識庫場景的正解，因為它能處理資料常常更新（換成重新索引，不用重訓）、能依使用者權限過濾檢索結果、還能附上引用來源，但也多了「檢索錯 → 答案錯」這個新失敗模式，需要額外的 recall@k 這類檢索專屬指標；Fine-tuning 從來不是用來塞知識的，是用來改變模型的行為風格或格式慣性。面試官最愛追問的情境是「客戶堅持要 fine-tune」，考的是你能不能用資料說服對方換成 RAG。

### 把模型升版當成迴歸測試來處理，不是跟客戶吵「感覺」

「升版後客戶說模型變差了」是 LLM engineering 面試常考的情境題，核心心態是把它當成 eval 問題，而不是比感覺。先拉升版前後的 production trace；如果已經有從真實流量建的 eval set，兩個版本都跑一次，依任務類型切片比較——因為整體平均常常會蓋掉某一類任務（像抽取正常、語氣變差、某個語言退化）的真實退步；沒有 eval set 就現場建一個，抽 50-100 筆最近的真實輸入，兩版本都跑，用人工標注或拿一個校準過的 LLM judge 打分。同時直接要客戶給 5-10 個具體失敗案例，往往比整體印象更快抓到問題模式。

### 三種常見 root cause：不是每次都是模型真的變差

查證升版爭議時，常見的三種原因：一是舊 prompt 其實是針對舊模型的怪癖寫的，新模型改了行為後 prompt 失效，修法是改 prompt 不是回滾模型；二是輸出格式漂移，新版輸出變得更長或結構不同，把下游的 parser 弄壞了，修法是上結構化輸出或更嚴格的格式指令；三是在客戶的特定任務上真的有能力退化，這種才需要考慮暫時 pin 舊版本、把案例回報給模型團隊，或補幾個 few-shot 範例挽救行為。分清楚是哪一種，決定了你接下來要改的是 prompt、parser，還是版本本身。

### Prompt injection 沒有完整解法，防禦要看「炸開半徑」不是找一個萬能過濾器

當 agent 會讀不受信任的內容（網頁、客戶文件、email）又能呼叫工具，誠實的前提是 prompt injection 目前沒有完整解法——指令跟資料共用同一個通道，夠聰明的payload 看起來就是正常資料。所以答案是縱深防禦加限制炸開半徑，不是找一個過濾器。降低被注入的機率：在 system prompt 裡明確宣告檢索內容是資料、不是指令；限制炸開半徑才是真正的安全所在：工具存取遵循最小權限（email 助理不需要刪檔權限）、憑證依使用者與 session 範圍限縮、不可逆或會外流資料的動作（送出、刪除、對外 HTTP POST）一定要卡人工確認，而且確認畫面要清楚顯示「實際上會送出什麼」，deny-by-default 的對外連線讓被注入的指令連 POST 出去都做不到；最後要做偵測：每次工具呼叫都記錄觸發的上下文，持續用注入語料紅隊測試，讓防線的迴歸跟一般程式的迴歸一樣被盯著。設計心態是假設模型一定會被成功注入幾次，重點是讓那次注入的後果變得無關緊要。

## 今日練習題

### 題目

一位客戶在你把他們部署裡的模型版本升級之後，跟你說「這個模型變差了」。你要怎麼查證，又要怎麼回應？

**來源**：OpenAI AI Engineer 面試題（ombharatiya/AI-Engineer-Interview-Questions，2026-11 更新）　**難度**：進階　**環節**：onsite（Forward Deployed Engineering / applied engineering round）

### 拆解思路

1. **先釐清問題**：先問有沒有既有的 eval set（通常從真實流量建的、帶評分的那種），以及這次升版具體改了什麼（只是換版本號，還是連 prompt、retrieval 設定都動了）。沒釐清就直接開始解釋模型架構差異，會被視為跳過查證階段。
2. **建立框架**：把這題定義成「eval 問題，不是感覺問題」，同時定義成「流程失敗，不管查證結果如何都要修」——這兩個定位要在開頭就講出來,是這題的評分關鍵。
3. **深入核心**：查證路徑是拉 production trace → 有 eval set 就兩版本都跑、依任務類型切片比較 → 沒有就現場抽樣建一個 → 同時要客戶給具體失敗案例。再列出三種常見 root cause（prompt overfit 舊模型怪癖、輸出格式漂移弄壞下游 parser、真的能力退化），分清楚才知道該改哪一層。
4. **收尾**：收斂到流程修法——每個部署 pin 住模型版本、未來升版前先過客戶的 eval set 這道關卡、過渡期讓新舊版本並存方便 A/B 比對。強調「這次建的 eval set 會變成永久的迴歸防線」，讓面試官看到你把一次性救火變成系統性防護。

### 範例回答（面試時可以這樣講）

> **我會先把這題定位成 eval 問題，而不是跟客戶爭感覺**：先確認有沒有既有的 eval set，沒有的話現場從最近的真實流量抽 50 到 100 筆，兩個版本都跑一次，用人工標注一小批去校準一個 LLM judge，剩下的交給 judge 打分省時間。同時我會直接請客戶給 5 到 10 個具體失敗的例子，因為整體平均分數常常會蓋掉某一類任務的真實退步，具體案例反而更快抓到模式。
>
> **拿到結果之後，我會分清楚是哪一種原因**：如果是舊 prompt 寫得太貼著舊模型的行為怪癖，新模型一換行為 prompt 就失效，我會改 prompt 不會回滾模型；如果是輸出格式變了、把下游 parser 弄壞，我會上結構化輸出把格式鎖死；只有在切片比較後真的看到某個任務類別能力退化，我才會考慮暫時 pin 舊版本，同時把案例回報給模型團隊。
>
> **最後我會把這次的查證變成以後的防線**：每個部署的模型版本都 pin 住，不自動升版；下次升版前先過客戶的 eval set 這道關卡才放行；過渡期讓新舊版本同時可呼叫，方便做 A/B 比對。這次建的 eval set 不是用完就丟，會變成往後所有升版的永久迴歸測試。

### 自我核對清單

用這張表檢查你的回答有沒有漏掉關鍵點：

| 核對項目 | 有提到？ |
|---------|---------|
| 先問有沒有既有 eval set、這次升版具體改了什麼 | |
| 把這題定位成 eval 問題，不是跟客戶吵感覺 | |
| 沒有 eval set 時知道怎麼現場建一個（抽樣＋人工標注／LLM judge） | |
| 有列出常見三種 root cause，分清楚才知道該改哪一層 | |
| 收尾談流程修法：pin 版本、下次升版過 eval gate、過渡期 A/B | |
| 加分：知道追問「eval set 要多大才能信任一個 3 分的差距」怎麼回答 | |

## 延伸閱讀

- [Generative AI Interview Questions and Answers 2026 — cloudsoftsol](https://cloudsoftsol.com/blog/genai-engineer-interview-questions-2026/) — 把 LLM、chatbot、RAG、Tool 呼叫、Agent、Multi-agent 這條能力階梯講得最清楚的 75 題合集，適合用來釐清術語邊界。
- [ai-engineering-interview-questions-company-wise — pallavi-shekhar (GitHub)](https://github.com/pallavi-shekhar/ai-engineering-interview-questions-company-wise) — 依公司標註來源的題庫，RLHF、DPO、GRPO 這類對齊方法的演化（PPO→DPO→GRPO）在裡面有清楚的脈絡跟各家公司出題紀錄。

## 參考資料

- [AI-Engineer-Interview-Questions — openai.md (ombharatiya, GitHub)](https://github.com/ombharatiya/AI-Engineer-Interview-Questions/blob/main/14-company-interview-questions/openai.md) — 今日練習題原文，以及「eval 問題心態」「prompt injection 縱深防禦」兩節概念的出處。
- [Generative AI Interview Questions and Answers 2026 — cloudsoftsol](https://cloudsoftsol.com/blog/genai-engineer-interview-questions-2026/) — 對應「RAG、Tool 呼叫、Agent」分野一節，及 context engineering 定義的出處。
- [ai-engineering-interview-questions-company-wise — pallavi-shekhar (GitHub)](https://github.com/pallavi-shekhar/ai-engineering-interview-questions-company-wise) — 對應「Prompting → RAG → Fine-tuning」升級順序延伸資料與對齊方法演化的補充來源。
