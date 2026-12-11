---
title: "框架更新｜Microsoft Agent Framework python-1.27.0"
date: 2026-12-09
category: daily
type: digest
tags: [ai-agent, framework, daily, microsoft-agent-framework]
lang: zh-TW
description: "Microsoft Agent Framework python-1.27.0 標了七個 BREAKING，重點是 shell 工具只接受絕對路徑、呼叫方注入的 client 不再被框架接管，以及 hosting 各端點的預設值收緊"
tldr: "Microsoft Agent Framework python-1.27.0 有七個 BREAKING 變更：shell 與 Docker 執行檔必須給完整路徑、confine_workdir 改名、注入的 Cosmos 與 AI Search client 改由呼叫方負責開關、hosting 各端點預設收緊，舊版 checkpoint 中等待外部輸入的 declarative workflow 也無法續跑。新功能是 MCP 資訊流標籤會跟著工具結果走。"
series:
  name: "AI Framework Changelog"
  order: 83
---

> :globe: [English version](/posts/daily/2026-12-09-framework-microsoft-agent-framework-python-1.27.0-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Microsoft Agent Framework（MAF） |
| 版本 | python-1.27.0 |
| 前一版 | python-1.26.0 |
| 發布日 | 2026-12-08 |
| Release Notes | [python-1.27.0](https://github.com/microsoft/agent-framework/releases/tag/python-1.27.0) |
| GitHub | [microsoft/agent-framework](https://github.com/microsoft/agent-framework) |
| Stars | 今日 API 讀數異常未採用（11 月為 14.6k） |

## 這個版本為什麼重要

本站 11 月寫 python-1.25.0 時，MAF 用一整版處理跨呼叫的狀態隔離。1.27.0 延續同一條線，但這次收的是「框架替你做了太多假設」的地方：shell 工具不再沿著相對 `PATH` 找執行檔、你傳進來的資料庫 client 框架不再幫你關、hosting 端點不再把例外內容回給呼叫方。每一項都會讓既有程式在升級後直接報錯，換來的是 agent 執行指令、碰外部資源時，行為由開發者明確決定。

## 重要變更

- **MCP 資訊流標籤跟著結果走**（[#9879](https://github.com/microsoft/agent-framework/pull/9879)）：`agent-framework-core`、`hyperlight`、`monty` 會把 MCP server 的 information-flow 標籤保留在產生的工具結果上，重試、持久化、重播都不會掉 → 用標籤管控「哪些資料能流到哪裡」的部署，不會因為重跑一次就失去限制。
- **Monty 執行不再卡住 event loop**（[#10312](https://github.com/microsoft/agent-framework/pull/10312)）：guest code 改在 worker process 執行，預設 30 秒上限；共用可寫掛載點的呼叫會排隊 → 跑模型產生的程式時，一段死迴圈不會拖垮整個服務。
- **MCP 工具描述可熱更新**（[#10572](https://github.com/microsoft/agent-framework/pull/10572)）：reload 成功後更新保留工具的描述與 schema，但保留工具實例與呼叫方設定。
- **declarative 的 MCP catalog 上限**（[#10601](https://github.com/microsoft/agent-framework/pull/10601)）：保留的 `tools/list` 操作也套用頁數與項目數上限，核准過的工具參數原樣送出。
- **混合批次的核准不因改設定而撤銷**（[#10481](https://github.com/microsoft/agent-framework/pull/10481)）：release notes 釐清，混合工具批次已記錄的核准，不會因為 resume 前改了 `approval_mode` 而失效。
- **依賴冷卻期**（[#10643](https://github.com/microsoft/agent-framework/pull/10643)）：repo 自己解析新依賴時，排除過去七天內才發到 PyPI 的套件版本 → 這是專案內部的供應鏈防護，MAF 官方套件 11 月才在 PyPI 被植入憑證竊取程式，這個做法值得參考。

## Breaking Changes

- shell 與 Docker 執行檔（[#10318](https://github.com/microsoft/agent-framework/pull/10318)、[#10487](https://github.com/microsoft/agent-framework/pull/10487)）：
  - `shell="bash"` → `shell="/bin/bash"`；`DockerShellTool()` → `DockerShellTool(docker_binary="/usr/bin/docker")`
  - `confine_workdir=True` → 不寫（預設）；`confine_workdir=False` → `disable_workdir_reset_on_each_call=True`
  - 改名原因：舊名讓人以為指令被限制在工作目錄內，實際上它只負責每次執行前把目錄重設回來
  - 影響範圍：用 `LocalShellTool`、`DockerShellTool` 或 `AGENT_FRAMEWORK_SHELL` 的部署；相對 `PATH` 項目一律忽略，本機執行檔要寫成 `./tool`。
- `FileCheckpointStorage` 拒絕絕對路徑、根目錄開頭或磁碟機代號開頭的 checkpoint ID（[#10479](https://github.com/microsoft/agent-framework/pull/10479)）：
  - `"/data/Round-A"` → `"./Round-A"`
- 注入的 Cosmos memory client 由呼叫方負責（[#10457](https://github.com/microsoft/agent-framework/pull/10457)）：provider 不再初始化或關閉它，並忽略 `prompts_dir`、`auto_extract`、`processor_config`。
- 注入的 Azure AI Search client 優先於連線設定、由呼叫方關閉（[#10455](https://github.com/microsoft/agent-framework/pull/10455)）：`managed_client=True` 不再轉移所有權，並發出 deprecation 警告。
- hosting 系列（a2a、mcp、responses、telegram）預設收緊（[#10492](https://github.com/microsoft/agent-framework/pull/10492)）：
  - `responses_to_run()` 預設 allow-list 以外的選項要明確傳 `allowed_options`
  - workflow agent 改用 `WorkflowState`，不再用 `AgentState`
  - MCP 失敗改回固定文字的錯誤結果，不再透過 JSON-RPC error 帶出例外內容；Telegram 檔案解析只能回 `data:` URI 或不含憑證的 URL
- declarative 的外部迴圈 continuation 改成每個請求各存一份（[#10600](https://github.com/microsoft/agent-framework/pull/10600)）：舊版 checkpoint 中正在等外部輸入的 run 無法續跑，需重新啟動。
- Foundry embeddings 改走資源的 OpenAI 相容路徑（[#10493](https://github.com/microsoft/agent-framework/pull/10493)）：拿掉影像支援與舊的 serverless inference 主機，`text_client`、`image_client`、`image_model` 移除；影像或多模態 embedding 改用 `agent-framework-cohere` 的 `CohereEmbeddingClient`。

另外兩項沒標 BREAKING 但要留意：Redis 8 搭配注入的 client 時需設 `protocol=2`；OpenTelemetry SDK 1.46 以上要輸出 log，得另裝 `opentelemetry-instrumentation-logging`。

## 遷移指南

### 從 python-1.26.0 升級到 python-1.27.0

```bash
# Step 1: 更新依賴
pip install --upgrade "agent-framework==1.27.0"

# Step 2: 先處理等待外部輸入中的 declarative workflow run（升級後無法續跑）
```

```python
# Step 3: shell 工具改用完整路徑
# 舊寫法
tool = LocalShellTool(shell="bash", confine_workdir=False)
docker = DockerShellTool()
# 新寫法
tool = LocalShellTool(shell="/bin/bash", disable_workdir_reset_on_each_call=True)
docker = DockerShellTool(docker_binary="/usr/bin/docker")
```

注入 Cosmos memory 或 Azure AI Search client 的程式，升級後要自己負責建立與關閉：Cosmos 先用 `create_memory_store()` 或 `connect_cosmos()` 初始化再交給 provider；AI Search 在應用程式結束時自行關閉 client，或改傳連線設定讓框架自己建。

Monty 需要比 30 秒更長的執行時間，設 `resource_limits={"max_feed_duration_secs": <秒數>}`；傳 `resource_limits=None` 仍是 30 秒預設，要取消上限得明確寫 `{"max_feed_duration_secs": None}`。

## 與其他框架的對比觀察

同一天 LangGraph 1.3.0 只有一項 breaking（拿掉 Python 3.10），Pydantic AI v2.80.0 是以安全公告修補為主；MAF 則是一次標七個 BREAKING、每項附遷移說明。MAF 的發版節奏比較像企業 SDK：願意讓升級變痛，換取預設值安全，前提是使用者真的會讀 release notes。

## 今日收穫

之前看到 `confine_workdir` 這個名字，會以為 agent 的 shell 被關在工作目錄裡。#10487 寫明它只決定每次指令從哪個目錄開始，一條指令照樣能 `cd` 出去或用絕對路徑；改名就是因為舊名讓人誤以為有沙箱。真的要隔離，得用 `DockerShellTool`。

## 參考資料

- [Microsoft Agent Framework python-1.27.0 Release Notes](https://github.com/microsoft/agent-framework/releases/tag/python-1.27.0)
- [microsoft/agent-framework GitHub](https://github.com/microsoft/agent-framework)
- [python-1.26.0...python-1.27.0 完整變更](https://github.com/microsoft/agent-framework/compare/python-1.26.0...python-1.27.0)
- [PR #10318：shell 與 Docker 執行檔要求完整路徑](https://github.com/microsoft/agent-framework/pull/10318)
- [PR #10492：hosting 各端點預設值收緊](https://github.com/microsoft/agent-framework/pull/10492)
- [PR #10487：confine_workdir 改名為 disable_workdir_reset_on_each_call](https://github.com/microsoft/agent-framework/pull/10487)
- [PR #9879：保留 MCP 資訊流標籤](https://github.com/microsoft/agent-framework/pull/9879)
- [框架更新｜Microsoft Agent Framework python-1.25.0](/posts/daily/2026-11-09-framework-microsoft-agent-framework-python-1.25.0)
- [資安警報｜Microsoft Agent Framework 官方套件遭植入 .pth 啟動鉤子](/posts/daily/2026-11-19-security-microsoft-agent-framework-pypi-credential-stealer)
- [LangGraph 1.3.0 Release Notes](https://github.com/langchain-ai/langgraph/releases/tag/1.3.0)
- [Pydantic AI v2.80.0 Release Notes](https://github.com/pydantic/pydantic-ai/releases/tag/v2.80.0)
