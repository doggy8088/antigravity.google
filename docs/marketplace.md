市集
應用程式
Antigravity 應用程式
功能
市集 Antigravity 應用程式功能
Antigravity 應用程式
Antigravity Mobile
Antigravity CLI
網頁
IDE 擴充功能
Antigravity IDE
適用於：
Antigravity 應用程式
應用程式
Antigravity Mobile
行動裝置
Antigravity CLI
CLI
網頁
IDE
# 市集

「市集」章節

Marketplace 讓您探索、安裝及管理精選的 Google 與合作夥伴 [外掛](/docs/plugins) 以可重複使用的…擴充你的代理 [技能](/docs/skills), [MCP 伺服器](/docs/mcp), [規則](/docs/rules), [生命週期掛鉤](/docs/hooks)，與 [子代理](/docs/subagents)。直接跳至 [外掛程式目錄](#browse-marketplace-plugins) 以下內容可直接在 Antigravity App 中開啟任何外掛程式，或複製其 CLI 安裝指令。

[Antigravity 應用程式應用程式](#tab-panel-405)[Antigravity Mobile行動裝置](#tab-panel-406)[Antigravity CLICLI](#tab-panel-407)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1)瀏覽並安裝外掛程式[「瀏覽並安裝外掛」章節](#browse-and-install-plugins)開啟 **外掛程式 > Marketplace** (標示為 **自訂項目** 在較早的 2.x 版本中）直接在 Antigravity App 中，或遵循以下步驟：[在 Antigravity 中開啟市集](antigravity://customizations/marketplaces)[瀏覽外掛程式目錄](#browse-marketplace-plugins)如要在 Antigravity App 中手動瀏覽並安裝 Marketplace 外掛程式：  在左側側欄中，點選 **外掛程式** 分頁（下方 **自動化**): ![Antigravity App 的左側邊欄，其中「外掛程式」在「新對話」與「自動化」下方被選取](/assets/image/docs/plugins/customization-tab.png)   按一下 **市集** 分頁以檢視可用的外掛： ![Antigravity App 中「外掛程式」頁面的 Marketplace 分頁，包含搜尋方塊、精選的 Notion 外掛程式（附「新增」與「詳細資料」按鈕），以及 Google Workspace 外掛程式](/assets/image/docs/plugins/marketplace-plugins.png)   按一下任何外掛程式卡片以檢視其詳細資訊與隨附功能： ![Antigravity 應用程式中的 Dart and Flutter 外掛程式詳細資料檢視，包含「Add」按鈕、入門提示詞、「Overview」、「Skills」、「MCP」、「Agents」與「Rules」分頁，以及此外掛程式的 README](/assets/image/docs/plugins/plugin-card.png)   按一下 **新增** 安裝此外掛程式。您也可以按一下 **+** 在外掛程式旁邊 的 **市集** 清單來安裝它，而無須開啟其詳細資訊。  設定外掛憑證（API 金鑰與 OAuth）[標題為「Configure plugin credentials (API keys and OAuth)」的章節](#configure-plugin-credentials-api-keys-and-oauth)有些外掛程式連線至需要先驗證才能執行其 MCP 工具的外部服務： **API 權杖與設定變數**: 如果外掛需要 API 金鑰、token 或工作區 URL，在以下位置將它開啟時 **外掛程式 > 已安裝** 開啟設定對話框，逐一提示輸入每個變數（並附上產生或查詢權杖的直接連結）。 **OAuth 登入**：若外掛程式使用 OAuth 2.0，Antigravity 會在外掛程式的工具連線時開啟你的瀏覽器以完成登入。等待驗證的外掛程式會顯示 **需要登入** 以下位置下的徽章 **外掛程式 > 已安裝**——開啟外掛程式的詳細資料頁面，以登入或管理已連接的帳戶。 管理已安裝的外掛[「管理已安裝的外掛」章節](#manage-installed-plugins)若要檢視、切換或解除安裝現有外掛：  在 **外掛程式** 頁面，按一下 **已安裝** 分頁： ![Antigravity App 中「外掛程式」頁面的「已安裝」分頁，包含五個已安裝的外掛程式，其中兩個標示為「需要登入」，位於「技能 & 規則」清單上方](/assets/image/docs/plugins/installed-plugins.png)   按一下 **⋮** 任一已安裝外掛程式旁的選單（或開啟外掛程式卡片）以啟用、停用或設定它。如果已停用的外掛程式需要設定——例如 MCP 設定變數或 [sidecar 權限檢閱](/docs/sidecars#review-and-enable-a-plugin)——Antigravity 會在啟用前提示您。   選取 **解除安裝** 從 **⋮** 選單（或在外掛程式詳細資訊頁面）中移除外掛程式。  您在 Antigravity 應用程式中安裝的任何外掛都會自動同步，並出現在 Antigravity CLI 的 **已安裝** 分頁。使用深層連結開啟外掛程式[標題為「使用深層連結開啟外掛程式」的章節](#open-plugins-with-deep-links)Antigravity App 負責處理 `antigravity://` 市集連結，讓您登入後一鍵開啟 目錄或特定外掛程式的詳細資訊頁面： **市集首頁**: `antigravity://customizations/marketplaces` **Google 外掛程式**: `antigravity://plugin/<plugin-name>` （或 `antigravity://customizations/marketplaces/antigravity-plugins-official/plugins/<plugin-name>`) **合作夥伴外掛程式**: `antigravity://customizations/marketplaces/antigravity-plugins-partners/plugins/<plugin-name>` （或 `antigravity://plugin/<plugin-name>?marketplace=antigravity-plugins-partners`) 如果連結指定的外掛程式 ID 在目錄中找不到，Antigravity 應用程式 會開啟 **市集** 瀏覽分頁。如果您發佈外掛程式並想 嵌入 **在 Antigravity 中開啟** 文件或 README 中的連結，請參閱 [分享外掛程式的深層連結](/docs/build-plugins#share-deep-links-to-your-plugin).Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-2)在 Android 與 iOS 上瀏覽並連接外掛程式[標題為「在 Android 與 iOS 上瀏覽並連接外掛程式」的章節](#browse-and-connect-plugins-on-android-and-ios)開啟 **設定 > 管理外掛程式** (Android) 或 **設定 > 外掛程式** (iOS 和 iPadOS) 內部 **Antigravity Mobile** 探索 Marketplace 整合——例如 **Google Workspace**, **GitHub**, **與 Google 攜手建置**, **Linear**, **Notion**，與 **Sentry**——並管理下列項目的連線 **遠端** (**遠端 外掛程式** / **遠端外掛程式**) 或任何已配對的遠端控制電腦：![Antigravity Mobile 外掛程式畫面，在 iOS 和 Android 上以深色模式顯示「瀏覽」和「已安裝」分頁，以及 Google Workspace 和 Build with Google 整合](/assets/image/docs/mobile-plugins-dec6.jpg) 開啟 **外掛程式** 檢視，選擇 **遠端** 或配對的 Remote Control 電腦（連線時），並在下列項目之間切換 **瀏覽** 和 **已安裝**. *(On **遠端**，OAuth Marketplace 外掛程式需要個人 Google 帳戶，且 **Google Cloud：Antigravity 應用程式** 需要 Google AI Pro 或 Google AI Ultra；請參閱 [Remote Agents 可用性](/docs/remote-agents#availability).)* 點按任何外掛程式以檢視其狀態（**已連接**, **已安裝**，或 **需要重新連接**)，啟用或停用它，或點選 **連結** 透過系統瀏覽器表單授權（Android 上的 Chrome Custom Tabs； `ASWebAuthenticationSession` 在 iOS 上）或在需要時使用 API 金鑰 / HTTP Basic 憑證。 使用以下方式直接從行動輸入框叫用已安裝的外掛程式技能 `/`. 開啟 **iOS 與 iPadOS**, `antigravity://plugin/<plugin-name>` （以及 `antigravity://plugins/<plugin-name>`）與 `antigravity://customizations/marketplaces/...` 連結也會直接開啟對應的 外掛程式詳細檢視（或退回至 **瀏覽** 若找不到該 ID）。如需本機外掛程式目錄與自訂 MCP 伺服器的詳細資訊，請使用 **Antigravity 應用程式** 或 **Antigravity CLI** 分頁。Antigravity CLI[「Antigravity CLI」章節](#sr-tab-3)在 CLI 中開啟外掛管理員[「在 CLI 中開啟外掛管理員」章節](#open-the-plugin-manager-in-the-cli)在 Antigravity CLI 中，使用以下方式開啟互動式外掛管理員 `/plugin` 斜線命令（或其別名 `/plugins`):`/plugin` Top Terminal Window Bar /plugin—Antigravity CLI Terminal TUI Viewport  Title Plugins Tabs Header  Search Input Line  Local Directory Install Row (Discover tab only)  + Install from local directory... Path: ./my-custom-plugin (press Enter or Esc) Plugin List Container  Populated dynamically via script  Toast Status Message  Bottom Keyboard Bar Keyboard:互動式 CLI 外掛程式管理員 — 按 Shift+←/→（或點選分頁）在「已安裝」與「探索」之間切換，↑/↓ 導覽，Enter 展開詳細資料，Space 切換啟用／停用，Ctrl+S 安裝或解除安裝。按下 Tab 在…之間切換 **已安裝** 分頁與 **探索** 分頁。探索分頁[「探索分頁」章節](#discover-tab)使用 **探索** 分頁以瀏覽市集目錄並安裝新外掛： **搜尋外掛程式**：開始輸入以搜尋並篩選特定外掛程式。 **從本機目錄安裝**：突顯 **從本機 目錄安裝** 並按下 Enter 提供本機檔案系統路徑以供外掛安裝。 **檢視外掛詳細資訊**：突顯外掛程式並按下 Enter 展開其詳細資料檢視。詳細資料檢視會顯示下列資訊：  描述 包含的元件（MCP 伺服器、技能、規則、代理等） 市集名稱 版本   **安裝或解除安裝**：按下 Ctrl + S 於 未安裝的外掛以安裝，或按下 Ctrl + S 於 已安裝的外掛以解除安裝。 下列範例顯示 **探索** 分頁，展開所選 外掛的詳細資訊：![CLI 外掛程式管理員的 Discover 分頁，列出 Marketplace 外掛程式及其說明，頂部有 Install from local directory 選項，且所選 flutter 外掛程式的詳細資訊已展開](/assets/image/docs/plugins/plugin-discover-tab.png)安裝後[「安裝後」章節](#after-installation)外掛安裝後，介面更新如下： **探索分頁**：綠色圓點（`●`）出現在外掛程式名稱旁，表示其安裝狀態。 **已安裝分頁**：外掛程式名稱出現在 **已安裝** 分頁清單。 已安裝分頁[「已安裝分頁」章節](#installed-tab)使用 **已安裝** 分頁以檢視與管理你已安裝的外掛： **搜尋已安裝的外掛程式**：開始輸入以篩選已安裝的外掛程式。 **啟用或停用**：按下 Space 在已安裝的外掛程式上，將其 在啟用與停用之間切換。若外掛程式宣告了必要的 MCP 憑證（`variables`），按下 Space 開啟互動式 提示，在啟用外掛程式前填入這些值。 **檢視外掛詳細資訊**：按下 Enter 於已安裝的外掛以 展開其詳細檢視。詳細檢視顯示以下資訊：  描述 技能（如適用） MCP 伺服器（如適用） 規則（如適用） 代理（如適用） 市集名稱 本機安裝路徑 版本   **解除安裝**：按下 Ctrl + S 於已安裝的外掛以 解除安裝。 鍵盤快速鍵[「鍵盤快速鍵」章節](#keyboard-shortcuts)外掛程式管理員中提供下列鍵盤捷徑： 金鑰Tab動作Tab兩者皆是在…之間切換 **已安裝** 分頁與 **探索** 分頁。Any key兩者皆是在使用中的分頁中搜尋並篩選外掛程式。Enter兩者皆是展開外掛詳細資料（或選取 **從本機目錄安裝** 於 **探索**).Ctrl + S兩者皆是安裝未安裝的外掛，或解除安裝已安裝的外掛。Space**已安裝**切換已安裝外掛的啟用或停用。內嵌 `/plugin` 指令[「內嵌 /plugin 指令」章節](#inline-plugin-commands)除了互動面板， `/plugin` 支援行內命令以 `install`, `uninstall`, `enable`, `disable`，與 `list` 直接從 提示詞安裝外掛，無需開啟外掛管理員 UI：  **從市集目錄或本機目錄安裝**：指定 `<plugin-name>@<marketplace-name>` 使用 `antigravity-plugins-official` 適用於 Google 外掛程式或 `antigravity-plugins-partners` 適用於合作夥伴外掛程式，或傳入 本機路徑： `/plugin install firebase@antigravity-plugins-official
/plugin install stripe@antigravity-plugins-partners
/plugin install <local-path>` 例如，執行 `/plugin install firebase@antigravity-plugins-official` 輸出： `Successfully installed plugin "firebase" from "antigravity-plugins-official".`   **內嵌管理與列出外掛**：執行以下指令： `/plugin uninstall <plugin-name>
/plugin enable <plugin-name>
/plugin disable <plugin-name>
/plugin list`  從您的 Shell 安裝（`agy plugin`)[「從 Shell 安裝（agy plugin）」章節](#install-from-your-shell-agy-plugin)在互動式 TUI 工作階段之外，您可以使用 從 shell 直接安裝與管理外掛 `agy plugin`: **從市集安裝**: 登入之後 `agy`，從以下位置安裝 Google 外掛程式 `antigravity-plugins-official` （或傳入裸 `<plugin-name>`， 預設為 `antigravity-plugins-official`） 與合作夥伴外掛程式，來自 `antigravity-plugins-partners`: `# Google plugins (bare name defaults to antigravity-plugins-official)
agy plugin install firebase
agy plugin install firebase@antigravity-plugins-official

# Partner plugins
agy plugin install stripe@antigravity-plugins-partners` 執行中 `agy plugin install firebase` 輸出： `Installed plugin "firebase" from antigravity-plugins-official`  **從 GitHub 連結安裝**：直接從 GitHub 儲存庫 URL 複製並暫存外掛程式： `agy plugin install https://github.com/<owner>/<repo>`  **從本機目錄安裝**：將本地外掛程式資料夾暫存至您的 設定檔： `agy plugin install </path/to/local/plugin>`  **列出已安裝的外掛**：執行 `agy plugin list` 取得已安裝外掛及其元件數量的 人類可讀摘要，或傳入 `--json` 輸出包含安裝路徑與元件名稱的 JSON 陣列： `agy plugin list
agy plugin list --json`  **啟用、停用或解除安裝外掛**: `agy plugin enable <plugin-name>
agy plugin disable <plugin-name>
agy plugin uninstall <plugin-name>`

---

## 瀏覽 Marketplace 外掛程式

標題為「瀏覽市集外掛程式」的章節

篩選精選的 Google (`antigravity-plugins-official`） 與合作夥伴 （`antigravity-plugins-partners`） 依發行者、書架或關鍵字篩選外掛程式。按一下 **在 Antigravity 中開啟** 於任何卡片以開啟其在 Antigravity App 中的詳細資訊頁面（如果尚未安裝應用程式，按鈕會提供直接下載連結）， 或點選 **複製 CLI** 複製其 `agy plugin install` 指令。

精選外掛程式
### Chrome DevTools

Google
與 Google 攜手建置
使用 Chrome DevTools 與 Puppeteer，在 Chrome 中實現可靠的自動化、深入除錯與效能分析

在 Antigravity 中開啟

指南

### Dart 與 Flutter

Google
與 Google 攜手建置
官方 Dart 與 Flutter 外掛程式，可安裝 Flutter/Dart Skills、Rules、自訂代理與 Dart MCP 伺服器，用於建立原生編譯、視覺效果出色的應用程式，適用於行動裝置、網頁、桌…

在 Antigravity 中開啟

指南

### Firebase

Google
與 Google 攜手建置
建立原型、建置 & 使用 Firebase 執行使用者喜愛的現代化應用程式'的後端、AI 與營運基礎架構。

在 Antigravity 中開啟

指南

### Gemini API

Google
與 Google 攜手建置
使用 Gemini Interactions API、Decisions API、Live API、Embeddings 與 File Search RAG、Genie 4 互動世界，以及 Gemini API CLI 建置應用程式與 shell 工作流程，包括文字、ima…

在 Antigravity 中開啟

指南

### Google 文件

Google
Google Workspace
閱讀、起草與編輯文件。

在 Antigravity 中開啟

### 科學總覽

Google
科學
Antigravity 科學應用重點，以及主要科學外掛程式概覽。

在 Antigravity 中開啟

指南

### Datadog

合作夥伴
開發人員工具
透過預先設定的 Datadog MCP 伺服器，直接在 Antigravity 中使用 Datadog。透過自然對話查詢日誌、指標、追蹤、資訊主頁等內容。

在 Antigravity 中開啟

文件

### Figma

合作夥伴
設計、創意 & 媒體
將 Figma 設計轉換為正式程式碼，透過 Code Connect 對應元件，並在 Antigravity 中建立或編輯 Figma 檔案。

在 Antigravity 中開啟

文件

### Linear

合作夥伴
生產力 & 專案管理
團隊與代理的產品開發系統。透過 Antigravity 管理 Linear 工作區中的議題、專案與文件。

在 Antigravity 中開啟

文件

### Notion

合作夥伴
生產力 & 專案管理
透過 Notion MCP 伺服器將 Antigravity 連接至您的 Notion 工作區，另附研究、文件、會議準備、規格、追蹤器與專案更新等技能。

在 Antigravity 中開啟

文件

### Stripe

合作夥伴
業務
接受付款並拓展你的業務。

在 Antigravity 中開啟

文件

### Vercel

合作夥伴
雲端代管 & 部署
使用 Next.js、AI SDK 與雲端服務相關技能，以及官方 Vercel MCP 伺服器，在 Vercel 上建置並部署網頁應用程式與 AI 代理。

在 Antigravity 中開啟

文件

Scoped card prototype cloned to hydrate deferred catalog entries and live /api/marketplace plugins
![]()合作夥伴[在 Antigravity 中開啟](antigravity://customizations/marketplaces/antigravity-plugins-official/plugins/plugin)[文件](/docs/build-with-google/)

沒有符合目前篩選條件的外掛程式。請清除搜尋內容或切回所有分類。

---

## 使用已安裝的外掛程式

標題為「Using installed plugins」的章節

外掛程式安裝並啟用後，其隨附功能會自動在您的工作區中提供：

| 元件 | 如何在您的工作流程中使用它 |
| --- | --- |
| **起始提示詞** | 在 Antigravity 應用程式中 (**外掛程式 > 已安裝**），開啟外掛程式的詳細檢視並點選任一 **建議的提示詞標籤** 立即開始引導式任務。 |
| **[技能](/docs/skills)** | 以自然語言要求工作——Antigravity 會透過漸進式揭露按需載入相關的外掛程式技能——或在對話中明確地以下列方式叫用技能： `/<skill-name>`. |
| **[MCP 伺服器](/docs/mcp)** | 要求代理查詢或操作已連線的服務（例如 Jira、Figma、Datadog、Stripe 或 Firebase）。隨附的 MCP 工具（命名空間為 `<plugin-name>_<server-name>`）在外掛程式啟用期間自動可用。 |
| **[自訂代理 & 子代理](/docs/subagents)** | 主代理會自動將專門任務（例如安全性審查或無障礙稽核）委派給隨附的子代理。您也可以透過 App 中的代理選擇器，直接將外掛程式的自訂代理作為主要工作階段代理來執行， `/agents` 在 CLI 中，或 `agy --agent <agent-name>` 從您的終端機（執行 `agy agents` 列出所有可用的代理）。 |
| **[規則](/docs/rules) & [掛鉤](/docs/hooks)** | 在外掛程式啟用期間於背景自動執行——強制執行程式設計慣例、SDK 標準，以及工具使用前或使用後的政策檢查，無需手動呼叫。 |

---

## 後續步驟

「後續步驟」章節

探索相關文件與指南：

- **[外掛程式](/docs/plugins)**: 了解如何設定、使用及管理 Antigravity App、Antigravity CLI 與 Antigravity IDE 中已安裝的外掛程式。
- **[建置外掛](/docs/build-plugins)**: 作者 `plugin.json` manifest、 打包技能、MCP 伺服器、自訂代理、規則與掛鉤，並在本機以 `agy plugin validate`.
- **[讓你的外掛上架市集](https://forms.gle/2EX5RFYPoJe1UgxR9)**: 填寫此意願表單，將您已驗證的外掛提交至 Antigravity Marketplace.
- **[與 Google 攜手建置](/docs/build-with-google)**：探索精選的 Google 外掛程式，適用於 Firebase、Android、Flutter、Chrome DevTools、BigQuery 等。
- **[CLI 參考資料](/docs/cli/reference)**：檢視 Antigravity CLI 中的所有斜線指令與 鍵盤快速鍵。

上一個
MCP Apps（互動式 UI）

下一步
外掛程式

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
