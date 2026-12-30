---
title: "框架更新｜Google ADK for Java 2.0.0"
date: 2026-12-18
category: daily
type: digest
tags: [ai-agent, framework, daily, adk-java]
lang: zh-TW
description: "ADK for Java 2.0 加入圖狀工作流程：步驟順序寫在程式碼裡，模型只負責需要判斷的節點，同時收緊程式碼執行等預設的安全限制"
tldr: "Google ADK for Java 2.0.0 是新的 major 版本，核心是 Workflow：Agent、Java 函式、工具和巢狀流程都變成節點，路由、平行分支、重試與人工核准由程式碼決定。1.x 應用大多可直接跑，但程式碼執行沙箱、檔案 URI、YAML 設定路徑等預設更嚴格。"
series:
  name: "AI Framework Changelog"
  order: 91
---

> :globe: [English version](/posts/daily/2026-12-18-framework-adk-java-2.0.0-en)

## 版本資訊

| 項目 | 值 |
|---|---|
| 框架 | Google Agent Development Kit (ADK) for Java |
| 版本 | v2.0.0 |
| 前一版 | v1.16.0 |
| 發布日 | 2026-12-14（GitHub release；Google 官方部落格 2026-12-16 公告） |
| Release Notes | [v2.0.0](https://github.com/google/adk-java/releases/tag/v2.0.0) |
| GitHub | [google/adk-java](https://github.com/google/adk-java) |
| Stars | 今日未取得 |

## 這個版本為什麼重要

ADK 1.x 的做法偏向階層：用 sequential、parallel、loop 與動態委派，讓模型自己協調任務。2.0 多了一條路：把步驟順序固定在程式碼裡，模型只在需要判斷的節點出場。官方的理由是，企業 Java 後端常要求「模型不能跳過的政策檢查」、平行分支的同步、有上限的重試，以及可持久的人工核准點。

實作上，`BaseAgent` 現在繼承 `BaseNode`，`Workflow` 本身也是一個 Node。所以 LLM Agent、普通 Java 函式、工具、巢狀工作流程都能當節點接起來，而且 Workflow 走和 Agent 同一套 `App` 與 `Runner`，部署端程式碼不用換。Python 與 Kotlin 版的 ADK 已經是同一套圖狀模型，Java 版這次補齊。

## 重要變更

- **圖狀工作流程**：用 `Workflow.builder().edges(g -> g.fromStart().chain(...))` 連接 `LlmAgent`、`FunctionNodes.of(...)`、`ToolNodes.asNode(tool)` 與巢狀 Workflow → 圖結構和節點間傳遞的型別在建構時檢查，接錯型別會在建圖時失敗，不用等到上線。
- **路由、平行與迴圈**：節點可呼叫 `ctx.routes(...)`，用 `route(r -> r.on("billing").then(billing))` 對應分支；`ClassifierNode` 讓 LLM 之類的分類器決定路由；平行分支在 `JoinNode` 合流，邊也可以迴圈回去 → 「模型判斷、程式決定下一步」有了正式寫法。官方範例的客服分流用 0.7 的機率門檻判斷是否緊急。
- **Agent 執行模式**：`AgentMode` 有 `SINGLE_TURN`（回答一次）、`TASK`（處理委派任務直到呼叫 `finish_task`）、`CHAT`（與使用者對話）。沒設模式的 Agent 節點預設 `SINGLE_TURN`，有父層或子 Agent 時為 `CHAT`；`SINGLE_TURN` 的子 Agent 會自動以型別化工具的形式暴露給父層。
- **重試、逾時與人工輸入**：`NodeConfig` 可對任何節點（含 `LlmAgent`）設逾時與指數退避的 `RetryConfig`；`FunctionNodes.requestInput(...)` 讓節點暫停等人核准、拒絕或給修改意見，之後從該節點接續，進度由 session 事件重建。
- **可觀測性**：Dev UI 會畫出工作流程圖；OpenTelemetry 把 Workflow 記為 `invoke_workflow` span、節點為 `invoke_node`、每次模型呼叫為 `generate_content`。
- **周邊整合**：Anthropic Claude 支援更新（含 extended thinking blocks）、Spring AI 與 Spring Boot 雙向整合、Gemini context caching（`ContextCacheConfig`）、MCP 工具輸出的 opt-in `CallToolResultMapper`、跨回合可續跑的 A2A task。

## Breaking Changes

release notes 說明 breaking changes 僅限收緊的安全預設，並表示預期 1.x 使用者會升到 2.0：

- `ContainerCodeExecutor` 預設改為每次執行用全新的強化容器：無網路、唯讀 rootfs、64 MiB `/tmp`、512 MiB 記憶體、128 個 PID、60 秒逾時、丟掉所有 Linux capabilities。舊行為（共用且不受限的容器）要用 `setStrictSandbox(false)` 還原，只要網路則用 `setNetworkEnabled(true)`。
- YAML 的 `config_path` 現在拒絕絕對路徑、跳出父目錄的相對路徑，以及目標落在父目錄外的 symlink。
- Dev server 的 `adk.agents.confine-to-source-dir` 預設為 `true`；HTTP 客戶端不能再設定 `app:` 與 `user:` state，要改在 Agent、工具或 callback 程式碼裡設。
- 呼叫方與遠端 Agent 送來的檔案 URI 預設不再傳給模型，會換成文字佔位；session 自己儲存的 artifact 不受影響。信任的位置用 `FileUriPolicy.allowPrefixes(...)` 加入，`FileUriPolicy.allowStandardUris()` 可還原 `gs`、`http`、`https` 與 Gemini Files API 名稱的舊處理。
- 影響範圍：使用 root agent（非 Workflow）的應用，除非依賴上述預設，否則不需修改。自己把 session 存進資料庫的團隊，release notes 建議每個事件以 JSON 形式儲存，因為 Workflow 新增了 `Event.output()`、`Event.nodeInfo()`、`Event.isolationScope()`、`EventActions.route()` 等欄位。
- 1.x 分支只在有人針對特定 bug 提出要求時才合併修正。

## 遷移指南

### 從 1.x 升級到 2.0.0

```xml
<!-- Step 1: 更新依賴（需要 Java 17+） -->
<dependency>
  <groupId>com.google.adk</groupId>
  <artifactId>google-adk</artifactId>
  <version>2.0.0</version>
</dependency>
```

```java
// Step 2: 若原本依賴舊的寬鬆預設，明確還原
// 程式碼執行要網路
codeExecutor.setNetworkEnabled(true);
// 或回到共用、不受限的容器（不建議）
codeExecutor.setStrictSandbox(false);

// 允許特定來源的檔案 URI 進到模型
FileUriPolicy.allowPrefixes("gs://my-bucket/");

// Step 3（選用）：把根 Agent 換成 Workflow
App app = App.builder().name("my_app").rootNode(workflow).build();
```

Dev server 若要載入來源目錄外的編譯 Agent，把 `adk.agents.confine-to-source-dir` 設為 `false`。上面的類別與方法名稱出自 release notes 與官方部落格；`codeExecutor` 為示意變數名，實際請對照自己的程式碼。

## 與其他框架的對比觀察

Google 這次把 ADK 的 Python、Kotlin（2026-12-09 達 2.0）與 Java 三個語言版本收斂到同一套圖狀模型。對已經跑在 JVM 上的企業來說，要有確定性流程不必改用 Python 框架，這是主要差別。

## 今日收穫

之前以為「Agent 框架的 major 版本」多半在加更多自主性，這次 ADK for Java 2.0 反過來：它把順序、重試與人工核准從模型手上拿回程式碼，連預設的安全沙箱也一起收緊。對要上線的團隊來說，可預期性正在變成框架的賣點。

## 參考資料

- [ADK for Java v2.0.0 Release Notes](https://github.com/google/adk-java/releases/tag/v2.0.0)
- [google/adk-java GitHub](https://github.com/google/adk-java)
- [Announcing ADK for Java 2.0: Graph-Based Workflows for Production JVM Agents（Google Developers Blog）](https://developers.googleblog.com/announcing-adk-for-java-20-graph-based-workflows-for-production-jvm-agents/)
- [Google's ADK for Java 2.0 gives AI agents a flowchart to follow（PPC Land）](https://ppc.land/googles-adk-for-java-2-0-gives-ai-agents-a-flowchart-to-follow/)
- [google/adk-java releases Atom feed](https://github.com/google/adk-java/releases.atom)
- [框架更新｜Agno v3.3.4](/posts/daily/2026-12-15-framework-agno-v3.3.4)
