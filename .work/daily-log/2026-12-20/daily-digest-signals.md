# daily-digest-signals 2026-12-20

- 數量：17 則（查過了，48h 內合格的就這些；非工具降級造成）。
- toolDegradation：Groundlane 本身可用，但 web_search 實際走 keenable／you／serpapi（tavily、brave、exa、linkup、parallel 常回 unavailable）。第二層官方 blog 約 75 頁沒有逐頁讀完：只讀了 anthropic.com/news（JS 殼，抓不到列表）、openai.com/news、huggingface.co/blog，其餘改用廣域與區域搜尋＋一手頁面核實。屬覆蓋不足，下次需補。
- `pnpm install --frozen-lockfile` 後 competitor-feeds 才能跑（opencc-js 缺）；17/17 來源成功。
- source-dates：sig-012（OpenAI human-oversight）顯示 mismatch：腳本讀到的 2026-12-16 是頁面側欄的相關文章 `<time>`；openai.com/news 列表頁標 Dec 18，保留 12-18 verified。
- Federal Register PDF（sig-007）腳本 fetch-failed（非 HTML），日期以 effective date 12/18 與多家報導為準，標 unverified。
- 區域矩陣 8 組皆查過：東亞（南韓 AI 基本法修法、Meta Muse 南韓金融限制）、南亞／東南亞／中東／歐洲／大洋洲（無 48h 內合格新事件；印度 MeitY 傳喚 Meta、以色列法院、巴西急件案已在先前收錄）、非洲（KolaBit）、拉美（智利 AI 法案）。北美由廣域查詢覆蓋。
- 排除：Gemini agent 企業版（Google 12/9 已官宣）、Flapping Airplanes（10/21）、Databricks $4B（12/16，超過 48h）、Welch/Bennet AI Regulator Act（12/16）、Naver Bird（12/16）、WBD 七 agent 案例（12/17）、Muse Realtime Voice（12/17）、SmolSwarm（12/17）。
- 漏報候選（compare.md）37 條未逐條補入：Perplexity for Engineering 抓不到（browser challenge）、OpenAI Skydive 已收過；其餘多為媒體評論或非 agent 主題。
