# daily-digest-tool — 2026-12-09

本機補跑（雲端 routine 因用量上限未執行）。產出 AI Tool of the Day #103：Maiyulao CAD（daugf2527/maiyulao-cad，純 Rust DWG／DXF 引擎＋MCP server），中英雙版。

- 檔案：`src/content/posts/daily/2026-12-09-tool-maiyulao-cad.md`、`src/content/posts/daily/2026-12-09-tool-maiyulao-cad-en.md`
- 去重：12-05～12-08 已推 microindex-mcp、mcp-console、mcpfs、mcp-contract-ci，均非 CAD 類；Cloudflare CLI（cf）1.0 屬 watchlist 已知公司，排除。
- 圖解：1 張架構圖（Agent → maiyulao-cad mcp → 三種輸出），中英同座標；check:diagram-geometry、check:diagram-text、diagram-preview 皆 ✓。
- 未本機執行該工具的 binary（未知來源執行檔），文中已註明效能數字為作者自測、未實測。
- toolDegradation：無（Groundlane web_search／web_fetch 正常；GitHub 走 gh api；PyPI／npm 用公開 registry API 確認未上架）。
- research pool 未寫回：多支 routine 平行寫同一工作目錄，避免衝突，留待人工判斷是否補登。
- 全站 check:lang-parity 有 2 個 parity issue，來自其他 routine 的 `2026-12-09-framework-pydantic-ai-v2.80.0`（缺英文版），非本 routine 檔案。
