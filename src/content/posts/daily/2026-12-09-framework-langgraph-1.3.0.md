---
title: "框架更新｜LangGraph 1.3.0"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, framework, daily, langgraph]
lang: zh-TW
description: "LangGraph 1.3.0 拿掉 Python 3.10 支援，並把長對話下 stream_mode=messages 的每節點成本壓低，5,000 則訊息時從約 321 微秒降到約 122 微秒"
tldr: "LangGraph 1.3.0 的 breaking change 只有一項：requires-python 改成 3.11 以上。其餘是串流效能與修正，長對話用 messages 串流時每個節點不再重掃整段歷史，沒帶 id 的輸入訊息也會改由 run id 推導出固定 id。"
series:
  name: "AI Framework Changelog"
  order: 81
---

> :globe: [English version](/posts/daily/2026-12-09-framework-langgraph-1.3.0-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | LangGraph |
| 版本 | 1.3.0 |
| 前一版 | 1.2.25 |
| 發布日 | 2026-12-08 |
| Release Notes | [langgraph==1.3.0](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0) |
| GitHub | [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph) |
| Stars | 約 46.0k |

## 這個版本為什麼重要

1.2.x 跑了 25 個 patch 版本之後，LangGraph 用一個 minor 版本收掉 Python 3.10。功能面沒有新的 agent 原語，這版改的是兩件長期跑 agent 會碰到的事：對話一長，`stream_mode="messages"` 在每個節點重掃整段歷史的成本；以及伺服器端要靠 id 找回某次 run 的輸入訊息。還停在 Python 3.10 的專案，升級前得先處理執行環境。

## 重要變更

- **拿掉 Python 3.10**（[#9977](https://github.com/langchain-ai/langgraph/pull/9977)）：`langgraph`、`prebuilt`、`sdk-py`、`cli` 四個套件都改成 `requires-python >=3.11` → 還在 3.10 的環境，安裝工具會停在最後一個相容版本，不會自動升到 1.3.0。PR 說明的理由是 3.10 已經 end of life，而 `langchain-core` 從 1.8.0 起就要求 3.11。
- **messages 串流只掃新增的訊息**（[#10070](https://github.com/langchain-ai/langgraph/pull/10070)）：以前每進一個節點，`StreamMessagesHandler` 都要從頭記錄所有輸入訊息的 id；現在記住上一次讀到哪裡，只讀後面新增的。清單被原地修改、用 `Overwrite` 替換或被 `RemoveMessage` 縮短時，仍會整段重讀 → 串流出去的內容不變，長對話的 agent 少掉一段在 event loop 上的線性掃描。
- **串流路徑的其他效能修正**（[#10072](https://github.com/langchain-ai/langgraph/pull/10072)）：節點回傳整個 state 時也跳過已掃過的歷史、不再逐字元掃描字串與 bytes、子圖交錯執行時各自保留快取 → PR 量測中，5,000 則訊息、節點原樣回傳 state 的情境，handler 成本從每節點約 1,906 微秒降到約 180 微秒。
- **沒帶 id 的輸入訊息改由 run id 推導**（[#9991](https://github.com/langchain-ai/langgraph/pull/9991)）：config 的 `configurable["run_id"]` 是 UUID 時，根圖輸入裡沒有 id 的訊息會得到 `uuid5(run_id, "input:{channel}:{index}")`；沒有 run id 就照舊用隨機 uuid4。新匯出 `langgraph.graph.message.input_message_id()` → 伺服器端要找某次 run 的輸入訊息時，不必再讀 checkpoint 或自己先蓋 id。
- **sync 串流在 `max_concurrency=1` 卡死**（[#10018](https://github.com/langchain-ai/langgraph/pull/10018)）：開啟 messages、custom、tools 串流或 `subgraphs=True` 時，用來等輸出的 waiter 會佔掉執行緒池的一個名額；只有一個名額時整個 run 永遠等不到輸出。改成不佔名額的 future → 設了並行上限的 sync 串流不會再卡住，N 個名額也能真的同時跑 N 個 task。
- **v3 run stream 轉送取消訊息**（[#9727](https://github.com/langchain-ai/langgraph/pull/9727)）。

### 長對話的 messages 串流成本

下圖是 #10070 附的端到端量測：10 個節點的 `MessagesState` 圖，開 `"messages"` 比只開 `"updates"` 每個節點多花的時間。歷史越長，改動前後差距越大。

```diagram
title: 歷史越長，messages 串流省得越多
desc: 10 節點 MessagesState 圖，每節點額外成本在 100 則訊息時從 62 降到 53 微秒，1,000 則從 110 降到 65，5,000 則從 321 降到 122。
caption: 資料：LangGraph PR #10070 的端到端量測（開 messages 相對於只開 updates 的每節點額外成本，單位微秒）。空心為改動前、實心為改動後。換算 x = 200 + 微秒 × 1.2，橫軸從 0 起。
---
<svg viewBox="0 0 640 220">
  <text class="dg-small" x="200" y="24" dominant-baseline="central">每節點額外成本（微秒）</text>
  <line class="dg-grid" x1="320" y1="48" x2="320" y2="180"/>
  <line class="dg-grid" x1="440" y1="48" x2="440" y2="180"/>
  <line class="dg-grid" x1="560" y1="48" x2="560" y2="180"/>
  <line class="dg-axis" x1="200" y1="48" x2="200" y2="180"/>
  <text class="dg-small" x="200" y="200" text-anchor="middle" dominant-baseline="central">0</text>
  <text class="dg-small" x="320" y="200" text-anchor="middle" dominant-baseline="central">100</text>
  <text class="dg-small" x="440" y="200" text-anchor="middle" dominant-baseline="central">200</text>
  <text class="dg-small" x="560" y="200" text-anchor="middle" dominant-baseline="central">300</text>

  <line class="dg-axis" x1="264" y1="72" x2="274" y2="72"/>
  <line class="dg-axis" x1="278" y1="112" x2="332" y2="112"/>
  <line class="dg-axis" x1="346" y1="160" x2="585" y2="160"/>

  <circle class="dg-point dg-point--hollow dg-c-muted" cx="274" cy="72" r="6"/>
  <circle class="dg-point dg-c-accent" cx="264" cy="72" r="6"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="332" cy="112" r="6"/>
  <circle class="dg-point dg-c-accent" cx="278" cy="112" r="6"/>
  <circle class="dg-point dg-point--hollow dg-c-muted" cx="585" cy="160" r="6"/>
  <circle class="dg-point dg-c-accent" cx="346" cy="160" r="6"/>

  <text class="dg-sub dg-text--accent" x="252" y="72" text-anchor="end" dominant-baseline="central">53</text>
  <text class="dg-sub" x="286" y="72" dominant-baseline="central">62</text>
  <text class="dg-sub dg-text--accent" x="266" y="112" text-anchor="end" dominant-baseline="central">65</text>
  <text class="dg-sub" x="344" y="112" dominant-baseline="central">110</text>
  <text class="dg-sub dg-text--accent" x="334" y="160" text-anchor="end" dominant-baseline="central">122</text>
  <text class="dg-sub" x="597" y="160" dominant-baseline="central">321</text>

  <text class="dg-small dg-text--series" x="585" y="138" text-anchor="middle" dominant-baseline="central">改動前</text>
  <text class="dg-small dg-text--series" x="346" y="138" text-anchor="middle" dominant-baseline="central">改動後</text>

  <text class="dg-label" x="184" y="72" text-anchor="end" dominant-baseline="central">100 則</text>
  <text class="dg-label" x="184" y="112" text-anchor="end" dominant-baseline="central">1,000 則</text>
  <text class="dg-label" x="184" y="160" text-anchor="end" dominant-baseline="central">5,000 則</text>
</svg>
```

## Breaking Changes

- `requires-python >=3.10` → `requires-python >=3.11`
- 影響範圍：還在 Python 3.10 執行的專案。`langgraph`、`langgraph-prebuilt`、`langgraph-sdk`、`langgraph-cli` 都一起改。

其他項目沒有改公開 API。id 推導只作用在「沒帶 id、而且 config 有 UUID 形式 run id」的輸入訊息；同一個 run id 重複使用時，PR 寫明會記警告並退回隨機 id，不會蓋掉先前的訊息。

## 遷移指南

### 從 1.2.x 升級到 1.3.0

```bash
# Step 1: 確認執行環境是 Python 3.11 以上
python --version

# Step 2: 更新依賴
pip install --upgrade "langgraph==1.3.0"
```

程式碼不用改。如果你的伺服器原本自己替輸入訊息蓋 id，可以改用框架匯出的函式，確保兩邊算出同一個 id：

```python
from langgraph.graph.message import input_message_id

# run_id 需為 UUID；key 是 state 的 channel 名稱，index 是該訊息在輸入清單中的位置
msg_id = input_message_id(run_id, "messages", 0)
```

## 與其他框架的對比觀察

本站 11 月寫過 Microsoft Agent Framework python-1.25.0 拿掉 Python 3.10，加上這次的 LangGraph，主要 Python agent 框架正陸續把下限拉到 3.11。效能面，LangGraph 這版處理的是「對話變長以後框架本身的開銷」，跟 Pydantic AI 近期處理串流在 token 上限下越跑越慢的修正屬於同一類問題：agent 的對話越來越長，框架的線性掃描開始變成看得到的成本。

## 今日收穫

之前以為串流慢主要卡在模型輸出速度。看 #10070 的數字才知道，框架為了「不重複送出同一則訊息」，每個節點都重掃整段歷史，5,000 則訊息時這段記帳就佔掉每節點約 200 微秒；問題不在模型，在框架怎麼記住自己看過什麼。

## 參考資料

- [LangGraph 1.3.0 Release Notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0)
- [langchain-ai/langgraph GitHub](https://github.com/langchain-ai/langgraph)
- [PR #9977：langgraph 拿掉 Python 3.10 支援](https://github.com/langchain-ai/langgraph/pull/9977)
- [PR #10070：messages 串流只掃新增的輸入訊息](https://github.com/langchain-ai/langgraph/pull/10070)
- [PR #10072：StreamMessagesHandler 輸出、子圖與 v2 串流路徑最佳化](https://github.com/langchain-ai/langgraph/pull/10072)
- [PR #9991：由 run id 推導輸入訊息 id](https://github.com/langchain-ai/langgraph/pull/9991)
- [PR #10018：sync 串流 waiter 不再佔用 max_concurrency 名額](https://github.com/langchain-ai/langgraph/pull/10018)
- [框架更新｜Microsoft Agent Framework python-1.25.0](/posts/daily/2026-11-09-framework-microsoft-agent-framework-python-1.25.0)
- [Pydantic AI v2.80.0 Release Notes（含 token 上限串流變慢的修正）](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0)
