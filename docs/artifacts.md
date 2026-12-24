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

產出物主要在代理的以下階段產生 **規劃模式** 並可在 Antigravity App、Antigravity Mobile 與 Antigravity CLI 上存取。

[Antigravity 應用程式應用程式](#tab-panel-285)[Antigravity Mobile行動裝置](#tab-panel-286)[Antigravity CLICLI](#tab-panel-287)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1)桌面應用程式具備視覺化側邊欄與審查窗格，專為顯示、組織與管理豐富的產出物而最佳化： **計畫、差異與媒體**：檢視互動式計畫、審查視覺化程式碼差異、在內建檢視器中閱讀 PDF，並直接在側邊面板播放音訊、影片與瀏覽器錄影（每個串流檔案上限 200 MB）。 **匯出為 PDF**：在已算繪的 Markdown 產出物上，開啟產出物標頭中的溢位選單並選擇 **匯出為 PDF** 以儲存或列印格式化的副本。 **互動式 HTML**：開啟代理建構的互動式小工具，例如使用 [`/generative_ui`](/docs/commands/generative-ui)，並在側邊面板中使用。按 Cmd + F （macOS）或 Ctrl + F （Windows 與 Linux）在檢視中搜尋，或選取文字以選擇 **留言** 或 **加入聊天**. **從磁碟重新整理**：按一下 **重新整理** 在產出物標頭中，以在外部編輯後重新載入最新內容。 Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-2)Antigravity Mobile 在 Android、iOS 與 iPadOS 上原生算繪交付成果，讓您隨時隨地驗證進度： **豐富的檢視器**：檢視 Markdown 計畫、語法醒目提示的程式碼區塊、LaTeX 數學式、輪播、互動式 HTML 嵌入、內嵌 PDF (Android 上為 Jetpack PDF；iOS 上為 PDFKit)、內嵌影片播放、可縮放圖片，以及 **檢視變更** 統一 diff——然後透過原生下列方式匯出 **儲存** 或 **分享**. **摺疊裝置、平板電腦、iPhone Duo 與 iPad 分割檢視**: 在展開的 Android 摺疊式裝置、Android 平板、展開的 iPhone Duo 與 iPad 上，於對話旁的持久右側檢視器中開啟產出物與程式碼差異。 **行內產出物留言與引用**：選取 Markdown 產出物中的段落以加入內嵌 **評論** (排入審查佇列或立即傳送)，或選取代理回覆中的文字並點選 **引用** 將該段落暫存於撰寫器上方。（如需內嵌 diff 行註解，請在桌面 Antigravity App 中開啟同步的對話。） Antigravity CLI[「Antigravity CLI」章節](#sr-tab-3)在終端機介面中，執行 `/artifacts` 以在鍵盤驅動的面板中瀏覽與審查產出物： **工作流程**：當代理產生或修改需要您核准的檔案時，通知會出現在終端機狀態列。 **標題大綱**：檢視 Markdown 產出物時，按 t 開啟標題大綱覆疊層，直接跳至某個章節。 **豐富的 Markdown 與圖表**：檢視器會算繪 Markdown 警示標註、將輪播區塊攤平為有標籤的投影片，並在支援 Kitty 圖形通訊協定的終端機（如 Kitty 與 Ghostty）中，將內嵌 Mermaid 圖表顯示為圖片。

## 互動式引導與意見回饋

「互動式引導與回饋」章節

意見回饋是產出物工作流程的核心機制。根據您的組態，代理會在中間里程碑暫停，並在執行前要求審查其計畫或程式碼編輯：

- **引導代理**：若產出物（例如實作計畫）與您的目標不一致，您可以在代理修改任何本地檔案前，提供行內文字意見回饋，將代理的思考引導至正確方向。
- **細緻控制**：此核准循環確保您保持主導地位，讓代理以高度自主運作，同時維持嚴格的人為介入驗證。

上一個
審查變更

下一步
實作計畫

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
