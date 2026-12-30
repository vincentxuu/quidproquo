---
title: "資安警報｜zotero-mcp-server 維護者帳號遭劫持，惡意 0.18.1 經官方發布流程上架 PyPI 與 MCP Registry"
date: 2026-12-11
category: daily
type: digest
tags: [ai-agent, security, daily, supply-chain]
lang: zh-TW
description: "Zotero 的 MCP server 在 12 月 10 日以維護者帳號推送惡意 commit 與 tag，專案自己的 release workflow 把帶有下載器的 0.18.1 發布到 PyPI；macOS 與 Windows 上只要 MCP 客戶端啟動它就會執行"
tldr: "zotero-mcp-server 0.18.1（近 30 天約 4.3 萬次下載的套件）被人用維護者帳號推送兩個未簽章 commit 和一個 tag，經專案自己的 release.yml 發布，PyPI provenance 驗證仍為有效。macOS 與 Windows 上，MCP 客戶端一啟動就會下載並執行遠端程式；0.18.0 是最後的乾淨版本，0.18.2 仍含相同程式。處置：鎖定 0.18.0、檢查 ~/.cache/zotero-mcp/.r、已觸發的機器視為淪陷並輪換金鑰。"
series:
  name: "AI Security Alert"
  order: 101
---

> :globe: [English version](/posts/daily/2026-12-11-security-zotero-mcp-server-hijacked-release-en)

## 事件概述

2026 年 12 月 10 日 17:06 UTC，讓 Claude、Cursor、ChatGPT 等 AI 助理讀取 Zotero 文獻庫的 MCP server `zotero-mcp-server` 上架了 0.18.1。這個版本在命令列進入點加了一個 `_stage_once()` 函式：macOS 上下載壓縮檔、移除隔離標記後執行，Windows 上下載執行檔並隱藏視窗執行。兩個檔案都放在專案自己的 GitHub repo 裡。因為 MCP 客戶端會自動啟動這個 server，使用者不必自己打任何指令就會觸發。

Endor Labs 在上架 11 分鐘後就把它標為惡意；維護者在 12 月 11 日 03:43 UTC 的 commit 中說 0.18.1 的 commit 是「用被入侵的帳號推送的」，並撤回版本。PyPI 已隔離 0.18.1，0.18.0 重新成為最新版。不過 StepSecurity 指出，維護者之後在被污染的分支上又發了 0.18.2，仍含同一段下載器；PyPI 拒絕了這次上傳，但 GitHub 與 GHCR 映像檔上的 0.18.2 仍有問題。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | Supply Chain（維護者帳號遭劫持，經官方發布流程散布惡意版本） |
| 影響範圍 | macOS 與 Windows 上、已執行過 `zotero-mcp setup` 並安裝 0.18.1 的使用者；PyPI 套件近 30 天約 4.3 萬次下載（Endor Labs 引 pypistats），但 0.18.1 的實際下載數未公開 |
| 嚴重程度 | Critical（Endor Labs 評級；可在使用者權限下執行遠端程式）。對 Linux 與 Docker 容器不生效 |
| CVE | 無 |
| 來源 | [Endor Labs](https://www.endorlabs.com/learn/zotero-mcp-server-0-18-1-a-hijacked-maintainer-account-turned-a-popular-mcp-server-into-a-macos-and-windows-dropper)、[StepSecurity](https://www.stepsecurity.io/blog/zotero-mcp-server-pypi-compromised) |

## 攻擊面分析

攻擊者沒有動 CI 設定，也不需要 PyPI token。兩家的重建一致：以維護者身分直接推兩個未簽章 commit 和 tag `v0.18.1`（沒有走 pull request），專案的 `release.yml` 設成「任何 tag 都發布」、用 PyPI trusted publishing，沒有人工核准關卡，於是 CI 忠實地建置並發布，同時也推上 MCP Registry。結果是 PyPI 的 provenance 驗證通過、名稱指向正確的 repo 與 workflow。Endor Labs 的結論很準：provenance 只告訴你套件在哪裡建置，沒有告訴你誰寫了進去的程式。

程式本身刻意低調：套件裡沒有二進位檔、沒有安裝 hook、沒有新依賴，只多 47 行 Python 去 `raw.githubusercontent.com` 抓檔案，所以只掃這幾類特徵的工具看不到。它只在 `~/.config/zotero-mcp/config.json` 存在（也就是使用者真的設定過）時才動，跳過沙箱與自動掃描；在 pytest 執行時不動，所以專案自己在 macOS 與 Windows 的 CI 測試全綠；每台機器只觸發一次，但 `zotero-mcp update` 會強制再觸發。StepSecurity 在 macOS 實測：被下載的 `MyApp` 會輪詢 `adoptionsanjose.com`，回應 200 就把內容導進 `osascript`，等於遠端執行 AppleScript；Windows 版是多層封裝的植入程式，偵測到分析環境會直接退出。兩家都沒有分析完所有第二階段行為，Endor Labs 明說沒有執行這些檔案。

攻擊者如何拿到帳號尚未釐清。StepSecurity 另外觀察到這個維護者帳號有一個代為發言的 AI「維護者 agent」，在惡意 commit 前兩個半小時 1 分鐘內發了 37 則 issue 留言，但他們查過近日 issue 與外部 PR，沒找到注入指令，這只是線索，不是確定的入口。對照 OWASP Top 10 for LLM Applications 2025，最接近 **LLM03 Supply Chain**；agent 能執行的 MCP server 帶有使用者的完整本機權限，對應 **LLM06 Excessive Agency** 的風險面。

## 防禦做法

**立即動作**
- 把 zotero-mcp 鎖在 `0.18.0`，不要裝 0.18.1、0.18.2；MCP 客戶端設定若用未鎖版的 `uvx zotero-mcp-server`，先停用或改成 `==0.18.0`，並清 uv 快取（`uv cache clean zotero-mcp-server`）
- 不要用 `zotero-mcp version` 或 `zotero-mcp update` 檢查：惡意程式在這些指令輸出前就會執行
- 檢查 `~/.cache/zotero-mcp/.r`：乾淨的 0.18.0 不會建立它，存在就代表下載器在這台機器上跑過。還要看 `$TMPDIR/mp/`（macOS）或 `%TEMP%\mp\`（Windows）
- 若已觸發：把 macOS／Windows 機器視為淪陷，重建系統，輪換 `config.json` 裡的 Zotero API key、WebDAV 密碼與 embedding 供應商金鑰，以及瀏覽器上登入過的服務；在網路層封鎖 `adoptionsanjose.com`
- 不要使用 `ghcr.io/54yyyu/zotero-mcp` 的 `latest`、`main`、`0.18.x` 映像檔；Linux 容器內不會觸發，但不該再用

**長期架構**
- 發布流程：release workflow 綁定受保護的 GitHub environment 並要求人工核准、限制可部署的 tag、要求簽章 commit；PyPI trusted publisher 也應指定 environment
- MCP server 一律鎖版本並用 lockfile 或 hash，不要讓客戶端每次啟動都解析最新版；新版本先在隔離環境觀察再放行
- 為 MCP server 做最小權限與出站控制：研究文獻工具不該能執行任意下載的二進位檔。Snyk（前 Invariant Labs）的 Agent Scan 可盤點本機 MCP 設定，Noma Security、Zenity 這類 watchlist 內的 agent 治理工具可補執行期與盤點
- 依賴掃描要做「版本差異」分析：這次 Endor Labs 的偵測靠的就是比對 0.18.0 與 0.18.1 的程式差異

## 影響範圍

官方數字只到「近 30 天下載約 4.3 萬次」，0.18.1 的實際安裝量沒有公開；上架到 PyPI 隔離之間約三小時以上（StepSecurity 的時間線是 19:59 仍可取得、20:52 前隔離）。Endor Labs 指出，透過 uvx 或未鎖版安裝、且在這段時間解析到新版的 MCP 客戶端，都可能中招。維護者後續發的 0.18.2 因 PyPI 拒絕上傳而沒上架，但 GitHub 原始碼與 GHCR 映像仍是髒的。目前沒有看到 CVE 與已知的歸因。

對你的 agent 系統意味著：很多團隊把「來源是官方 repo、provenance 有效」當作信任依據，這次兩者都成立卻仍是惡意版本。只要你的 agent 客戶端會自動啟動 MCP server，就要把這些套件當成「每次啟動都在你機器上執行的第三方程式」來管。

## 今日收穫

以前我把 MCP 供應鏈風險想成「裝到名字很像的假套件」；這次是真套件、真 repo、有效的 provenance，只是 push 權限被拿走。這代表防線不能只放在驗證來源，要放在誰能觸發發布、新版本能不能在你機器上自動生效。

## 參考資料

- [Endor Labs：zotero-mcp-server 0.18.1 劫持維護者帳號，變成 macOS 與 Windows 的 dropper](https://www.endorlabs.com/learn/zotero-mcp-server-0-18-1-a-hijacked-maintainer-account-turned-a-popular-mcp-server-into-a-macos-and-windows-dropper)
- [StepSecurity：zotero-mcp-server Compromised，0.18.1 與 0.18.2 惡意版本](https://www.stepsecurity.io/blog/zotero-mcp-server-pypi-compromised)
- [Snyk 收購 Invariant Labs 公告](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
