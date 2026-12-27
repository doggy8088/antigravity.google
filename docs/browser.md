瀏覽器使用
應用程式
Antigravity 應用程式
功能
瀏覽器使用 Antigravity App 功能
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
# 瀏覽器使用

標題為「瀏覽器使用方式」的章節

在 Google Antigravity 中，代理可以開啟網頁、與正在執行的應用程式互動、檢查主控台錯誤與失敗的網路請求、擷取螢幕畫面，並在完成工作前驗證視覺修正。

| 介面或模式 | 可用性 |
| --- | --- |
| **內建瀏覽器與瀏覽器代理** *(Antigravity App)* | 可在 macOS、Windows 與 Linux 上使用，無需為下列項目進行任何外部瀏覽器設定 **個人 Google 帳戶** (Free, Plus, Google AI Pro, Google AI Ultra), **Google Workspace pay-as-you-go** 和 **Gemini Team 方案** (`v2.40.0+`, 預設啟用, 除非由你的管理員關閉), **Gemini 企業版** (`v2.41.0+`、當 **瀏覽器存取** 由您的管理員啟用），以及未受管理的 **[Google Cloud pay-as-you-go](/docs/gemini-api)** 專案（`v2.41.0+`). 不適用於免費層或未受管理的 Google Workspace 帳戶 (沒有 Workspace 隨用隨付, Gemini Team, Gemini Enterprise, 或已連結的 Google Cloud 專案) 和 SSH 視窗. 如需雲端執行, 請參閱 [遠端代理](/docs/remote-agents#browser-use). |
| **Chrome DevTools 子代理** ([`/browser`](/docs/commands/browser)) | 可用於 **Antigravity CLI**, 在免費層或未受管理的 Google Workspace 帳戶和較舊的 **Antigravity 應用程式** 版本（除非你的管理員已停用），以及在以下位置的本機工作區中 **Antigravity IDE** 和 **Google Antigravity VS Code 擴充功能**. |
| **[Antigravity Mobile](/docs/mobile/workflows/)** *(Android, iOS, iPadOS)* | 點按 **即時觀看** 在執行中的 `browser` 卡片（雲端與 Remote Control）；點選 **取得控制權** / **交還** (Android) 或 **取得控制權** / **交還** (iOS/iPadOS) 在已配對的 [遠端控制](/docs/remote-control/?tab=mobile) 主機以進行互動或登入。 |

在 Antigravity App 中使用瀏覽器：請代理測試本機結帳頁面，觀察瀏覽器子代理在內建瀏覽器中開啟 localhost:5174/checkout 並重現計算錯誤，在程式碼修正後檢查審查差異，並確認更新後的總金額正確且主控台零錯誤。

[Antigravity 應用程式應用程式](#tab-panel-299)[Antigravity CLICLI](#tab-panel-300)[Antigravity IDE & 擴充功能IDE](#tab-panel-301)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1)啟動瀏覽器工作[標題為「啟動瀏覽器工作」的章節](#start-a-browser-task)當使用個人 Google 帳戶、Google Workspace 隨用隨付、Gemini Team 或 Gemini Enterprise 方案登入時（具備 **瀏覽器存取** 已啟用），或已連線的 Google Cloud 隨用隨付專案，您不需要 先設定 Chrome 或輸入斜線指令。在訊息方塊中描述您想要驗證、 測試或研究的事項，主要代理就會啟動一個 `browser` 子代理會自動在內建瀏覽器中執行：`Playtest Annual billing with promo code LAUNCH15 on http://localhost:5174/checkout, fix any bug you hit, and verify the updated total in the browser.`您也可以呼叫 [`/browser`](/docs/commands/browser) 明確指定，每當您 想將請求直接導向瀏覽器子代理時：`/browser Open http://localhost:3000, switch to a 390px mobile viewport, verify that the navigation drawer opens and closes cleanly, and report any console errors.`任務執行時，內建瀏覽器會保持開啟在對話旁的側邊面板中 ——例如，開啟 `https://antigravity.google` 即時驗證 主視覺版面配置、主要按鈕與導覽連結，同時在行內回報主控台 與網路檢查：![Antigravity App 在內建瀏覽器側邊面板中驗證 antigravity.google 即時狀態，旁邊是代理對話與 Gemini 4 Neon Medium 訊息框](/assets/image/docs/browser/browser-use-antigravity-site.webp)對於靜態文件文字即可回答的快速問題，代理會直接閱讀頁面， 無需開啟瀏覽器分頁。它會委派給 `browser` 子代理 適用於工作需要即時算繪、點擊或表單輸入、回應式版面 檢查、視覺螢幕截圖、主控台或網路檢查，或您已 登入的頁面。模型用量[標題為「模型用量」的章節](#model-usage)每個 `browser` 子代理會在各自隔離的內容視窗中執行，因此頁面 快照與螢幕截圖不會塞滿您的主要對話： **預設模型**：瀏覽器子代理執行時不會奪取對話方塊或其他分頁的鍵盤焦點。在代理控制的分頁內捲動或點選不會中止執行，而開啟自己的手動分頁也能正常運作。 **配額備援**：如果您的組織管理員停用 瀏覽器子代理， 觀看、並排瀏覽並接管[標題為「觀看、並行瀏覽與接手」的章節](#watch-browse-alongside-and-take-over)在 Antigravity App 中，內建瀏覽器位於 [側邊面板](/docs/side-panel) 就位於對話旁邊，讓您即時看到 每一次點擊、捲動與輸入： **分頁與游標指示器**：工作者會使用與您的對話相同的模型。若要為某個工作者或所有工作者使用不同的模型，請在提示詞中說明，例如「讓驗證者在與工作者不同的模型上執行。」您要求的模型必須是可以在模型選擇器中選擇的模型。您也可以稍後要求協調者將等待中的工作者移至另一個模型；該工作者會保留其對話，並在新模型上繼續執行。 **思考中…** 當子代理規劃下一步行動時）。 **不會搶走焦點**：以程式化方式在 Antigravity 上建置。 **前景分頁保護**：在內建瀏覽器中， 子代理會在隔離的工作者內透過結構化瀏覽器動作執行，沒有工作區／殼層工具，也不會任意評估頁面內 JavaScript， 且網路診斷會移除 Cookie， 執行平行瀏覽器分頁[標題為「執行平行瀏覽器分頁」的章節](#run-parallel-browser-tabs)對於多頁稽核、環境比較或大範圍文件掃描， 代理可以啟動多個 `browser` 子代理同時執行。每個子代理 在側邊面板中擁有各自的專屬分頁，無法瀏覽、檢查或 關閉其他子代理的分頁，也無法關閉您自行開啟的分頁。Antigravity App 中的平行瀏覽器子代理：三個瀏覽器子代理同時開啟「定價」、「文件」與「更新日誌」分頁，以發現配額不符之處，同時您可以在對話中輸入後續提示詞而不失去焦點。暫停、接手與登入[標題為「暫停、接手與登入」的章節](#pause-take-over-and-sign-in)**停止並接手：** 按一下紅色 **停止** 任何 代理控制分頁底部的按鈕，以停止該瀏覽器子代理並取得手動控制 （**瀏覽器：你已接手**）。停止主要對話也會停止其 作用中的瀏覽器子代理。**登入並繼續：** 內建瀏覽器會為每個 Antigravity 帳戶保留隔離且持久的 cookie 設定檔（與 Chrome 分開），讓網站工作階段 在重新啟動後仍保持登入。當任務遇到 Google 登入、第三方 OAuth/SSO（Microsoft、Apple、Okta、Auth0）、MFA、通行金鑰或 CAPTCHA 時： 讓代理在內建瀏覽器分頁中開啟登入頁面並暫停。 直接在該分頁中登入（或事先在任何內建瀏覽器分頁中登入）。 在聊天中回覆（例如， `Signed in, continue`) 讓瀏覽器子代理從已驗證的分頁繼續. 手動使用內建瀏覽器[標題為「手動使用內建瀏覽器」的章節](#use-the-built-in-browser-manually)你可以在個人 Google 帳戶、 Google Workspace 隨用隨付、Gemini Team 與 Gemini Enterprise 方案（具備 **瀏覽器存取** 已啟用），以及已連線的 Google Cloud 隨用隨付專案 以預覽本機伺服器、在程式碼旁閱讀文件，並將頁面內容 傳回給代理 *(沒有 Workspace 隨用隨付、Gemini Team、Gemini Enterprise 或已連結的 Google Cloud 專案的免費層或未受管理 Google Workspace 帳戶不含內建瀏覽器)*: **開啟頁面或分頁**:  點擊代理回覆或產出物中的連結，即可在內建 瀏覽器中開啟。 保留 Cmd （macOS）或 Ctrl (Windows 和 Linux) 在 點選連結時按住——或以中鍵點選——即可在 **背景** 內建 瀏覽器分頁。按住 Cmd + Shift （macOS）或 Ctrl + Shift (Windows 和 Linux) 在新 **前景** 分頁。 保留 Shift （或 Option 在 macOS／ Alt 在 Windows 與 Linux 上）並按一下連結，即可在您的系統 **預設外部瀏覽器**. 按下 Cmd + T （macOS）或 Ctrl + T （Windows 與 Linux），或點選 **新分頁** (**+**) 在側邊面板中， 並選擇 **瀏覽器** (或直接在以下位置輸入網址或搜尋查詢 **搜尋或 輸入網址**)。對於本機 HTTP 伺服器，請包含 `http://`, 例如 `http://localhost:3000`.   **工具列控制項**：使用 **返回**, **轉寄**，與 **重新載入** 以瀏覽； 點按網址列中的連線安全性圖示，查看 TLS 憑證 詳細資訊或選擇 **Cookie 與網站資料** > **清除 Cookie 與網站資料** 供該網站使用；開啟 **下載** 以檢視已下載的檔案；點按 **將 螢幕截圖加入對話** （相機圖示），將可見檢視區的 快照附加至您的提示詞；或按一下 **在外部瀏覽器中開啟**. **為選取的文字留言或引用**：敏感的 Google 資產，例如 **留言** 或 **引用**:  **留言** （或按下 C)：附加錨定在該段落的意見回饋，並隨您的下一則訊息傳送。 **引用** （或按下 Cmd + L 在 macOS／ Ctrl + L 在 Windows 與 Linux 上）：將選取的 段落與頁面 URL 插入您的訊息方塊。   **連線硬體裝置**：手動瀏覽期間，使用 WebUSB、 WebHID 或 Web Serial 的網站會在位址列下方顯示裝置選取器，讓您可以 選擇裝置並按一下 **連結**. 設定瀏覽器設定[標題為「設定瀏覽器設定」的章節](#configure-browser-settings)在 Antigravity App 中，開啟 **設定** > **瀏覽器** 以管理內建瀏覽器與瀏覽器子代理兩者：![Antigravity App 設定中的「瀏覽器」頁面，顯示內建瀏覽器的偏好設定，包括「連結開啟方式」、「下載位置」與「瀏覽記錄」，其上方為附有「瀏覽器操作規則」的「瀏覽器子代理」](/assets/image/docs/browser/browser-settings.png)內建瀏覽器[標題為「Built-in browser」的章節](#built-in-browser) **連結開啟方式**：點選代理回應中的網頁連結，即可在內建瀏覽器中開啟 ( **內建瀏覽器** (預設值) 或您的 **外部瀏覽器**. **下載位置**：Visual Studio 2022 (17.14 版或更新版本) 或 Visual Studio 2026，適用於 Windows 10 或 11。 **變更…**，或 **重設** 內建瀏覽器下載檔案的儲存資料夾（`~/Downloads` 預設啟用）。 **瀏覽資料**：為你登入的帳戶管理 Cookie 與清除內建瀏覽器資料：  按一下 **管理** 以開啟 **依網站列出的 Cookie**，依網域搜尋，並刪除 個別網站的 Cookie。刪除網站的 Cookie 通常會讓你 登出該網站。(其他網站資料，例如本機儲存空間、IndexedDB 與 快取，會透過以下方式清除 **清除**.) 按一下 **清除** 開啟 **清除瀏覽資料？** 對話框中，選取 **瀏覽紀錄** (造訪過的 URL 與網址列自動完成 建議)， **Cookie 與其他網站資料** (Cookie、網站儲存空間與 快取——這會讓你登出內建瀏覽器中的所有網站，並重新載入 開啟的分頁)，或兩者，然後點選 **清除**. 若要直接清除單一開啟頁面的 Cookie 與儲存空間，請按一下 該網站網址列中的安全性圖示，然後選取 **Cookie 與網站 資料** > **清除 Cookie 與網站資料**.   瀏覽器子代理[標題為「Browser subagent」的章節](#browser-subagent) **瀏覽器操作規則**：按一下 **編輯** 以開啟 **瀏覽器操作 權限**，現在會將登入連結縮排得與周圍文字一致，並以空白行將其隔開，不再為換行連結的結尾空白加上底線，並使用外掛程式的顯示名稱 **允許**, **詢問**，或 **拒絕** 規則，位於 **執行網址** (子代理可以開啟的網站) 以及 **下載檔案** (子代理可從中下載的網站)。如需瞭解比對規則與企業網域 限制，請參閱 [允許清單與拒絕清單](#allowlist-and-denylist). **瀏覽器 Javascript 執行政策** *(使用 Chrome DevTools MCP 時顯示)*：控制您正在執行的 本機 Google Chrome ( `/browser` 子代理會在執行前 先詢問 `evaluate_script` (**要求審查**，預設值)，無須詢問即可執行 (**一律繼續**)，或封鎖自訂頁面內指令碼 (**已停用**)。當 內建瀏覽器代理作用中時，不會使用任意頁面內 JavaScript 執行， 因此會隱藏此設定。 **組織控制項**：如果代理開始瀏覽時，您正在側邊 面板中閱讀某個分頁，新的瀏覽器子代理會在背景開啟自己的 分頁，而不會離開您正在查看的頁面。 **瀏覽器子代理** 區段會顯示通知，而非 這些控制項。 Antigravity CLI[「Antigravity CLI」章節](#sr-tab-2)連線至 Chrome 並執行 `/browser`[標題為「連接 Chrome 並執行 /browser」的章節](#connect-chrome-and-run-browser)在 Antigravity CLI 中， `browser` 子代理會透過 Chrome DevTools MCP 伺服器（啟動時搭配），在同一台電腦上驅動您本機的 Google Chrome （144 版或更新版本） `npx`):  請確認 [Node.js](https://nodejs.org/) (`npx` 在您的 `PATH`) 以及 Google Chrome (`v144+`) 已安裝在使用 `agy` 正在執行。   開啟 Google Chrome 並前往 `chrome://inspect/#remote-debugging`.   開啟 **允許這個瀏覽器執行個體進行遠端偵錯**.   在您的 `agy` 工作階段，執行 `/browser` 後方接著任務與明確的 完成檢查： `/browser Open http://localhost:3000/dashboard, verify that the analytics charts render, and report any console or failed network requests.`   當 Chrome 提示您允許遠端偵錯時，請按一下 **允許** 在 60 秒內。   執行 [`/agents`](/docs/cli/commands/agents) 或按下 Alt + J 以監控瀏覽器子代理或回應 網站權限提示，或按下 Ctrl + K 以核准來自您主要對話的 待處理請求。  Chrome 設定檔與工作階段錄影[標題為「Chrome 設定檔與工作階段錄製」的區段](#chrome-profile-and-session-recordings) **共用 Chrome 設定檔**: `/browser` 附加到你已在執行的 Google Chrome 執行個體，而非啟動另一個設定檔，因此它會共用你現有的 cookie 與登入狀態。每個 Chrome 執行個體一次只執行一個瀏覽器工作階段， 並只允許你希望子代理操作的網站（請參閱 [瀏覽器設定檔與 Cookie](#browser-profiles-and-cookies) 和 [允許清單與拒絕清單](#allowlist-and-denylist)). **DevTools 功能與錄影**：透過 Chrome DevTools MCP， 子代理支援效能追蹤、Lighthouse 稽核、堆積快照、 網路與 CPU 節流、自訂指令碼評估 (`evaluate_script`）， 螢幕截圖，以及與頁面互動時選用的 MP4 工作階段錄影。 完整指令參考與提示詞範例請參閱 [瀏覽器指令（`/browser`)](/docs/commands/browser) 指南。 Antigravity IDE & 擴充功能[「Antigravity IDE」章節 & 擴充功能」](#sr-tab-3)前置需求與設定[標題為「前置需求與設定」的章節](#prerequisites-and-setup)在 **Antigravity IDE** 和 **Google Antigravity VS Code 擴充功能**， 代理可以透過下列方式開啟、讀取並操作本機 Google Chrome 瀏覽器 [`/browser`](/docs/commands/browser) 以測試本機開發網站、閱讀 文件，並驗證視覺變更。一般語言提示詞不會 在 IDE 中自動啟動瀏覽器子代理——請輸入 `/browser` 後接你的 任務，在 Antigravity 面板中。子代理透過 Chrome DevTools MCP 伺服器操控你的本機 Google Chrome，該伺服器由 Antigravity IDE 以以下方式啟動 `npx`: 安裝 [Node.js](https://nodejs.org/) 以便 `npx` 可在您的 `PATH`. 在…上開啟 Google Chrome（144 以上版本） **同一台電腦** 作為你的 工作區，前往 `chrome://inspect/#remote-debugging`，並開啟 **允許 為此瀏覽器執行個體進行遠端偵錯** （請參閱 [設定 Chrome](/docs/commands/browser#set-up-chrome)). 執行 `/browser <task>` 在 Antigravity 面板中，然後按一下 **允許** 在 60 秒內，當 Chrome 詢問是否允許遠端偵錯時。 連接至 Chrome 後， `browser` 子代理可以瀏覽頁面、點按並 填寫表單、檢視主控台訊息與網路請求、執行效能 追蹤與 Lighthouse 稽核、擷取螢幕截圖，並可選擇錄製頁面 互動。由於 `/browser` 共用單一即時 Chrome 連線與您 目前的 Chrome 設定檔，請一次執行一個瀏覽器工作階段；請參閱 [瀏覽器設定檔與 Cookie](#browser-profiles-and-cookies).瀏覽器錄製[「瀏覽器錄影」章節](#browser-recordings)當 `/browser` 子代理與頁面互動——例如點按、輸入或 填寫表單——Antigravity IDE 可以將這些動作錄製成 WebM 影片。 錄製並非保證：僅開啟頁面或擷取螢幕截圖的工作階段 不會產生錄製，而與頁面互動的工作階段也可能不會 產生錄製。產生錄影時，會儲存為 `recording.webm` 在瀏覽器 子代理完成後，於子代理的產出物中，代理會讓你知道 它已可用。設定 IDE 瀏覽器設定[標題為「設定 IDE 瀏覽器設定」的區段](#configure-ide-browser-settings)如要控制子代理可以執行的操作，請按一下 **Antigravity** 在狀態列中，然後 選取 **開啟設定** > **瀏覽器** (或點選 **更多動作…** 在 Antigravity 面板標頭 > **開啟設定**，或執行 **Antigravity：開啟 設定** 從指令面板）： **啟用瀏覽器工具**：使用 **瀏覽器 Javascript 執行政策**：控制以 Chrome 為基礎的 `/browser` 子代理會請求審查（**要求審查**，預設），會自動執行 （**一律繼續**)，或封鎖自訂 JavaScript (`evaluate_script`）在 頁面中（**已停用**). **瀏覽器操作規則**：按一下 **編輯** 以設定開啟 URL 與下載檔案的允許與拒絕 網站；請參閱 [允許清單與拒絕清單](#allowlist-and-denylist).

---

## 瀏覽器設定檔與 Cookie

標題為「瀏覽器設定檔與 Cookie」的區段

瀏覽器子代理使用的瀏覽器設定檔取決於其執行位置：

- **Antigravity App 中的內建瀏覽器（符合資格的帳戶）**: 在個人 Google 帳戶、Google Workspace 隨用隨付、Gemini Team 與 Gemini Enterprise 方案上（具 **瀏覽器存取** 已啟用），以及已連接的 Google Cloud 依用量付費專案，瀏覽器子代理會在 App 內建的 側邊面板瀏覽器中執行，而非 Google Chrome。它會為每個 Antigravity 帳戶保留隔離且持久的 cookie 設定檔，與 Chrome 分開，並在分頁與 App 重新啟動之間 持續存在。在以下位置管理 cookie 或清除瀏覽資料 **設定** > **瀏覽器** > **內建瀏覽器** (**管理** 或 **清除** 旁邊 **瀏覽資料**），或從位址列 安全圖示清除單一網站（**Cookie 與網站資料** > **清除 Cookie 與網站資料**).
- **Google Chrome，搭配 [`/browser`](/docs/commands/browser) （Antigravity CLI、 Antigravity IDE、VS Code，以及 Antigravity App 中的免費層級或未受管理的 Google Workspace 帳戶 ）**：子代理不會建立獨立的 Chrome 設定檔。相反地，它會透過遠端偵錯連線到您電腦上已在執行的 Google Chrome，並與您平常的 Chrome 瀏覽共用相同的 Cookie 與 登入狀態。由於它能開啟您已登入的網站頁面，請只允許您希望它操作的網站，設定於 [允許清單與拒絕清單](#allowlist-and-denylist)。Antigravity IDE 不 包含內建瀏覽器。

---

## 權限與安全防護機制

標題為「權限與安全防護機制」的章節

瀏覽器子代理結合了你的 [權限預設](/docs/permissions) 具備 專用的網站、上傳、下載與頁面隔離保護：

| 防護機制 | 行為與規則 |
| --- | --- |
| **網站導覽（`execute_url`)** | 在 **要求審查** 和 **自動**、未核准的網站會在以下位置暫停 **允許在這個 URL 上執行動作？** (**是，僅允許這次**, **是，允許** *網域* **在這個對話中**，或 **是，一律允許** *網域*、含可編輯目標）。每個跨來源重新導向跳躍都會經過檢查。Loopback（`localhost`, `127.0.0.1`, `[::1]`) 依連接埠隔離 (輸入單獨的 `localhost` 於 **瀏覽器操作規則** 適用於所有連接埠），以及敏感的 Google 子網域（`mail.google.com`, `docs.google.com`, `drive.google.com`, `calendar.google.com`, `chat.google.com`, `console.cloud.google.com`) 一律需要明確的規則. |
| **檔案上傳** | 代理僅能選取任務暫存檔案（最多 20 個檔案、每個 50 MiB、總計 100 MiB），絕不能選取任意磁碟檔案。每次上傳都會在以下位置暫停 **允許上傳** *檔案* **至** *來源***?** (**是，僅允許這次**)—即使在 **Turbo**. |
| **檔案下載（`download_url`)** | 預先設定 **下載檔案** 於 **瀏覽器操作規則**。內建代理下載會在下列情況下暫停 **允許瀏覽器代理下載檔案？** (顯示檔名、來源、重新導向來源、MIME 類型和資料夾; `data:` 和 `blob:` 一律先詢問一次，即使在 **Turbo**). 已核准的檔案會儲存至 **下載位置** 搭配 **代理** 徽章（**在資料夾中顯示** 僅）。執行檔、指令碼與主動標記（`.exe`, `.dmg`, `.pkg`, `.msi`, `.bat`, `.cmd`, `.ps1`, `.sh`, `.dll`, `.so`, `.dylib`, `.html`, `.svg`, `.xml`, `.wasm`) 會遭到封鎖. |
| **Turbo 預設集** | 自動核准一般 `execute_url` 導覽與標準 HTTP(S) `download_url` 你的拒絕清單或管理員網域限制之外的下載。上傳， `data:`/`blob:` 下載、登入頁面、付款介面與封鎖的檔案類型仍會受到控管或封鎖。 |
| **常駐防護** | **已封鎖 & 遮罩介面**: 身分提供者（`accounts.google.com`, `myaccount.google.com`, Microsoft, Apple, Okta, Auth0) 和付款處理商 (Stripe, PayPal, Adyen, Braintree, Google Pay) 會被封鎖執行; 登入、付款和未核准的跨來源 iframe 會在螢幕截圖/快照中遮罩. **隔離的工作者**: 使用結構化動作，無工作區/shell 工具或任意頁面內 JS，並清除 cookie、 `Authorization` 標頭，以及記錄中的 OAuth/JWT 權杖。 **Hijack 區塊**：不支援全螢幕、指標/鍵盤鎖定、外部至`localhost`/LAN 重新導向，或雲端中繼資料/link-local 存取。 |

---

## 允許清單與拒絕清單

「允許清單與拒絕清單」章節

Antigravity 會在瀏覽器子代理開啟網站或從您尚未允許的網域下載檔案 之前先詢問。若要事先決定，請將規則加入 **瀏覽器操作規則**：允許子代理不經詢問即可開啟或 下載的網站，並拒絕它絕對不得使用的網站。

### 當子代理開啟網站或下載檔案時

標題為「子代理開啟網站或下載檔案時」的章節

當子代理嘗試在沒有規則的網站上開啟頁面時，Antigravity 會 提示 **允許在這個 URL 上執行動作？** 並要求您選擇 以下其中一項：

| 選項 | 其功能 |
| --- | --- |
| **是，僅允許這次** | 在子代理目前任務的剩餘期間允許該網站。 |
| **是，允許** *網域* **在這個對話中** | 在對話結束前允許該網站。 |
| **是，一律允許** *網域* | 將該網站的允許規則加入您的瀏覽器操作規則。 |
| **否** | 拒絕該要求。您可以告訴代理改做其他事。 |

當內建瀏覽器代理觸發檔案下載時，符合的 **允許 瀏覽器代理下載檔案嗎？** 提示會針對該網域提供每次執行、對話或 一律允許的選項（`data:` 和 `blob:` 下載一律會要求 一次性核准，且可執行或主動標記檔案類型會被 自動封鎖）。

### 編輯規則

標題為「編輯規則」的章節

若要開啟 **瀏覽器操作權限**:

- **Antigravity 應用程式**：前往 **設定** > **瀏覽器**，以及在 **瀏覽器 子代理** 區段，按一下 **編輯** 旁邊 **瀏覽器操作規則**.
- **Antigravity IDE 與 VS Code**：按一下 **Antigravity** 在狀態列中，然後 選取 **開啟設定** > **瀏覽器** (或執行 **Antigravity：開啟設定** 從指令面板），然後按一下 **編輯** 旁邊 **瀏覽器操作 規則**.

![Antigravity App 設定中的「瀏覽器操作權限」畫面，顯示附有「新增」按鈕的「執行網址」與「下載檔案」卡片](/assets/image/docs/browser/browser-actuation-permissions.png)

您可以設定兩個獨立的規則清單：

- **執行網址** (`execute_url`)：瀏覽器子代理獲准開啟並互動、須詢問，或遭拒絕的網站。
- **下載檔案** (`download_url`)：瀏覽器子代理可從中下載檔案的網站。

旁邊 **執行網址** 或 **下載檔案**，按一下 **新增**，選擇 **允許**, **詢問**，或 **拒絕**，並輸入例如以下的網站 `https://example.com` 或 `localhost:3000`。若要清除特定網站的 Cookie 與 儲存空間，請點選網址列中的連線安全性圖示，然後選取 **編輯** 或 **移除** 在它 旁邊。

### 規則的比對方式

標題為「規則的比對方式」的章節

- **網域與子網域**：獨立、可停駐的設定視窗， 會在重新啟動後保留其狀態。 `example.com` 也涵蓋 `docs.example.com` 以及兩者上的每個頁面。每次跨來源重新導向跳轉都會在代理與目的地互動之前 進行檢查。
- **拒絕優先**：A **拒絕** 規則優先於 **允許** 適用於 同一網站的規則，包括在 **Turbo** 權限預設集。
- **每連接埠 `localhost` 隔離**：與對話並排管理瀏覽器、檔案、 產出物與審查分頁。`localhost`, `127.0.0.1`, `[::1]`) 會依通訊埠比對——針對 `localhost:3000` 不 涵蓋 `localhost:8080`。如需 Chrome 設定與 DevTools 效能分析工具， 請參閱 `localhost` 在沒有連接埠的情況下，以比對上的所有連接埠 `localhost`.
- **敏感的 Google 子網域**：身分識別提供者頁面 ( `accounts.google.com`, `myaccount.google.com`, `mail.google.com`, `docs.google.com`, `drive.google.com`, `calendar.google.com`, `chat.google.com`, `colab.research.google.com`，與 `console.cloud.google.com`——一律需要各自明確的規則。針對 `google.com` 或 `cloud.google.com` 不涵蓋它們（且登入與付款 主機即使已加入，仍會遭到封鎖，代理無法操作）。
- **直接讀取 URL**：將目前工作階段中的修正轉換為規則與技能。 **網路存取規則** (`read_url`) in [權限](/docs/permissions).

### 機構設定的規則

標題為「機構設定的規則」的章節

如果您組織的管理員設定了瀏覽器子代理可使用的網域，子代理就無法開啟任何其他網站。 管理員設定的網域會顯示在 **機構允許的網域（唯讀）** 在瀏覽器 操作規則中，Antigravity 在開啟這些網站之前仍會先詢問，除非您新增 一條允許規則。如果您的管理員停用瀏覽器子代理， **瀏覽器子代理** 設定區段會顯示通知，而非 規則。

---

## 比較各介面的瀏覽器模式

標題為「比較各介面的瀏覽器模式」的章節

| 功能 | Antigravity App（內建瀏覽器、符合資格帳戶） | Antigravity CLI 與 App Chrome 備援（[`/browser`](/docs/commands/browser)) | Antigravity IDE 與 VS Code ([IDEs 分頁](/docs/browser/?tab=ide)) |
| --- | --- | --- | --- |
| **瀏覽器引擎與設定** | 內建側邊面板瀏覽器（無需設定外部瀏覽器或 Node.js） | 本機 Google Chrome（`v144+`) 使用 Chrome DevTools MCP (`npx` / Node.js；本機工作區) | 本機 Google Chrome（`v144+`) 使用 Chrome DevTools MCP (`npx` /automation 與 /schedule 的比較 |
| **如何開始** | 自然語言提示詞（自動叫用）或 `/browser <task>` | `/browser <task>` | `/browser <task>` |
| **平行瀏覽器子代理** | 是，各自在獨立的內建瀏覽器分頁中 | 每個執行個體僅允許一個使用中的 Chrome 偵錯連線 | 每個執行個體僅允許一個使用中的 Chrome 偵錯連線 |
| **Cookie 與登入設定檔** | 每個 Antigravity 帳戶皆有獨立的持續性設定檔，並支援暫停與接續登入交接 | 您執行中的 Google Chrome 設定檔 | 您執行中的 Google Chrome 設定檔 |
| **視覺播放與產出物** | 在側邊面板中即時觀看，搭配動畫游標與 **停止** 按鈕；請要求代理將螢幕截圖儲存為產出物 | 子代理步驟中的螢幕截圖與選用工作階段錄製（Antigravity CLI 中的 MP4） | 螢幕畫面與選用的 [WebM 瀏覽器錄影](/docs/browser/?tab=ide#browser-recordings) |
| **DevTools 效能分析 & Lighthouse** | 主控台錯誤，以及經過清理的失敗／近期網路請求 | 完整的 DevTools 效能追蹤、Lighthouse 稽核、堆積快照、網路／CPU 節流，以及 `evaluate_script` | 完整的 DevTools 效能追蹤、Lighthouse 稽核、主控台／網路記錄、節流，以及 `evaluate_script` (依 JS 政策) |

## 後續步驟

「後續步驟」章節

- [驗證與防護機制](/docs/learn/verification-and-guardrails)：了解 即時瀏覽器檢查如何融入分層代理驗證循環。
- [建置可遊玩的 3D 瀏覽器世界](/docs/learn/build-3d-browser-world)：請參閱 `/browser` 檢查即時 Three.js 應用程式中的燈光預設、主控台日誌與攝影機取景。
- [瀏覽器指令（`/browser`)](/docs/commands/browser)：在代理的協助下設定 持久的背景自動化。
- [代理權限](/docs/permissions)：瞭解子代理的運作方式，以及如何定義自己的子代理。 `read_url`, `execute_url`，與 `download_url` 一起運作。
- [App 面板與分割檢視](/docs/side-panel)：並排管理瀏覽器、檔案、產出物 與審查分頁以及您的對話。
- [螢幕截圖](/docs/screenshots)：查看 Antigravity 在何處尋找自訂項目，以及哪一個優先。

上一個
搜尋與指令面板

下一步
遠端控制

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
