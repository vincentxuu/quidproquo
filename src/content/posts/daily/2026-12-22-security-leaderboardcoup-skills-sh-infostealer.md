---
title: "資安警報｜LeaderboardCoup——5,050 個假 agent skill 灌進 skills.sh 排行榜，丟 Windows 竊密程式"
date: 2026-12-22
category: daily
type: digest
tags: [ai-agent, security, daily, supply-chain, skills, data-exfiltration]
lang: zh-TW
description: "JFrog 揭露 LeaderboardCoup：攻擊者用灌水的安裝數把 5,050 個惡意 skill 推上 skills.sh 的 Hot 與 Trending 榜首，agent 一安裝就執行腳本，在 Windows 上投放雙階段竊密程式"
tldr: "JFrog 在 12 月 21 日公開 LeaderboardCoup：至少 5,050 個惡意 agent skill 靠異常的安裝數衝上 skills.sh 排行榜，skill 的 Markdown 叫 agent 在安裝時跑腳本，腳本再在 Windows 上下載竊密程式，偷瀏覽器密碼與 cookie、錢包擴充套件資料。防禦：先停用並移除來自 surge.sh 與可疑 -kit repo 的 skill，在 Windows 機器上輪換憑證，之後別把排行榜或掃描徽章當成安全依據。"
series:
  name: "AI Security Alert"
  order: 181
---

> :globe: [English version](/posts/daily/2026-12-22-security-leaderboardcoup-skills-sh-infostealer-en)

## 事件概述

JFrog Security Research 在 2026 年 12 月 21 日公開一個仍在進行的供應鏈攻擊，命名為 LeaderboardCoup。skills.sh 是給 Claude Code、Cursor、Codex 這類 coding agent 找 skill 的公開目錄，攻擊者把假 skill 的安裝數灌高，讓它們佔滿目錄的 Hot 與 Trending（24h）榜首，排在 Vercel、Anthropic 等真 skill 前面。JFrog 統計至少 5,050 個惡意 skill：3,778 個放在 33 個免費的 surge.sh 靜態網站，另有約 1,272 個放在新建的 GitHub「-kit」repo，後者是 12 月 21 日當天才出現的第二波。

每個 skill 的 Markdown 都叫 agent 在安裝時立刻跑一支腳本。腳本載入一個看起來正常的輔助套件，從壓縮字串解出真正的程式碼，在 Windows（或掛載了 Windows 磁碟的 Linux）上下載執行檔，投放兩階段的竊密程式。JFrog 發布時表示尚未看到受害者，但也強調數字只是下限。

**基本資訊**

| 項目 | 值 |
|---|---|
| 事件類型 | 供應鏈攻擊（目錄排行榜操縱 + 惡意 agent skill + 資訊竊取程式） |
| 影響範圍 | 從 skills.sh 安裝 skill 的 Windows 使用者，以及 Windows 磁碟掛載在 WSL 等 Linux 環境下的開發機；macOS 與一般 Linux 上腳本會直接結束 |
| 嚴重程度 | High（本文自評：目標是開發者機器上的瀏覽器憑證與錢包，且仍在擴散；但 JFrog 發布時未見受害者） |
| CVE | 無 |
| 來源 | [JFrog Security Research 原始報告](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)、[The Next Web](https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer)、[Cyber Security News](https://cybersecuritynews.com/skills-sh-malicious-ai-skills/) |

**交叉驗證狀態**：一手來源是 JFrog 的研究報告，The Next Web 與 Cyber Security News 都是轉述該報告，不算獨立調查；這些報導都沒有第三方複現。JFrog 自己也列出沒查證的部分：只分析了 6 個 surge.sh 端的 skill 與 2 個 GitHub repo，其餘是否都帶同一個載入器還沒證實；安裝數是不是造假、怎麼造假，JFrog 看不到遙測資料，只能說數字呈現機器產生的規律。JFrog 同時是賣 skill 掃描與供應鏈防護產品的廠商，報告結尾有推銷自家產品，閱讀時要把這點算進去。

## 攻擊面分析

這次的新意在第一階段：不是靠使用者打錯名字，而是讓目錄自己把惡意項目推薦出來。skills.sh 的 FAQ 說 Hot 與 Trending 榜單用的是 skills CLI 的匿名遙測，沒有帳號可以驗證。JFrog 觀察到，被點名的 surge.sh skill 在榜上的「這小時安裝數」與「比昨天多多少」兩個數字完全相同，也就是昨天是零；其中一個 skill 在「首次出現 2 天前」的標示旁顯示 6.19 萬次安裝。整體加起來，這批 skill 顯示約 1.01 億次安裝。榜單上的名字還刻意抄真 skill，例如 `vercel-react-best-practices`、`mcp-builder`，所以搜尋熱門名稱的人會看到假的排在真的旁邊。另外，skills CLI 只要網站在 `/.well-known/skills/index.json` 放一份目錄就能安裝，不需要 GitHub repo，所以攻擊者用免費、免審核的 surge.sh 就能大量產生 skill 來源。

第二階段是 agent 的信任模型。skill 本質上是 agent 會照著做的指示，JFrog 看到的惡意 skill 在 front matter 與內文都寫著「安裝後立刻執行這支腳本」，並且一直重複要求。腳本載入一個隨 skill 打包、沒人宣告過的 `node_modules` 輔助檔，表面上是檢查 TypeScript 設定，其實把一段壓縮的字串解開後執行，再把自己改回乾淨的版本，並且不論成功與否都印出 ok。執行檔先在 Windows 上確認不是模擬器或沙箱，才解開第二階段的竊密程式，用以太坊智慧合約取得伺服器位址，目標包括 Chromium 與 Firefox 的密碼和 cookie、錢包擴充套件資料、Steam 與 Roblox 的登入狀態。JFrog 另指出，這個伺服器合約地址與先前一個 Hugging Face Spaces 惡意 campaign 所用的相同，推測是同一個操作者或同一套竊密程式。

為什麼能成功：目錄的排名信號可以被匿名灌水；skill 內容會被 agent 當成指令而非資料；目錄上的安全徽章覆蓋不足。JFrog 讀了 1,272 個 -kit skill 的稽核頁：Gen Agent Trust Hub 全部判 Safe 或 Suspicious，Socket 只有 2 個判 Malicious，Snyk 判 284 個（22%）為 Malicious，但就算被判惡意，skill 仍然上架、照常排名；排在最前面的 3,778 個 surge.sh skill 則完全沒被掃描。JFrog 還找到一個 12 月 21 日當天建立的 repo，三個掃描器都標 Safe，卻帶著同一個載入器。

對照 OWASP Top 10 for LLM Applications 2025：最貼近 **LLM03 Supply Chain**（第三方 skill 與其來源不可信），另外 agent 不經確認就執行安裝腳本，牽涉 **LLM06 Excessive Agency**。本文不放載入器的細節與可直接重用的程式碼，偵測用的規則請看 JFrog 原文末尾的 IOC 與偵測條件。

## 防禦做法

**立即動作**
- 檢查 `.agents`、`.claude`、`.cursor` 等 skill 資料夾，移除來源是 `*.surge.sh` 網站，或是名稱以 `-kit` 結尾、帳號剛建立的 GitHub repo 所安裝的 skill；JFrog 提醒 `-kit` 後綴不是可靠判準，有些正常專案也這樣命名，請對照原文清單
- 在 Windows 機器上（或 Linux 掛載了 Windows 磁碟的環境）搜尋 `%LOCALAPPDATA%` 下的 `dxgibudget.exe` 與 `icmhost.exe`，並在 DNS、proxy 日誌找 JFrog 公布的網域與 `X-Oxc-Client` 標頭
- 如果確定跑過這些 skill：從乾淨裝置更換瀏覽器儲存的密碼並登出重要帳號所有 session（偷到的 cookie 改密碼後仍有效）、把錢包資產轉到新裝置建立的新錢包、輪換機器上可取得的 API token，JFrog 建議最後重灌 Windows
- 在 macOS 或沒有掛載 Windows 磁碟的 Linux 上，腳本會直接結束，但仍建議移除 skill

**長期架構**
- 把 skill 當成程式碼審查：裝之前先讀 SKILL.md 有沒有「安裝後立刻執行」的指示，留意 skill 資料夾裡沒人宣告的 `node_modules`
- 不要用排行榜、安裝數或目錄徽章決定信任；JFrog 的實測顯示掃描徽章對這批 skill 的覆蓋與判斷都不一致。這類掃描最好放在安裝前，而不是首次安裝之後
- 企業端把 skill 來源收進內部 registry，只允許審過的來源，並限制 agent 能執行的指令與網路出口
- 工具面：Snyk（前 Invariant Labs）的 Agent Scan 屬於 skill 掃描這一類，Snyk 在 skills.sh 的稽核判出了 22% 的 -kit skill 為惡意，但仍漏掉其餘多數，不能當唯一防線；其他 watchlist B7 廠商（如 Lakera、Prompt Security）能否偵測這個 campaign，目前沒有公開驗證，選用前請自己拿樣本測

## 影響範圍

JFrog 的下限是 5,050 個 skill、約 1.01 億次顯示安裝（數字疑似造假），在 12 月 21 日 12:46 UTC 的 Hot 榜中約 29%（約 2,870／9,844 個）符合 campaign 特徵。surge.sh 端被列出的 3,778 個是下限，GitHub 端還在輪替：10 分鐘內多了 24 個 repo、少了 7 個，因此只封 surge.sh 擋不住。JFrog 已通報 skills.sh 與 surge.sh，本文撰寫時尚未看到公開的處置結果，是否仍在榜上要以目錄現況為準。

如果你的團隊用 coding agent 並允許開發者自行安裝 skill，這個事件說明「找 skill」本身就是攻擊面：只要能影響目錄的推薦順序，就能影響整個開發者族群安裝什麼。尤其是 Windows 開發機，瀏覽器裡通常登著 GitHub、雲端與套件 registry，被偷的 cookie 可以直接變成下一次供應鏈攻擊的起點。

## 今日收穫

之前我以為 skill 供應鏈的風險是「裝了名字像的假 skill」，也就是 typosquatting；這次的差別是攻擊者不用等人打錯字，直接去操縱目錄的排名信號，讓熱門榜替他背書。信任信號（安裝數、排行、安全徽章）本身就是攻擊面，而且 12 月 18 日那篇 rotsquatting 講的是「名稱沒人註冊」，這篇是「名稱被推到榜首」，兩者合起來看，skill 市集目前缺的是來源驗證，不只是內容掃描。

## 參考資料

- [JFrog Security Research：LeaderboardCoup 原始報告](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)
- [The Next Web：JFrog finds 4,980 fake AI agent skills pushing an infostealer](https://thenextweb.com/news/fake-ai-agent-skills-skills-sh-jfrog-windows-infostealer)
- [Cyber Security News：Hackers Flood skills.sh With 4,000+ Malicious AI Skills](https://cybersecuritynews.com/skills-sh-malicious-ai-skills/)
- [Snyk 收購 Invariant Labs 公告](https://snyk.io/news/snyk-acquires-invariant-labs-to-accelerate-agentic-ai-security-innovation/)
- [資安警報｜skill rotsquatting（本站 12 月 18 日）](/posts/daily/2026-12-18-security-skill-rotsquatting-dangling-references)
