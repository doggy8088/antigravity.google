功能概覽
應用程式
Antigravity 應用程式
功能
功能概覽 Antigravity 應用程式功能
Antigravity 應用程式
Antigravity Mobile
Antigravity CLI
網頁
適用於：
Antigravity 應用程式
Antigravity Mobile
Antigravity CLI
網頁
# Antigravity 功能

標題為「Antigravity features」的章節

Antigravity App、Antigravity Mobile、Antigravity Web、Antigravity CLI 與 IDE 擴充功能執行於相同的代理框架上，因此核心功能可跨介面沿用。使用下方對應圖直接跳至功能領域，或瀏覽共用功能與介面專屬指南，適用於 [Antigravity 應用程式](#antigravity-app-features), [Antigravity Mobile](#antigravity-mobile-features), [Antigravity CLI](#antigravity-cli-features)，與 [IDE 擴充功能與 Antigravity IDE](#ide-extensions-and-antigravity-ide-features).

| 區段 | 你可以做什麼 | 重要指南 |
| --- | --- | --- |
| **與代理合作** | 組織多資料夾工作區、分支串、附加上下文、與代理對話、檢視筆記本、瀏覽面板與搜尋，並自動化瀏覽器。 | [專案](/docs/projects), [分叉對話](/docs/fork), [提及與引用](/docs/at-mentions), [語音模式](/docs/voice-mode), [App 面板與分割檢視](/docs/side-panel), [搜尋與指令面板](/docs/search), [瀏覽器](/docs/browser) |
| **遠端工作** | 從任何地方操作您的工作站、透過 OpenSSH 開啟遠端 Linux 主機，或執行自主雲端工作階段。 | [遠端控制](/docs/remote-control), [透過 SSH 連線](/docs/ssh), [遠端代理](/docs/remote-agents) |
| **延伸** | 用可組合成外掛程式的基礎元件自訂代理行為、連接外部 MCP 工具與互動式介面面板、瀏覽 Marketplace 套件、查看設定查詢優先順序，或打造您自己的外掛程式與 MCP 伺服器。 | [技能](/docs/skills), [子代理](/docs/subagents), [規則](/docs/rules), [生命週期掛鉤](/docs/hooks), [邊車](/docs/sidecars), [MCP 伺服器](/docs/mcp), [MCP Apps](/docs/mcp-apps), [市集](/docs/marketplace), [外掛程式](/docs/plugins), [設定路徑與優先順序](/docs/customization-discovery), [建置外掛](/docs/build-plugins), [建置 MCP 伺服器](/docs/build-mcp-servers) |
| **安全性與設定** | 控制 allow/ask/deny 規則、作業系統終端機沙箱、陌生存放庫的 Restricted Mode、各介面偏好設定與自訂主題。 | [權限](/docs/permissions), [終端機沙箱](/docs/sandbox), [工作區信任](/docs/workspace-trust), [設定](/docs/settings), [自訂主題 (`/theme`)](/docs/themes) |
| **檢閱與部署** | 檢視差異、檢閱實作計畫與導覽，並在 Cloud Run 上發佈即時全端網頁 App。 | [審查變更](/docs/review-changes), [產出物](/docs/artifacts), [部署並託管 App](/docs/apps) |
| **行動、CLI 與編輯器** | 為原生行動 App、終端機進階使用者量身打造的工作流程（`agy --hub`、Agent View、無頭模式）與程式碼編輯器。 | [Antigravity Mobile 工作流程](/docs/mobile/workflows), [瀏覽器網頁介面 (`--hub`)](/docs/cli/hub), [Agent View](/docs/cli/agent-view), [無頭模式](/docs/cli/headless), [編輯器代理側邊面板](/docs/ide/agent-side-panel) |

如需多代理、結構化工作流程與自訂指令——包括 [`/plan`](/docs/plan), [`/grill-me`](/docs/commands/grill-me), [`/goal`](/docs/commands/goal), [`/swarm`](/docs/swarm), [`/teamwork`](/docs/teamwork), [`/boost`](/docs/boost), [`/automation`](/docs/commands/automation), [`/theme`](/docs/themes)，與 [`/run-workflow`](/docs/dynamic-workflows)——請參閱 **[斜線指令](/docs/slash-commands)** 在「指令」分頁中。

## 跨介面的共用功能

標題為「跨介面的共用功能」的章節

當功能在應用程式、行動裝置與 CLI 上的運作方式不同時，在分頁中選擇你的介面。你的選擇適用於本頁的每個分頁，並會在文件間記住。

### 專案

「專案」章節

代理在以下環境中運作： **專案**, 定義代理可存取的資料夾，以及其使用的設定與權限.

[Antigravity 應用程式應用程式](#tab-panel-335)[Antigravity Mobile行動裝置](#tab-panel-336)[Antigravity CLICLI](#tab-panel-337)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1) **Worktree 支援**：專案原生支援 Git worktree，讓代理可在隔離的背景資料夾中運作。 **範圍化設定**: 設定具有範圍，您可以為每個專案設定不同的安全性設定。也就是說，受信任的專案可以採用較寬鬆的設定，不受信任的資料夾則可採用較嚴格的安全性設定。關於可用的預設，請參閱 [權限預設集](/docs/permissions#permission-presets). **範圍化權限**: 將權限授予附加到專案，以控制代理可存取的範圍。在對話中手動授予的權限可以保留，讓代理隨著時間學習受信任的動作. **多資料夾存取**：您可以設定專案在多個資料夾中工作，讓代理在同一對話中跨不同程式碼庫運作。 Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-2) **遠端專案與獨立執行**：選取 **遠端** 在撰寫器中，從已連線的 GitHub 存放庫建立專案（**從 GitHub 存放庫…**，在個人 Google 帳戶上)，啟動不含專案的獨立雲端執行 (**無專案**，或 **空專案** 在 Android 的專案選擇器中），或繼續現有的遠端專案。 **遠端控制存放庫、資料夾與工作樹**：連線至已配對的桌面、Googlebook 或 CLI 電腦，以挑選本機儲存庫與分支，選取 **從 GitHub 複製…** 或 **開啟資料夾…** （包括 **新增資料夾**)，或建立隔離的 Git 工作樹。 **繼承的專案設定**：在桌面 App 中設定的逐專案權限與多資料夾版面，會透過遠端控制自動套用，你也可以逐對話調整權限預設。 Antigravity CLI[「Antigravity CLI」章節](#sr-tab-3) **預設專案**: 對話會在以下環境中執行 `default-cli-project` 除非您使用以下參數啟動 CLI `--project=<project_id>` 或 `--new-project`. **已繼續的對話**: 當您以以下方式繼續對話時： `/resume` 或 `--conversation`, CLI 會使用該對話的專案. **分岔對話**：執行 [`/fork <project_id>`](/docs/fork?tab=cli) 在另一個專案中繼續目前對話的副本。

[深入了解專案](/docs/projects).

### 分叉對話

標題為「分叉對話」的章節

在 Antigravity App 或 Antigravity CLI 中，於最新回覆或較早的輪次分支既有對話 (`/fork`）探索替代實作方式，而不修改您的原始討論串。

[深入了解分支對話](/docs/fork).

### 預設安全

「預設安全」章節

依預設，代理在執行敏感操作前會先詢問，並將檔案存取範圍限制在你的專案資料夾內。詳細內容因介面而異：

[Antigravity 應用程式應用程式](#tab-panel-338)[Antigravity Mobile行動裝置](#tab-panel-339)[Antigravity CLICLI](#tab-panel-340)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-4)  **互動式核准**：依預設，指令會在隔離的 [終端機沙箱](/docs/sandbox) 無須提示，代理在沙箱外執行終端機命令之前會請求您的明確許可。在以下位置之下： **自動** 預設值，沙箱外的命令會自動接受評估，讓安全、可還原的命令繼續執行，而具風險或不可還原的動作則會請求您的核准。搭配 [先前的權限設定](/docs/permissions#previous-permission-settings)，代理在執行任何終端機指令前都會先詢問。   **有界存取**: 預設情況下，您的代理只能在專案所提供的資料夾內讀取與寫入。如果您放寬權限設定（例如選擇 **Turbo** 預設）下，代理可讀寫您整台電腦。   **工作區信任**：不熟悉的本機儲存庫會在受限模式下開啟，封鎖儲存庫定義的 MCP 伺服器、掛鉤、自訂代理、Python 工作流程、可執行外掛程式元件與工作區環境變數，直到您明確信任專案中的每個資料夾。  Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-5) **互動式核准卡片**：以清楚的範圍查看並核准終端機指令、檔案存取、工具呼叫和外部瀏覽器 URL——**允許** （或 **允許一次**), **允許用於這次對話**，或 **一律允許** (在保存規則前會明確確認)。 **私密鎖定畫面通知**：分開的 **需要你** 和 **Finished runs** 推播管道會在鎖定畫面上遮蔽敏感詳細資料，直到您解鎖裝置為止。 Antigravity CLI[「Antigravity CLI」章節](#sr-tab-6) **互動式核准**: 預設 `request-review` 權限會在代理寫入檔案、執行 Shell 命令或使用網頁工具之前先詢問，除非其中一條允許規則符合。在 [`auto` 模式](/docs/cli/modes)，CLI 會核准工作區檔案編輯、允許讀取工作區外的檔案，並在下列位置執行 shell 指令 [終端機沙箱](/docs/sandbox)，並評估沙箱外的指令，因此只有具風險或不可逆的動作會徵求您的核准。 **終端機沙箱**：The [終端機沙箱](/docs/sandbox) 預設為關閉。使用以下方式開啟： `enableTerminalSandbox` 於 `settings.json` 或 `--sandbox` 旗標。 `auto` 模式會自動將其開啟。 **工作區之外的檔案**: In `auto` 模式，代理可以不經提示讀取工作區資料夾之外的檔案（受你的 `ask` 和 `deny` 規則、受保護的設定檔與組織政策），並在工作區以外建立或編輯檔案前先行詢問。在其他模式中，代理會在讀取或編輯工作區以外的檔案前先行詢問，除非您開啟 `allowNonWorkspaceAccess`.

[深入了解權限](/docs/permissions), [終端機沙箱](/docs/sandbox)，與 [工作區信任](/docs/workspace-trust).

### Orchestrator

標題為「Orchestrator」的章節

選取 **Orchestrator** 在模型選取器中（或 `/model` 在 CLI 中）將較大的規劃模型與較快的執行模型結合，以獲得更高品質、更快周轉速度與更低的權杖用量：

- **運作方式**: 規劃器探索程式碼庫、撰寫計畫並審查進度，而執行器（**Gemini Helium** 預設，改用 **Gemini Hydrogen**) 執行搜尋、編輯、建置和測試 — 每當計畫需要修復時, 就將控制權交回規劃器.
- **自訂角色**: 在支援版本的本機工作階段中，設定預設 **協調器模型** 和 **執行器模型** 角色於 **設定** > **模型** > **Orchestrator 設定** (或輸入框 **Orchestrator** 子選單），位於 App 中，或位於 **Orchestrator** 列，位於 `/model` 於 CLI。
- **可用性**: 包含於 Google AI Ultra、Google AI Pro（付費方案，或具符合資格進階裝置的試用）、 [Gemini Team 方案](/docs/teams), [Google Workspace pay-as-you-go](/docs/workspace)，與 [Gemini 企業版](/docs/business/models#supported-models-in-gemini-enterprise).

[深入了解 Orchestrator](/docs/models#orchestrator).

### 子代理

標題為「Subagents」的章節

主代理可以將研究、建置或測試執行等工作委派給子代理。每個子代理都以全新的脈絡開始，在自己的對話中執行，與您的主對話平行進行。

[Antigravity 應用程式應用程式](#tab-panel-341)[Antigravity Mobile行動裝置](#tab-panel-342)[Antigravity CLICLI](#tab-panel-343)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-7)在側邊面板的 **總覽**, 開啟 **子代理** 並選取一個子代理以追蹤其對話。Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-8)從編輯器上方的狀態膠囊追蹤進行中的子代理，開啟 **子代理** 從對話溢位選單瀏覽 **使用中** 和 **上一個** 子代理，點按任何內嵌子代理卡，檢視其唯讀逐字稿，或點按 **停止** 從您的手機、摺疊裝置、平板或 iPad 中斷子代理。Antigravity CLI[「Antigravity CLI」章節](#sr-tab-9) **監控與核准**：開啟 `/agents` 面板，以監控子代理並核准其要求。 **前往核准**：按下 Alt + J 跳至下一個等待核准的子代理。 **就地核准**：按下 Ctrl + K 核准待處理的要求，無需離開主要對話。

[深入了解子代理](/docs/subagents).

### 動態工作流程

標題為「Dynamic Workflows」的章節

執行 `/run-workflow <task>` 讓代理撰寫一個簡短的 Python 指令碼，協調多個代理，例如每個變更檔案一位審查者，或測試後修正的管線。你核准該指令碼、即時追蹤其階段與代理，並可儲存指令碼以便日後再次執行。

[深入了解動態工作流程](/docs/dynamic-workflows).

### 瀏覽器子代理

標題為「Browser subagent」的章節

讓 `browser` 子代理會開啟頁面、點擊操作流程、檢查主控台與網路錯誤、擷取螢幕截圖，並在完成工作前驗證視覺修正：

[Antigravity 應用程式應用程式](#tab-panel-344)[Antigravity Mobile行動裝置](#tab-panel-345)[Antigravity CLICLI](#tab-panel-346)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-10) **內建瀏覽器自動化**: 以淺顯語言詢問或執行 [`/browser`](/docs/commands/browser) 直接在內建瀏覽器中啟動瀏覽器子代理——無須安裝或設定 Chrome（適用於個人 Google 帳戶、Google Workspace 隨用隨付、Gemini Team 與 Gemini Enterprise 方案，當 **瀏覽器存取** 已啟用，以及已連線的 Google Cloud 隨用隨付專案）。 **平行分頁與即時交接**：將瀏覽器螢幕截圖儲存為產出物，並 為代理留下區域註解。 `browser` 子代理會同時在隔離分頁中執行，具備動畫即時游標、零焦點搶奪，以及一鍵 **停止** 接管按鈕，以及暫停與恢復登入交接。 **Chrome DevTools 備援**: 在免費層級或未受管理的 Google Workspace 帳戶（未使用 Workspace 隨用隨付、Gemini Team，或 Gemini Enterprise）與較舊的 App 版本上，執行 [`/browser`](/docs/commands/browser) 以驅動您本機的 Google Chrome（`v144+`) 透過 Chrome DevTools MCP。 Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-11) **即時瀏覽器串流**：點選 **即時觀看** 在執行中的 `browser` 子代理卡，在 Remote Agents（僅供檢視）與配對的 Remote Control 桌面上即時觀看畫面。 **Remote Control 上的互動式接管**：點選 **取得控制權** / **交還** (Android) 或 **取得控制權** / **交還** (iOS 和 iPadOS) 以在你已配對工作站的瀏覽器上點選、捲動、導覽或登入，並在準備好時交還控制權。 Antigravity CLI[「Antigravity CLI」章節](#sr-tab-12) **可依需求透過 `/browser`**：執行 [`/browser`](/docs/commands/browser) 以驅動本機 Google Chrome（`v144+`) 透過 Chrome DevTools MCP，在隔離的子代理情境中。 **DevTools 效能分析與錄製**：擷取螢幕截圖、主控台與網路記錄、效能追蹤、Lighthouse 稽核，以及可選擇的 MP4 工作階段錄影。

[深入了解瀏覽器使用方式](/docs/browser).

### 產出物與檢視

標題為「產出物與檢閱」的區段

代理會產生結構化的交付成果——例如 [實作計畫](/docs/implementation-plan), [導覽](/docs/walkthrough), [視覺截圖](/docs/screenshots)、程式碼差異與互動式小工具——讓您在里程碑時審查並引導工作，而不必盯著每一次工具呼叫。

[深入了解產出物](/docs/artifacts) 和 [審查變更](/docs/review-changes).

### 斜線指令與多代理工作流程

標題為「斜線指令與多代理工作流程」的區段

類型 `/` 在 App 的訊息框、Antigravity Mobile 或 CLI 的提示詞方塊中，啟動結構化與多代理工作流程，包括 [`/plan`](/docs/plan), [`/grill-me`](/docs/commands/grill-me), [`/goal`](/docs/commands/goal), [`/swarm`](/docs/swarm), [`/teamwork`](/docs/teamwork), [`/boost`](/docs/boost), [`/run-workflow`](/docs/dynamic-workflows), [`/automation`](/docs/commands/automation)，與 [`/schedule`](/docs/commands/schedule)。某些指令適用於特定介面，且 `/boost` 和 `/teamwork` 需要付費方案。

[瀏覽所有斜線指令](/docs/slash-commands).

### 提及與引用

標題為「Mentions and quoting」的章節

將代理指向正確的上下文，讓它不必自行搜尋。

[Antigravity 應用程式應用程式](#tab-panel-347)[Antigravity Mobile行動裝置](#tab-panel-348)[Antigravity CLICLI](#tab-panel-349)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-13)類型 `@` 在訊息框中提及檔案、資料夾、規則與過去的對話，或在回覆、檔案、diff 或產出物中選取文字，然後點選 **引用** 將它加入您的下一則訊息。Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-14)選取代理回應中的任何段落並點按 **引用** 將其暫存於撰寫器上方，或輸入 `@` 在 Android 與 iOS 上，提及檔案、過去的對話與規則。Antigravity CLI[「Antigravity CLI」章節](#sr-tab-15)類型 `@` 在提示詞框中提及檔案與目錄，或讓您的提示詞以 `@` 以及子代理的名稱，即可傳送訊息給該子代理。

[深入了解提及與引用](/docs/at-mentions).

### 語音轉錄

「語音轉錄」章節

Antigravity 具備內建即時語音轉錄，讓您可以使用自然語音提示代理並留下回饋。

[Antigravity 應用程式應用程式](#tab-panel-350)[Antigravity Mobile行動裝置](#tab-panel-351)[Antigravity CLICLI](#tab-panel-352)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-16) **啟動或停止**: 按一下訊息框旁的麥克風按鈕開始錄音，再按一下即可停止。您也可以按下 Ctrl + M 開始錄製，再按一次即可停止。 **即時檢視**: 在您說話時，您的話語會即時轉錄到訊息框中. **對話感知**: Antigravity 會將您最近的對話與游標周圍的文字提供給語音辨識器，讓專案專屬術語更有可能正確辨識. **適用位置**: 在訊息方塊中使用語音來開始對話並傳送提示詞更新；在產出物評論中，則可對計畫、程式碼差異與交付成果留下精確的行內意見回饋。 **與代理交談**：若要與代理進行口頭雙向對話而非聽寫，請使用 [語音模式](/docs/voice-mode). Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-17) **內建輸入框聽寫**：在兩者的撰寫器中點選麥克風按鈕 **Android** 和 **iOS / iPadOS** 直接將提示詞口述輸入執行中。 **Android 快速擷取**：新增 **語音執行** Android 上的快速設定圖塊，可從任何地方啟動口述執行。 **雙向語音模式**：即時 Gemini Live 語音模式在行動裝置上不受支援。 Antigravity CLI[「Antigravity CLI」章節](#sr-tab-18) **與代理交談**：執行 `/voice live` 或按下 F6 開始 [語音模式](/docs/voice-mode)，與代理進行口頭雙向對話。 **開始聽寫**：執行 `/voice dictate` 或 `/record`，或按下 F5. 您的話語會出現在提示框中，您可以在傳送前編輯. **透過 SSH 聽寫**: 當 CLI 在遠端機器上執行時，請執行 `agy mic-serve` 在您的本機上，將麥克風串流傳送給它。 **可用性**: CLI 中的語音聽寫目前不適用於商務或企業版帳戶。 [深入了解 CLI 中的語音聽寫](/docs/cli/commands/voice).

### 遠端控制

「遠端控制」章節

遠端控制可讓您從任何網頁瀏覽器操控與監控跨多台機器的 Antigravity App 工作階段與 Antigravity CLI 執行個體：

- **從任何裝置工作**: 在您的工作站上啟動長時間執行的代理工作，然後透過手機或筆記型電腦監控進度或核准動作。
- **保留您的本機設定**: 代理能完整存取您工作站的檔案、工具鏈、憑證與 Git worktree，無需另設環境.
- **接收通知**：在任務完成或需要您的輸入時，接收瀏覽器推播通知。

若要開啟遠端控制：

[Antigravity 應用程式應用程式](#tab-panel-353)[Antigravity Mobile行動裝置](#tab-panel-354)[Antigravity CLICLI](#tab-panel-355)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-19)於 **設定**, 開啟 **環境** （於 **系統**) 並開啟 **啟用遠端控制**. 接著您可以輸入 **裝置名稱** 識別電腦並掃描 QR code，或按一下 **複製連結** (或點選 **配對新的裝置** 在支援的工作帳戶上）。Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-20)使用相同的 [符合資格的 Google 帳戶](/docs/mobile/overview/#eligibility)，以內建的 App 內 QR 掃描器掃描你的主機 QR 碼，或開啟 `/r/` 連結，或選擇任何線上的工作站（**已連接 · 直接** 或 **已連接 · 經中繼**) 從 **裝置** 表單，透過加密的 WebRTC 引導本機存放庫、分支與 Git worktree。Antigravity CLI[「Antigravity CLI」章節](#sr-tab-21) **目前工作階段**：執行 `/remote-control` 為使用中的終端機工作階段開啟 Remote Control，並 `/remote-control off` 將它關閉。 **新工作階段**: 使用下列方式啟動 CLI： `--remote-control` 旗標。 **常時開啟的機器**：執行 `agy remote-control start` 在背景保持一個無頭 CLI 執行個體可用。

[深入了解遠端控制](/docs/remote-control).

### 遠端代理

標題為「遠端代理」的章節

遠端代理會在隔離的 Google 代管遠端環境中執行您的代理工作階段與工具，因此即使本機處於睡眠或離線狀態，工作仍會繼續執行：

- **工作區與資源**：將專案連接至 GitHub 儲存庫、Google 雲端硬碟檔案與上傳檔案，並連接 [市集外掛程式](/docs/marketplace) 例如 GitHub、Google Workspace 應用程式與合作夥伴整合。
- **可重複的環境、憑證與技能**：透過以下項目設定設定指令碼 `/env-setup` (`.agents/environment.json` 或 **專案設定** > **環境**），儲存全域或依專案 **網路機密** 和 **環境變數**，並使用儲存庫規則（`AGENTS.md` / `GEMINI.md`), `.agents/skills`，並支援已上傳的個人技能。
- **原始碼控管、終端機、預覽、瀏覽器與自動化**：暫存、提交與推送 Git 變更、開啟互動式終端機、檢查即時應用程式與互動式 HTML 預覽、執行瀏覽器自動化、排程重複自動化，並協調平行 `/swarm` 團隊。
- **隨時隨地存取**：從 Antigravity App、Antigravity CLI 或任何桌機或行動瀏覽器開始並監控遠端對話，網址為 [antigravity.google.com](https://antigravity.google.com).
- **可用性**：適用於所有個人 Google 帳戶方案 (Free、Google AI Plus、Google AI Pro 與 Google AI Ultra)，以及符合資格的 [Gemini Team 方案](/docs/teams) 和 [Google Workspace pay-as-you-go](/docs/workspace#pay-as-you-go-eligibility) 當管理員啟用時（預設關閉；不適用於 **Gemini 企業版**)。雲端排程自動化需要 Google AI Pro、Google AI Ultra 或符合資格的工作方案。請見 [Remote Agents 可用性](/docs/remote-agents#availability) 以了解排除項目與最低用戶端版本。

如要開始遠端對話：

[Antigravity 應用程式應用程式](#tab-panel-356)[Antigravity Mobile行動裝置](#tab-panel-357)[Antigravity CLICLI](#tab-panel-358)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-22)在左側邊欄中，按一下旁邊的新增專案按鈕： **專案** 至建立遠端專案，或開啟 [antigravity.google.com](https://antigravity.google.com) 在任何瀏覽器中。Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-23)選取 **遠端** 於 **裝置** 任何項目上的表單 [符合資格的帳戶](/docs/mobile/overview/#eligibility)，挑選已連結的 GitHub 儲存庫與分支 (在個人 Google 帳戶上)——或啟動獨立的雲端執行——並以私人推播通知追蹤進度。Antigravity CLI[「Antigravity CLI」章節](#sr-tab-24)使用下列方式啟動 CLI `agy --remote-agent`。新增 `--project` 至開啟特定專案並執行 `/projects` 至建立專案並附加資源。

[深入了解遠端代理](/docs/remote-agents).

### 部署並託管 App

標題為「部署與代管應用程式」的章節

直接從下列位置建置、部署並託管即時全端網頁 App 至 Google Cloud Run [遠端代理](/docs/remote-agents) 跨越該 **Antigravity 應用程式** (**遠端** 模式），網路（[antigravity.google.com](https://antigravity.google.com)), [Antigravity Mobile](/docs/mobile/overview), 以及 Antigravity CLI (個人 Google 帳戶於 **Google AI Pro** 和 **Google AI Ultra** 方案）。最多可代管 **10 個免費即時應用程式** 在符合資格的 Google Cloud Starter Tier 專案上（或部署至任何標準計費 Google Cloud 專案），對應 `.cloud.run` 網域、連接 Cloud Firestore 與 Firebase Auth Google 登入，並從聊天管理即時部署（或該 **應用程式** sidecar，若可用）。

[深入了解部署與託管 App](/docs/apps).

### 技能、規則、主題與 MCP 伺服器

標題為「技能、規則、主題與 MCP 伺服器」的區段

擴充代理所知、其外觀，以及它可呼叫的外部工具：

- **[技能](/docs/skills)**: 給代理裝有指示的資料夾，每個資料夾都有 `SKILL.md` 檔案，代理在處理特定工作時會遵循它。
- **[規則](/docs/rules)**: 設定適用於每個對話的持久指令、程式設計標準與架構限制。
- **[設定路徑與優先順序](/docs/customization-discovery)**：檢查 Antigravity 在何處探索規則、技能、子代理、掛鉤、外掛程式與 MCP 伺服器，以及哪個範圍優先。
- **[自訂主題](/docs/themes)**：在 Antigravity App 中將自訂配色與桌布封裝為主題外掛程式，或在 Antigravity CLI 中使用下列方式匯入並撰寫 JSON 色彩配置 `/theme`.
- **[MCP 伺服器](/docs/mcp)**：透過 Model Context Protocol 將代理連接至本機開發工具、資料庫與遠端 API，或 [建置自訂 MCP 伺服器](/docs/build-mcp-servers).
- **[MCP Apps](/docs/mcp-apps)**：在 Antigravity App 中以互動式 HTML 檢視擴充 MCP 工具，同時在 Antigravity CLI 中以純文字 MCP 工具執行相同的工具。
- **[邊車](/docs/sidecars)**：在 Antigravity App 旁執行持續性背景指令碼與事件驅動輔助程式。

### JSON 掛鉤

「JSON 掛鉤」章節

JSON 掛鉤可讓您在 Antigravity 代理執行週期的關鍵階段執行自訂本機 Shell 指令碼。您可以在工具呼叫前、模型回應後或迴圈停止條件時攔截並控制代理行為——透過簡單的 JSON 檔案全域或依工作區設定。

[深入了解掛鉤](/docs/hooks).

### 外掛程式

「外掛」章節

外掛程式是具備命名空間的套件，可將技能、代理、規則、MCP 伺服器與掛鉤封裝為單一可部署單位。

[Antigravity 應用程式應用程式](#tab-panel-359)[Antigravity Mobile行動裝置](#tab-panel-360)[Antigravity CLICLI](#tab-panel-361)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-25)在左側邊欄中，點擊 **外掛程式**，然後開啟 **市集** 分頁，瀏覽並安裝外掛。您在應用程式中安裝的外掛也會出現在 CLI 中。Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-26)開啟 **設定 > 管理外掛程式** (Android) 或 **設定 > 外掛程式** (iOS 和 iPadOS) 以瀏覽和管理下列項目的外掛程式 **遠端** (**遠端外掛程式** / **遠端外掛程式**；OAuth Marketplace 外掛程式需要個人 Google 帳戶，且 **Google Cloud：Antigravity 應用程式** 需要 Google AI Pro 或 Google AI Ultra）或任何配對的 Remote Control 電腦，請查看 **已連接**, **已安裝**，與 **需要重新連接** 狀態、開啟或關閉已安裝的外掛程式，並在應用程式內完成 OAuth 或憑證登入。Antigravity CLI[「Antigravity CLI」章節](#sr-tab-27) **外掛程式管理員**：執行 `/plugin` 開啟外掛管理員，並按 Tab 在…之間切換 **已安裝** 和 **探索** 分頁。 **從您的 shell**：執行 `agy plugin install <plugin-name>` 安裝外掛，並使用 `agy plugin list`, `enable`, `disable`，與 `uninstall` 管理您的外掛。

[深入了解外掛程式](/docs/plugins), [Marketplace](/docs/marketplace)，與 [建置外掛程式](/docs/build-plugins).

## Antigravity 應用程式功能

「Antigravity App 功能」章節

這些功能是 Antigravity App 專屬的。

### 知識工作與介面版面配置

標題為「知識工作與介面版面配置」的章節

使用個人 Google 帳戶時，可在 **知識工作** 版面配置（著重於對話、文件、產出物與資料夾輸出）與 **軟體工程** 版面配置（包含 Git 工作樹、變更檢閱、終端機與子代理卡片），位於 **設定** > **一般** > **介面版面配置**。兩種介面版面共用相同的代理、模型、權限、技能、MCP 伺服器與外掛程式。

追蹤 [Knowledge Work 入門指南](/docs/learn/knowledge-work) 以取得第 1 天導覽，或參見 [介面版面配置設定](/docs/settings#interface-layout) 以取得完整的面板比較。

### 專案之外的對話

「專案之外的對話」章節

在任何專案之外開始快速的一次性對話。這些工作階段在本機暫存資料夾中執行。除了繼承全域權限外，它們有自己的設定與權限。

### 透過 SSH 連線

標題為「透過 SSH 連線」的章節

在專屬的以下位置開啟遠端 64 位元 Linux 電腦： **`(SSH: <host>)`** 視窗，透過 OpenSSH：

- **自動設定**：按一下 **建立新專案** (**+**）位於…旁邊 **專案** 並選取 **SSH 主機…**，或執行 **連線至 SSH 主機…** 從指令面板。Antigravity 會使用您的以下項目自動安裝遠端伺服器 `~/.ssh/config`，金鑰，以及 `ProxyJump` 主機。
- **遠端執行**：專案、Git 工作樹、代理、終端機、 [終端機沙箱](/docs/sandbox)，與 `~/.gemini/` 自訂設定在主機上執行。
- **持久性代理**：關閉視窗會中斷 SSH 連線，但執行中的代理仍保持運作，直到你重新連線或執行 **停止 SSH 伺服器…**.

[深入了解如何透過 SSH 連線](/docs/ssh).

### 搜尋與指令面板

標題為「Search and command palette」的章節

按下 Cmd + K （macOS）或 Ctrl + K （Windows 與 Linux）以依標題、專案與全文搜尋過去的對話，包括您的提示詞與代理的回應。同一個指令面板也能尋找專案中的檔案、執行應用程式指令，並在另一個專案中開始對話。

[深入了解搜尋與命令選擇區](/docs/search).

### 左側邊欄與對話導覽

標題為「左側邊欄與對話導覽」的章節

跨專案組織進行中的工作，並在長對話中快速移動：

- **左側欄**：依狀態將對話分組、支援釘選工作區與對話，並包含內嵌的 **外掛程式** 區段。開啟 **自訂側邊欄** 至設定 **自動釘選**、排序、活動篩選器，以及選用的徽章，例如 **Pull Requests**。若要重新排序已聚焦的側邊欄列，請按 Option + Shift + ↑ / ↓ 於 macOS 或 Alt + Shift + ↑ / ↓ 在 Windows 與 Linux 上。
- **對話導覽器**：在多輪對話中，導覽列會顯示帶有 AI 產生章節標題的回合群組，讓你在各章節之間跳轉。向下捲動時，按一下 **捲動至頂部** 即可返回討論串開頭。
- **僅還原對話**：還原至較早的回合時，可選擇僅還原對話記錄，同時保持工作區檔案編輯完整無缺。
- **提示詞深層連結**：使用 `antigravity://open?prompt=<text>`.

### App 面板與分割檢視

標題為「App 面板與分割檢視」的區段

在對話旁邊的側邊面板中，將產出物、檔案、差異、終端機、子代理對話和網頁以分頁開啟。The **總覽** 每個對話右上角的面板會列出該對話產生的變更、產出物、子代理、pull requests 與連結，讓你一鍵開啟其中任一項。將側邊面板最大化，即可全寬工作，底部有浮動的輸入框膠囊；或使用 **分割檢視** (**向右分割** 或 **向下分割**）並排處理兩個對話。

[深入了解 App 面板與分割檢視](/docs/side-panel).

### MCP Apps

標題為「MCP Apps」的章節

外掛程式與 MCP 伺服器可以使用開放式 MCP Apps 擴充功能 (SEP-1865)，將互動式 HTML 檢視附加至 MCP 工具。檢視會在聊天中以行內方式、在對話旁邊的側邊面板中、從左側邊欄以整頁方式，或做為特定副檔名的自訂檔案檢視器與編輯器呈現，同時在具有嚴格內容安全性政策的隔離 iframe 中執行。

[深入了解 MCP Apps](/docs/mcp-apps).

### 語音模式

標題為「語音模式」的章節

大聲與代理交談，並即時聽到它的回答。透過 Antigravity 中的語音模式（由 **Gemini Live**，按一下 **啟動語音模式** 在空白的訊息方塊中開始語音對話，您可以在其中執行以下操作：

- **指派並引導工作**：要求執行工作、在代理工作時補充細節或更正，或指示它停止。
- **以語音回答**：允許或拒絕權限提示，並回答代理的問題，無需點按。破壞性動作仍需在畫面上點按。
- **在您想要時聽取進度**：代理依預設會安靜工作。請要求它隨時向您報告，以及報告的頻率。

[深入了解語音模式](/docs/voice-mode).

### 自動化

標題為「Automations」的章節

[自動化 (`/automation`)](/docs/commands/automation) 讓你透過在 Antigravity App 與 Antigravity Web 中依重複排程向代理傳送訊息，提前規劃專案，即使你不在也一樣。從以下開啟它們 **自動化** 在左側邊欄中：

- **可重複**：設定基於時間的觸發器以定期啟動對話。
- **模型層級**: 每個自動化都會以您選擇的模型層級執行：Flash Lite、Flash（預設）或 Pro.
- **大約時間**: 執行會在接近排定時間時開始，而非在確切的分鐘。Antigravity 會將它們分散，最多達間隔的 10%，且不超過 15 分鐘。
- **依需求執行**: 立即使用下列方式執行自動化： **立即執行** 從其選單中，或選取 **使用提示詞建立** 讓代理引導您設定新的項目。

若要在單一對話內設定計時器或定期檢查，無論是在應用程式或 CLI 中，請使用 [`/schedule` 指令](/docs/commands/schedule).

### 內建瀏覽器

標題為「Built-in browser」的章節

使用內建瀏覽器在側邊欄中檢查您執行中的應用程式或閱讀文件，位置就在您的對話旁邊，並可將代理指向您在頁面上看到的確切內容。

![Antigravity 應用程式，左側對話中代理摘要了 Gemini 4 Argon 公告並附上連結；右側側邊面板中的內建瀏覽器顯示 antigravity.google 上的該篇部落格文章及其主圖](/assets/image/docs/browser/built-in-browser.png)

- **開啟頁面與連結**: 點選聊天中的任何連結即可在內建瀏覽器中開啟，或點選 **+** > **瀏覽器** 在側邊面板中（包括 `http://` 適用於本機 HTTP 伺服器，例如 `http://localhost:3000`).
- **瀏覽、擷取與管理 cookie**：使用 **返回**, **轉寄**, **重新載入**, **下載**, **將螢幕截圖加入對話**，或 **在外部瀏覽器中開啟** 在工具列中。在圖片上按右鍵以 **儲存圖片**，或按一下位址列安全圖示以檢查憑證並清除網站 Cookie。
- **分開的登入設定檔**: Cookie 與登入資訊依 Antigravity 帳戶儲存，與 Chrome 分開。在以下位置設定預設值與操作規則 **設定** > **瀏覽器**.

| 動作 | 快速鍵 |
| --- | --- |
| 在背景分頁中開啟連結 | Cmd + 按一下 (或按一下滑鼠中鍵)Ctrl + 按一下 (或按一下滑鼠中鍵) |
| 在前景分頁中開啟連結 | Cmd + Shift + 按一下Ctrl + Shift + 按一下 |
| 在外部瀏覽器中開啟連結 | Shift + 按一下 |
| 新的空白瀏覽器分頁 | Cmd + TCtrl + T |
| 在頁面中尋找 | Cmd + FCtrl + F |
| 評論 / 引用所選文字 | C / Cmd + LC / Ctrl + L |

在個人 Google 帳戶、Google Workspace 隨用隨付、Gemini Team 與 Gemini Enterprise 方案上（當 **瀏覽器存取** 由管理員啟用），以及已連線的 Google Cloud 隨用隨付專案，代理也可以直接跨單一或平行分頁驅動內建瀏覽器——請以白話提出要求或執行 [`/browser`](/docs/commands/browser). 免費層級或未受管理的 Google Workspace 帳戶（未使用 Workspace 隨用隨付、Gemini Team、Gemini Enterprise，或未連接 Google Cloud 專案）不包含內建瀏覽器，並連接 [`/browser`](/docs/commands/browser) 改用本機 Google Chrome。 [深入了解瀏覽器使用方式](/docs/browser).

### PDF 檢視器

標題為「PDF viewer」的章節

PDF 檔案會在側邊面板中開啟，讓您可以在對話旁閱讀規格或論文，並引導代理查看特定段落。若要從專案開啟 PDF，請在代理回應中點擊它，或點擊 **+** 在側邊面板中，選擇 **開啟檔案**，並搜尋該 PDF。網路上 PDF 的連結會在內建瀏覽器中開啟。

![在 Antigravity App 側邊面板中開啟的 Bookmarks API 指南 PDF，底部有工具列，提供頁面縮圖、頁面導覽、縮放與符合模式](/assets/image/docs/pdf/pdf-viewer.png)

- **導覽**: 使用 PDF 底部的工具列來顯示頁面縮圖、切換頁面、縮放，以及符合頁面或寬度。若要搜尋 PDF、下載它或複製其路徑，請使用 **更多動作** 頂部的選單。
- **留言或引用**: 選取文字並點擊 **留言** (C）或 **引用** (Cmd + L 於 macOS， Ctrl + L 在 Windows 與 Linux 上），與在網頁上相同。

### Jupyter 筆記本

標題為「Jupyter 筆記本」的章節

開啟 `.ipynb` 側邊面板中的檔案，可查看已算繪的 Markdown 儲存格、具語法反白與執行次數的程式碼儲存格，以及行內文字、圖片與錯誤輸出。請使用 **預覽** / **原始** 標頭中的切換按鈕，以檢查底層 JSON，或在儲存格上新增內嵌留言，向代理傳送意見回饋。

[深入了解 Jupyter 筆記本](/docs/jupyter-notebooks).

### 整合終端機

「整合式終端機」章節

在側邊面板開啟終端機：點擊 **+** 並選擇 **終端機**. 若要隨時顯示或隱藏終端機，請按下 Cmd + J （macOS）或 Ctrl + J （Windows 與 Linux）。

### 版本控制系統 (VCS) 面板

「版本控制系統（VCS）面板」章節

Antigravity App 提供 Git 原生的 **審查** 窗格，顯示您專案中的變更。從任何對話點選以下項目即可開啟： **審查** (） 在 **總覽** 面板，然後執行下列操作：

- **比較檢視**:  **未提交**：檢視所有已暫存與未暫存的工作樹變更。 **分支**: 檢閱目前分支上的所有變更。 **代理編輯**: 檢視代理在對話中修改過的檔案。
- **檔案動作**: 逐一對檔案暫存、取消暫存或捨棄未暫存的變更。
- **存放庫動作**:  **提交**: 建立本機提交；如果提交訊息留空，會自動產生. **修訂**: 將變更加入最新提交. **推送**：將分支提交傳送至遠端儲存庫。
- **意見回饋**: 在 diff 的行上留言，將意見回饋傳送給代理.

[深入了解如何審查變更](/docs/review-changes).

## Antigravity Mobile 功能

標題為「Antigravity Mobile 功能」的章節

這些功能是為原生 **Android 14+**, **iOS 26+**，與 **iPadOS 26+** 裝置。

### 即時代理儀表板與推播分類處理

標題為「即時代理儀表板與推播分流」的章節

直接開啟依以下方式分組的即時儀表板 **狀態** (**已釘選**, **未讀**, **執行中**, **閒置**）或 **專案** 附有標示的 **檢視選項** 選單（**需要你** 和 **已封存** 篩選條件）、裝置範圍設定（**所有裝置**, **遠端**，或已配對的工作站)，以及分開的 **需要你** 和 **Finished runs** 推播通知管道，會在鎖定畫面上遮蔽敏感程式碼。

### 自適應摺疊式、平板、iPhone Duo 與 iPad 分割檢視

標題為「自適應摺疊裝置、平板、iPhone Duo 與 iPad 分割檢視」的章節

在展開的 Android 摺疊裝置上（`600dp+`、例如 Pixel Fold）、Android 平板、展開的 iPhone Duo 與 iPad，Antigravity Mobile 會擴展為雙窗格檢視器，讓您在左側跟進進行中的回合，同時檢視統一的 **檢視變更** 右側的差異、互動式產出物預覽、內嵌 PDF 或 HTML 嵌入。

[Android](#tab-panel-362)[iOS 與 iPadOS](#tab-panel-363)Android[標題為「Android」的章節](#sr-tab-28)![Antigravity Mobile 在 Android 上並排運行，涵蓋 Pixel 11 Pro 與展開的 Pixel 11 Pro Fold，採雙窗格分割檢視](/assets/image/product/antigravity-mobile/form-factors-android.jpg)iOS 與 iPadOS[標題為「iOS 與 iPadOS」的章節](#sr-tab-29)![Antigravity Mobile 在 iOS 與 iPadOS 上並排運行，涵蓋 iPhone 18 Pro、展開的 iPhone Duo 與橫向 iPad Pro](/assets/image/product/antigravity-mobile/form-factors-ios.jpg)

### 即時瀏覽器串流與 `localhost` 預覽

標題為「即時瀏覽器串流與 localhost 預覽」的章節

觀看 `browser` 子代理在行動裝置內即時執行（具備互動式 **取得控制權** / **交還** 在配對的 Remote Control 桌面上）並點按 `http://localhost:<port>` 代理啟動的連結，以檢視隔離的應用程式內預覽。

### 原生 Android 與 iOS 整合

標題為「原生 Android 與 iOS 整合」的章節

- **Android**：內嵌通知 **回覆**，浮動 **Android Bubbles**, **新增執行** 和 **語音執行** 快速設定圖塊、啟動器捷徑、作業系統分享面板與 **詢問 Antigravity** 文字選取，以及內建的撰寫器語音聽寫。
- **iOS 與 iPadOS**：雙通道推播警示 (**需要你** 和 **Finished runs**) 具備鎖定畫面遮蔽、Universal Links (`/r/`, `/remote/`）與 `antigravity://` 深層連結、內建編輯器語音口述，以及內嵌 PDFKit 與影片檢視器。

[探索 Antigravity Mobile 總覽](/docs/mobile/overview) 和 [行動工作流程與 UI](/docs/mobile/workflows).

## Antigravity CLI 功能

「Antigravity CLI 功能」章節

這些功能是 Antigravity CLI 專屬的。

### 終端機 UI、工作流程與指令

標題為「終端機 UI、工作流程與指令」的區段

執行 `agy` 在互動式終端機 UI 中與代理協作。除了共用的斜線指令之外，CLI 還有管理您工作階段的指令，例如 `/resume`, `/rewind`, `/model`, `/context`, `/tasks`，與 `/usage`.

- **工作流程指南**：遵循 [CLI 最佳實務](/docs/cli/best-practices), [提示與互動](/docs/cli/prompting), [管理對話](/docs/cli/conversations)，與 [在 CLI 中審查產出物](/docs/artifacts?tab=cli).
- **鍵盤快速鍵**: 自訂快速鍵，搭配 `/keybindings`, 或以模態 Vim 按鍵綁定編輯提示詞，位於 [Vim 編輯器模式](/docs/cli/vim-editor-mode).
- **執行模式**: [選擇執行模式](/docs/cli/modes) 控制 CLI 在修改檔案或執行指令之前，是否暫停並先詢問。
- **編輯器整合 (`agy acp`)**：使用下列方式將 JetBrains IDE、Android Studio、Zed、Xcode 與其他編輯器連接至 Antigravity CLI [代理用戶端通訊協定 (ACP)](/docs/ide/extensions/acp/).

[瀏覽所有 CLI 指令](/docs/cli/reference).

### Agent View 與共用本機伺服器

標題為「Agent View 與共用本機伺服器」的章節

執行 `agy agentview` （或按下 Option + [ 於 macOS 或 Alt + [ 在 Windows 與 Linux 上）以在分割終端機工作區中監控、搜尋與分流平行對話（`v1.6.0+`). 對話會依緊急程度自動分組 (**已釘選**, **需要你**, **工作中**, **未讀**, **最近**，與 **較舊**), 你可以預覽最新一輪對話或直接核准待處理要求, 無需離開目前的聊天.

持久的共用本機 CLI 伺服器（`agy server`) 支援 Agent View, 讓多個終端機能共用即時狀態. 執行 `/detach` 讓進行中的回合在背景繼續執行，之後再使用下列項目重新連接 `agy agentview` 或 `agy --server -c`.

[深入了解 Agent View](/docs/cli/agent-view).

### 使用以下方式檢視變更 `/diff`

標題為「Review changes with /diff」的章節

執行 `/diff` 開啟互動式差異檢視器，您可以在其中檢查工作區變更、提交記錄與每個代理回合的變更，並逐行新增留言，以引導代理的後續步驟。

[深入了解差異檢視器](/docs/cli/commands/diff).

### 無頭模式

「無頭模式」章節

以非互動方式執行 CLI，將代理任務寫入指令碼、與 CI 管道整合，並擷取機器可讀的輸出。使用以下方式傳入提示詞 `-p` （或其別名（複數） `--print` 和 `--prompt`）以執行一次並結束。

[深入了解無頭模式](/docs/cli/headless).

### 瀏覽器網頁介面 (`agy --hub`)

標題為「Browser web UI（agy --hub）」的區段

直接從 CLI 在本機 HTTP 連接埠上提供 Antigravity 的視覺化瀏覽器工作區（`http://localhost:4400` 預設；使用以下方式覆寫 `--hub-port`, `v1.6.0+`）。使用 `agy --hub` 在無介面的 Linux 機器、WSL、容器上，或與任何編輯器並行——或透過以下方式建立通道 `ssh -L` 以直接存取瀏覽器，無需雲端中繼。

[深入了解 Browser web UI（`--hub`)](/docs/cli/hub/).

### 使用下列方式自訂 `settings.json`

標題為「Customize with settings.json」的章節

在下列位置設定 CLI `~/.gemini/antigravity-cli/settings.json`. 例如，除了權限模式之外，您還可以定義代理可以或不可執行的特定指令:

```
{
  "permissions": {
    "allow": ["command(git)", "command(npm test)"],
    "deny": ["command(rm -rf)"]
  }
}
```

您也可以將即時代理中繼資料（JSON 格式，包含目前的工作目錄、使用中的模型、權杖用量、狀態等資訊）透過管道傳入您自己的 shell 指令碼，以產生自訂 [狀態列](/docs/cli/statusline) 或 [終端機視窗標題](/docs/cli/commands/title#custom-title-scripting).

[深入了解 CLI 設定](/docs/settings?tab=cli).

## IDE 擴充功能與 Antigravity IDE 功能

標題為「IDE 擴充功能與 Antigravity IDE 功能」的區段

**IDE 擴充功能** 將 Antigravity 嵌入你現有的編輯器（VS Code、Visual Studio 與 Eclipse 中的完整代理面板；透過以下進行原生編輯器整合 [代理用戶端通訊協定 (ACP)](/docs/ide/extensions/acp/) 在 JetBrains IDE、Android Studio、Zed 與 Xcode 中），而獨立的 **Antigravity IDE** 是獨立的桌面編輯器，封裝了 VS Code 擴充功能與內建 Tab 補全。

- **[編輯器代理側邊面板](/docs/ide/agent-side-panel/)**：在程式碼旁聊天、附加選取範圍與 `@terminal` 輸出，並在 VS Code、Visual Studio、Eclipse 與 Antigravity IDE 中引導代理回合。
- **[在編輯器中檢視變更](/docs/ide/review-changes-editor/)**：逐項接受或拒絕內嵌編輯，並直接在編輯器邊欄新增逐行留言。
- **[Tab 補全](/docs/ide/tab/)**：獨立 Antigravity IDE 中的內嵌 Supercomplete 與 Tab-to-Jump 導覽。
- **[IDE 擴充功能設定](/docs/ide/extensions/)**：在您的編輯器中安裝 Antigravity，並設定個人或企業版登入。

下一步
專案

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
