產出物
應用程式
Antigravity 應用程式
功能
產出物 Antigravity 應用程式功能
Antigravity 應用程式
Antigravity Mobile
Antigravity CLI
網頁
IDE 擴充功能
Antigravity IDE
適用於：
Antigravity 應用程式
Antigravity Mobile
Antigravity CLI
網頁
IDE 擴充功能
Antigravity IDE
# 產出物

「產出物」章節

An **產出物** 是代理為完成任務並向您傳達進度與思路而建立的結構化交付項目。產出物包含豐富的 Markdown 計畫（實作計畫）、程式碼差異、架構圖、圖片與瀏覽器錄影。

隨著代理變得更加自主並在更長時間內執行複雜任務，產出物實現了非同步協作。您無需同步仔細監控每個工具呼叫或步驟；只需在關鍵里程碑審查高層級交付物。

## 跨介面審查產出物

「跨介面審查產出物」章節

產出物主要產生於您與以下對象規劃工作時 [`/plan`](/docs/plan)，並可在 Antigravity App、Antigravity Mobile 與 Antigravity CLI 中存取。

[Antigravity 應用程式應用程式](#tab-panel-291)[Antigravity Mobile行動裝置](#tab-panel-292)[Antigravity CLICLI](#tab-panel-293)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1)桌面應用程式具備視覺化側邊欄與審查窗格，專為顯示、組織與管理豐富的產出物而最佳化： **計畫、差異與媒體**：檢視互動式計畫、審查視覺化程式碼差異、在內建檢視器中閱讀 PDF，並直接在側邊面板播放音訊、影片與瀏覽器錄影（每個串流檔案上限 200 MB）。 **匯出為 PDF**：在已算繪的 Markdown 產出物上，開啟產出物標頭中的溢位選單並選擇 **匯出為 PDF** 以儲存或列印格式化的副本。 **互動式 HTML**：開啟代理建構的互動式小工具，例如使用 [`/generative_ui`](/docs/commands/generative-ui)，並在側邊面板中使用。按 Cmd + F （macOS）或 Ctrl + F （Windows 與 Linux）在檢視中搜尋，或選取文字以選擇 **留言** 或 **加入聊天**. **從磁碟重新整理**：按一下 **重新整理** 在產出物標頭中，以在外部編輯後重新載入最新內容。 Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-2)Antigravity Mobile 在 Android、iOS 與 iPadOS 上原生算繪交付成果，讓您隨時隨地驗證進度： **豐富的檢視器**：檢視 Markdown 計畫、語法醒目提示的程式碼區塊、LaTeX 數學式、輪播、互動式 HTML 嵌入、內嵌 PDF (Android 上為 Jetpack PDF；iOS 上為 PDFKit)、內嵌影片播放、可縮放圖片，以及 **檢視變更** 統一 diff——然後透過原生下列方式匯出 **儲存** 或 **分享**. **摺疊裝置、平板電腦、iPhone Duo 與 iPad 分割檢視**: 在展開的 Android 摺疊式裝置、Android 平板、展開的 iPhone Duo 與 iPad 上，於對話旁的持久右側檢視器中開啟產出物與程式碼差異。 **行內產出物留言與引用**：選取 Markdown 產出物中的段落以加入內嵌 **評論** (排入審查佇列或立即傳送)，或選取代理回覆中的文字並點選 **引用** 將該段落暫存於撰寫器上方。（如需內嵌 diff 行註解，請在桌面 Antigravity App 中開啟同步的對話。） Antigravity CLI[「Antigravity CLI」章節](#sr-tab-3)在終端機介面中，TUI 將產出物檢閱分成兩個互動層： **產出物選取器** 覆疊層（具備核准狀態、內嵌預覽與可摺疊媒體抽屜的核對清單選單）與 **產出物詳細檢視器** （全螢幕檢視器，支援逐行留言、標題大綱與 Mermaid 圖表渲染）。開啟產出物選擇器（`/artifact`)[標題為「開啟產出物選擇器（/artifact）」的區段](#open-the-artifact-picker-artifact)當代理產生或修改需要核准的交付成果時，你的終端機狀態列會出現通知（`/artifact to review`）。執行 `/artifact` （或按下 Ctrl + R 在提示詞方塊中）開啟全螢幕 **產出物選取器**:`                                                                                                    10 artifacts · /artifact to review
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
>
──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
Action required (10 left)
› [ ] new release_notes.md   open  approve reject
  utils.py
  [ ] new performance_report.md
  api_client.py
  config_manager.py
  [ ] new user_guide.md
  run_tests.py
  data_processor.py
  [ ] new system_architecture.md
  [ ] new project_overview.md

Keyboard: ↑/↓ Navigate  y/n Approve/reject  shift+a Approve all  p Preview  esc Done`選擇器按鍵綁定[標題為「選擇器按鍵綁定」的區段](#picker-keybindings) 金鑰TUI 指令動作↑ / ↓`navigation.up` / `navigation.down`在產出物清單中上下移動選取項目。h / l`navigation.left` / `navigation.right`切換內嵌列動作之間的焦點（**開啟**, **核准**，與 **拒絕**; ← / → 也適用）。p`—`直接在所選列下方切換 12 行的內嵌檔案預覽。y / n`confirm.yes` / `confirm.no`核准 (`✓ approved`）或拒絕（`✗ rejected`）醒目提示的檔案。Shift + A / Shift + R`—`批次核准或批次拒絕所有待處理的可操作檔案。Enter`cli.enter`執行焦點動作（當以下情況時開啟詳細檢視器 `open` 已聚焦）。Esc`cli.escape`儲存檢閱決定、向代理提交核准或拒絕，並返回提示詞方塊。視覺資產（PNG、JPG、WebP、SVG、MP4 與 WebM）會出現在可摺疊的 **媒體** 抽屜。反白 **媒體** 並按下 Enter 以展開它，然後醒目提示某個項目並按下 Enter 以在您作業系統的原生檢視器中開啟它。在詳細檢視器中檢視、留言並呈現圖表[標題為「在詳細檢視器中檢視、留言並呈現圖表」的區段](#inspect-comment-and-render-diagrams-in-the-detail-viewer)選取 `open` （或按下 Enter 在反白檔案上）啟動 **產出物詳細檢視器**: **導覽**：使用下列方式捲動 `j`/`k` （或方向鍵），按下 `g` 以跳到最上方， Shift + G 以跳到最下方， `l` 以切換行號，並 t 以開啟 Markdown 標題大綱覆疊層。 **加入行註解**：將游標置於一行上，按下 `c` 以開啟內嵌留言編輯器，輸入您的意見，然後按下 Esc 以附加它（標示為 `💬`）。按下 `d` 在已註解的行上，刪除該註解。 **呈現豐富的 Markdown 與 Mermaid 圖表**：檢視器會呈現警示提示框、把輪播攤平為有標籤的投影片，並讓您按下 `m` 以在以下之間循環切換 Mermaid 圖表 **Kitty 圖形圖像** （在支援 Kitty 的終端機中，例如 Kitty 和 Ghostty；使用下列方式縮放 Ctrl + = 和 Ctrl + -), **ASCII 方框圖** （預設值），且 **原始程式碼**. 按下 Esc 以關閉詳細檢視器並返回挑選器。

## 互動式引導與意見回饋

「互動式引導與回饋」章節

意見回饋是產出物工作流程的核心機制。根據您的組態，代理會在中間里程碑暫停，並在執行前要求審查其計畫或程式碼編輯：

- **引導代理**：若產出物（例如實作計畫）與您的目標不一致，您可以在代理修改任何本地檔案前，提供行內文字意見回饋，將代理的思考引導至正確方向。
- **細緻控制**：此核准循環確保您保持主導地位，讓代理以高度自主運作，同時維持嚴格的人為介入驗證。

## 後續步驟

「後續步驟」章節

- **[實作計畫](/docs/implementation-plan)**：審查、留言並核准計畫產出物，並設定您的計畫審查政策。
- **[導覽](/docs/walkthrough)**：檢視工作結束驗證摘要、測試結果與內嵌視覺內容。
- **[視覺螢幕擷取畫面](/docs/screenshots)**：擷取瀏覽器螢幕截圖並加上註解，作為圖片產出物。
- **[審查變更](/docs/review-changes)**：檢視檔案差異、留下逐行留言，並在 App、Mobile 與 CLI 之間提交變更。
- **[管理對話](/docs/cli/conversations)**：繼續、分支並倒轉 Antigravity CLI 工作階段。

上一個
審查變更

下一步
實作計畫

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
