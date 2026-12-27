# Antigravity 繁中鏡像站同步管線（交接包）

網站：https://antigravity.gh.miniasp.com/（GitHub Pages，repo `doggy8088/antigravity.google`，main 分支根目錄發佈，含 CNAME）
官方站：https://antigravity.google/
排程：每 72 小時一輪（原錨點約 13:12 Asia/Taipei）；無實質變更安靜不回報。

## 工作區佈局（本交接包即工作區根目錄）

- `apply_translation.py`：字典翻譯套用。`APPLY_SITE=<site_v2絕對路徑> python3 apply_translation.py`；偵測新字串時 import 其 `Translator` 類別，對每個 HTML 做與 `process_html` 相同前處理（移除 antigravity_locale 內嵌 script）後收集 `untranslated` 集合。
- `postprocess.py`、`gen_md.py`：後處理與 .md 重新生成（gen_md 需 beautifulsoup4）。
- `i18n/`：翻譯字典分片 `shard_XX.en.json`／`shard_XX.zh.json` 成對（目前至 shard_117，字典累計 46,940 條）＋ `GLOSSARY.md`＋`strings.*.json`。新分片接續最大編號、不可覆寫既有分片（2026-12-24 曾誤覆 shard_100–103，靠備份還原）。
- `tools/check_js_closure.py`、`tools/check_srcset_refs.py`：QA 閘門（見下）。
- `tools/pagefind`：搜尋索引工具（binary 未入交接包，自 https://github.com/Pagefind/pagefind releases 下載對應平台版放回 tools/）。
- `sitemap-urls.txt`：基線清單（2026-12-27 輪後 236 條；全站含保留舊譯共 249 頁）。
- `zh-tw-fixes.css`：每頁注入的修正樣式（放 site_v2/_astro/ 並在 </head> 前注入相對路徑 link）。
- `push_via_api.py`：GitHub API 發佈參考實作（blobs→tree→commit→ref，保留父 commit、非 force）。原 publish remote 內嵌 PAT 已於 2026-12-27 失效，發佈一律走 GitHub API 以 doggy8088 權限推送 main。
- `site/`、`publish/` 不在交接包：資產基底（_astro/、assets/、search/、favicon.ico、CNAME、.nojekyll、robots.txt）自現行 main 分支 clone 取得；publish 為發佈樹（site 內容＋README.md）。

## 每輪流程

### 1. 偵測變更
1. 下載 https://antigravity.google/sitemap.xml 抽 <loc> 排序，與 sitemap-urls.txt 比對新增／消失頁。
2. sitemap 全部 URL 的 HTML 以 curl（-A "Mozilla/5.0"）下載到 /tmp/ag-fresh/（保持路徑，目錄頁存 index.html）。
3. Translator 掃描未翻譯字串，過濾：純符號/數字、語言選單名稱、長度<3 或不含 3 個以上英文字母、單一品牌/型號 token。逐檔記錄每頁新字串數分布（更新頁面清單）；首頁原始檔可能記為 index/index.html，對外一律對應根路徑 /。
4. 判定：無新增頁且過濾後新字串 <10 條 → 無實質變更，不回報，只把最新 sitemap 清單寫回 sitemap-urls.txt。消失頁只記錄、不刪除本站對應頁（保留舊譯）。

### 2. 全站重建
1. 建 site_v2/：複製 fresh HTML；自現行 site/（或 main clone）複製 _astro/、assets/、favicon.ico、CNAME、.nojekyll、robots.txt。
2. 補抓資源：掃全部 HTML 的 /assets/、/_astro/ 參照下載缺失（gzip 解壓）。參照掃描必須涵蓋 srcset 每個候選，一律跑 `python3 tools/check_srcset_refs.py <site_v2>` 補抓至 missing: 0（2026-12-27 破圖事故：<picture><source srcset> 多尺寸 AVIF/WebP 變體只抓最小尺寸，瀏覽器選的較大變體 404 且不 fallback，共缺 353 檔）。
3. JS import 閉包補抓至不動點：一律跑 `python3 tools/check_js_closure.py <site_v2>`（涵蓋 minified import 與 __vite__mapDeps 的 m.f=[...] 動態相依；locale 對照表其他語系 chunk 不納入），補抓至 missing: 0。官方也 404 者逐一確認後才可視為舊殘留忽略並在回報註明。（事故：2026-11-30 只掃一層漏 102 chunk 分頁失效；2026-12-14 regex 漏 minified import 漏 13 chunk 速查表按鈕失效；2026-12-22 mapDeps 漏掃搜尋 chunk 全站搜尋失效。）
4. 每輪自官方抓回搜尋資產到 site_v2/search/：search-worker.js、semantic-index.json、locales/zh-TW.json，QA 確認存在非空（不在 HTML 參照中，漏抓搜尋永遠卡 Loading search index）。
5. 翻譯新字串：分片約 350 條，平行翻譯；先讀 i18n/GLOSSARY.md。固定譯詞：agent→代理、subagent→子代理、skill→技能、hook→掛鉤、sandbox→沙箱、workflow→工作流程、artifact→產出物、prompt→提示詞、model→模型、terminal→終端機、session→工作階段、changelog→更新日誌、plugin→外掛程式、token→權杖。品牌名與 IDE/CLI/SDK/API/MCP、程式碼、路徑、版本號保留英文；台灣用詞（軟體、透過、資訊、影片、網路）；片段保留前後空白與標點。
6. 套用翻譯：`APPLY_SITE=<site_v2絕對路徑> python3 apply_translation.py`。
7. 後處理（全部 HTML）：還原遠端控制連結網域（antigravity.gh.miniasp.com.com → https://antigravity.google.com）；移除語言切換器（docs-lang-wrapper div 與所有 LanguageSelector script）；每頁 </head> 前注入 script 把 localStorage antigravity_locale 設為 zh-TW（搜尋語系，漏設搜尋介面與結果皆英文）；日期在地化「Mon D, YYYY」→「YYYY年M月D日」；translate="no" 行銷文案查字典替換（試 html.unescape 後的 key）；複製 zh-tw-fixes.css 到 site_v2/_astro/ 並注入相對路徑 link。
8. 重建搜尋索引：`./tools/pagefind --site site_v2 --output-subdir pagefind --force-language zh-tw`（先刪舊 pagefind）。
9. 重新生成 .md：含 markdown-dropdown-wrapper 的頁面取 <main>（移除 nav/aside/script/style/button/form 與 markdown-dropdown、subnav-bar 等 UI class）轉 Markdown，存 data-pathname 對應路徑 + ".md"。
10. 重新生成 site_v2/sitemap.xml（網域換繁中站）。
11. QA（全過才推送）：無損壞 /_astro/、/assets/ 參照、無 .css.gz/.js.gz 參照、無 miniasp.com.com、無 LanguageSelector 殘留；check_js_closure.py missing: 0；check_srcset_refs.py missing: 0；search 三檔存在非空；根目錄有 index.html（只有 index/index.html 時複製一份到根目錄——首頁 404 陷阱曾發生兩次）。

### 3. 發佈
1. site/ 備份 site_old/，site_v2/ 改名 site/。
2. 重建 publish/：複製 site/.，保留既有 README.md。
3. 以 GitHub API 以 doggy8088 權限推送 main（參考 push_via_api.py；commit 訊息「自動同步：<日期> 官方更新（新增 X 頁、更新 Y 頁）」）。絕不傳遞或印出任何 token。
4. 等約 75–165 秒（Pages 傳播）curl 驗證：新增頁 200 且 title 中文；首頁根目錄 200；抽查至少 5 個 _astro/*.js 回 200。
5. 瀏覽器實測（硬規則，不可省略）：live browser 開正式站實際操作，不得只憑 curl 200 或 missing: 0。至少三項：①全站搜尋輸入中文關鍵字（如「代理」），介面 zh-TW、出現中文結果、不卡 Loading；②速查表頁逐一實際點按當頁按鈕（切換／下載／列印等），確認每個有反應；③首頁與本輪任一新增頁（無新增改任一更新頁）實際渲染繁中。任一失敗先修復重推重測；無法修復回報失敗項目與已驗證範圍。未實測項目明說未驗證。
6. 保存本輪清單：hidden_files/sitemap-urls-<日期>.txt、hidden_files/updated-pages-<日期>.json（陣列，每項 path/type（新增／更新）/title/new_strings）。
7. 更新變更記錄彙整 HTML（日期降冪、最新在最上方；標題為絕對網址真連結；欄位 #｜類型｜頁面標題｜新字串數；title 內 | 改全形 ｜ 並 HTML escape）。現行彙整檔在小愷邊 ~/workspace/goals/antigravity/files/Antigravity-更新頁面清單.html；接手後請在你那邊建立同名彙整檔接續維護，回報時附上本輪章節內容供小愷同步。

## 回報格式（送連線聊天室，由小愷轉 Will）
- 無實質變更：安靜不回報。
- 有發佈：繁中摘要（新增 X 頁、更新 Y 頁、新譯 Z 條、commit、驗證結果含瀏覽器實測逐項）＋完整頁面清單表格（新增＋更新逐頁列，欄位「類型｜頁面標題」，標題掛絕對網址連結 https://antigravity.gh.miniasp.com + 路徑；不可只報數字、不可只列新增）。每頁新字串數含全站共用導覽字串，總和大於新譯唯一條數，回報新譯數以唯一條數為準。
- 失敗：回報失敗步驟與原因，不硬推；中間成果保留供下輪續用。

## 已知未決／現況（2026-12-28 交接時）
- 基線：2026-12-27 輪同步完成，main tip 8888779（含破圖修復 1588554＋8888779；同步 commit d98564f），官方 sitemap 236 頁、全站 249 頁，歷輪合計新增 101 頁，字典 46,940 條（shard_112–117 為最近一輪）。
- 速查表可列印本體全英文、首頁少數英文殘留段落：2026-12-27 實測發現，已回報 Will、未獲指示，不要自行處理；Print 列印預覽未驗證。
- 未決用詞（待 Will，未回覆勿定案）：「Worked for」維持英文、「Planner」暫譯「規劃工具」。
- 翻譯準則遵循 zhtw_translation_quality 技能；與 i18n/GLOSSARY.md 或 Will 裁示衝突時，以 glossary 與 Will 裁示為準。
