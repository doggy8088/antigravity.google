選擇模型
應用程式
Antigravity 應用程式
開始使用
選擇模型 Antigravity App 開始使用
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
# 選擇模型

「選擇模型」章節

Antigravity 讓您存取 Google DeepMind 與合作夥伴供應商的領先前沿推理模型。您可以隨時切換模型並選擇思考等級（`Low`, `Medium`, `High`，或 `Extra` 在支援的模型上），在快速編輯的回應速度與複雜架構及偵錯工作的更深入多步驟推理之間取得平衡。若要在同一對話中將頂尖規劃器模型與較快的執行器模型配對，請選取 [Orchestrator](#orchestrator).

## 選取模型

「選擇模型」章節

您可以從對話提示框下方的模型選擇器選單，選擇要使用的推理模型：

Plan Segmented Control
模型
適用於付費 Google AI Pro 與 Ultra 方案
Gemini Neon
付費 Pro
Gemini Carbon
付費 Pro
Claude Sonnet 5.5
付費 Pro
Claude Opus 5.5
付費 Pro
View Usage Action
Usage Popout
Gemini 模型
每週剩餘限制
100%
五小時上限剩餘量
100%
Claude 模型
每週剩餘限制
100%
五小時上限剩餘量
100%
† 適用於付費的 Google AI Pro 方案，或可在符合資格的高階裝置上試用。若要切換為付費的 Google AI Pro 方案， [提交請求](https://one.google.com/support).

‡ 於 [Gemini 企業版](/docs/business/models#supported-models-in-gemini-enterprise) (包括 Google Cloud 專案隨用隨付和 ADC), Gemini Team 方案, 以及 Google Workspace 隨用隨付, Orchestrator 會從管理員啟用的目錄中動態解析規劃器與執行器模型, 並在 App v2.40.0+ 與 CLI v1.5.28+ 的本機 App 和 CLI 工作階段中支援自訂選擇. 較早的組建在 Gemini Enterprise, Google Cloud 專案隨用隨付, 和 ADC 上會備援使用 Gemini Carbon (High) 配對 Gemini Hydrogen (High).

灰顯的模型僅供參考，需要付費的 Google AI Pro 或 Google AI Ultra 方案。請參閱 [方案](/docs/plans/) 以取得詳細資訊。

大多數可調整的 Gemini 模型提供 `Low`, `Medium` （預設值），且 `High` 思考等級。 **Gemini Neon** 和 **Gemini Helium** (兩者預設為 `High`), 以及 **Gemini Hydrogen**, 新增第四層, 標示為 **`Extra`** 在模型選取器中，這會設定 **超高** 推理預算（`xhigh` 於 [Antigravity CLI](/docs/cli/commands/effort), 例如 `--model gemini-4-neon-xhigh`, `--model gemini-helium-xhigh`，或 `--effort xhigh`），當任務需要最大推理深度時。

您選擇的推理模型會在對話內的訊息之間保持不變。如果您在代理執行期間變更推理模型，它會繼續使用先前選擇的推理模型，直到完成該回合的步驟（或直到您取消目前的執行）。

## 推理模型

「推理模型」章節

對於核心推理模型，Antigravity 提供領先的前沿模型。可用性取決於你的方案：

| 模型 | 免費 & Google AI Plus | Google AI Pro | Google AI Ultra | 企業版 |
| --- | --- | --- | --- | --- |
| ![](/assets/image/icons/models/gemini.png)[Gemini Neon](/blog/gemini-4-neon-in-google-antigravity) | ❌ | ✅† | ✅ | ✅ |
| ![](/assets/image/icons/models/gemini.png)[Gemini Carbon](/blog/gemini-4-carbon-in-google-antigravity) | ❌ | ✅† | ✅ | ✅ |
| ![](/assets/image/icons/models/gemini.png)[Gemini Helium](/blog/gemini-helium-in-google-antigravity) | ✅ | ✅ | ✅ | ✅ |
| ![](/assets/image/icons/models/gemini.png)[Gemini Hydrogen](/blog/gemini-4-hydrogen-in-google-antigravity) | ✅ | ✅ | ✅ | ✅ |
| ![](/assets/image/icons/models/orchestrator.svg)[Orchestrator](/docs/models#orchestrator) | ❌ | ✅† | ✅ | ✅‡ |
| ![](/assets/image/icons/models/gemini.png)[Gemini Argon](/blog/gemini-4-argon-in-google-antigravity) | ❌ | ❌ | ❌ | ✅ |
| ![](/assets/image/icons/models/gemini.png)[Gemini 3.8 Flash](/blog/gemini-3-8-flash-in-google-antigravity) | ❌ | ❌ | ❌ | ✅ |
| ![](/assets/image/icons/models/gemini.png)[Gemini 3.7 Flash](/blog/gemini-3-7-flash-in-google-antigravity) | ❌ | ❌ | ❌ | ✅ |
| ![](/assets/image/icons/models/gemini.png)[Gemini 3.6 Flash](/blog/gemini-3-6-flash-in-google-antigravity) | ❌ | ❌ | ❌ | ✅ |
| ![](/assets/image/icons/models/gemini.png)[Gemini 3.1 Pro](/blog/gemini-3-1-pro-in-google-antigravity) | ❌ | ❌ | ❌ | ✅ |
| ![](/assets/image/icons/models/claude.svg)Claude Sonnet 5.5（thinking）** | ❌ | ✅** | ✅ | ✅ |
| ![](/assets/image/icons/models/claude.svg)Claude Opus 5.5（thinking）** | ❌ | ✅** | ✅ | ✅ |

** 僅適用於 Google AI Pro 的非試用訂閱。若要取消試用並切換為付費的 Google AI Pro 方案， [提交請求](https://one.google.com/support).

† 適用於付費的 Google AI Pro 方案，或可在符合資格的高階裝置上試用。若要切換為付費的 Google AI Pro 方案， [提交請求](https://one.google.com/support).

‡ 於 [Gemini 企業版](/docs/business/models#supported-models-in-gemini-enterprise) (包括 Google Cloud 專案隨用隨付和 ADC), Gemini Team 方案, 以及 Google Workspace 隨用隨付, Orchestrator 會從管理員啟用的目錄中動態解析規劃器與執行器模型, 並在 App v2.40.0+ 與 CLI v1.5.28+ 的本機 App 和 CLI 工作階段中支援自訂選擇. 較早的組建在 Gemini Enterprise, Google Cloud 專案隨用隨付, 和 ADC 上會備援使用 Gemini Carbon (High) 配對 Gemini Hydrogen (High).

如要深入了解推理模型速率限制，包括付費 Google AI Pro 方案與 Google AI Pro 試用版之間的差異，請參閱 [計畫頁面](/docs/plans)。若您將 Antigravity 與 Gemini Enterprise 搭配使用，請參閱 [Gemini Enterprise 中支援的模型](/docs/business/models#supported-models-in-gemini-enterprise).

**Gemini Helium** 可在所有方案中使用，且是 Free、Google AI Plus 與標準 Google AI Pro 試用帳戶的預設模型（**Gemini Hydrogen** 也仍適用於所有方案）。 **Gemini Carbon** 包含於付費 Google AI Pro 方案（以及搭配符合資格高階裝置的試用版）、Google AI Ultra 和 Gemini Enterprise，且在共用的 Gemini 額度內提供。

### Gemini Neon

標題為「Gemini Neon」的區段

**Gemini Neon** 會出現在每個包含該模型的方案的模型選取器頂端。如果您尚未選擇模型，它是新對話的預設模型；如果您已選取模型，Antigravity 會保留您的選擇。您可以隨時切換至任何其他模型。

- **思考等級**: `Low`, `Medium`, `High` （預設值），且 `Extra`。在…中 [Antigravity CLI](/docs/cli/commands/effort)，這些是 `low`, `medium`, `high`，與 `xhigh` （例如， `--model gemini-4-neon-xhigh`).
- **上下文視窗**：最多 512K 個權杖。
- **可用性**: Google AI Ultra、Google AI Pro（付費方案，或具 符合資格進階裝置的試用）、 [Gemini Team 方案](/docs/teams), [Google Workspace pay-as-you-go](/docs/workspace)，與 [Gemini 企業版](/docs/business/models#supported-models-in-gemini-enterprise)。 Gemini Neon 不適用於 Free 與 Plus 方案。
- **Orchestrator**：選取 [Orchestrator](#orchestrator) 在 Google AI Ultra、 Google AI Pro、Gemini Team 方案、Google Workspace 隨用隨付或 Gemini Enterprise 上（已啟用處）預設以 Gemini Neon 規劃，並將 實作步驟交給較快的執行器，或選擇 Gemini Neon 作為 執行器本身。

### Gemini Helium

標題為「Gemini Helium」的區段

**Gemini Helium** 是 Google 快速、高效率的模型，專為專注 執行、高頻率程式設計工作流程與平行子代理任務而打造。它是 Free、Google AI Plus 與標準 Google AI Pro 試用 帳戶的預設模型，並可在所有方案中使用。

- **思考等級**: `Low`, `Medium`, `High` （預設值），且 `Extra`。在…中 [Antigravity CLI](/docs/cli/commands/effort)，這些是 `low`, `medium`, `high`，與 `xhigh` （例如， `--model gemini-helium-xhigh`).
- **上下文視窗**：最多 512K 個權杖。
- **可用性**：所有方案，包括 Free、Google AI Plus、Google AI Pro (試用與付費方案)、Google AI Ultra、 [Gemini Team 方案](/docs/teams), [Google Workspace pay-as-you-go](/docs/workspace)，與 [Gemini 企業版](/docs/business/models#supported-models-in-gemini-enterprise).
- **Orchestrator**: **Gemini Helium** 是以下項目的預設執行模型 [Orchestrator](#orchestrator) 只要你的方案、區域 與用戶端版本支援時——搭配較大的規劃模型（例如 Gemini Neon、 Gemini Carbon、Enterprise 上的 Gemini Argon，或 Claude Opus 5.5）與 Gemini Helium 進行快速 實作（當 Gemini Helium 不 可用時，退回使用 Gemini Hydrogen）。

## Orchestrator

標題為「Orchestrator」的章節

**Orchestrator** 在單一對話中配對兩個模型：較大的 **orchestrator（規劃）模型** 規劃並檢視工作，而較快的 **執行者模型** 執行搜尋、檔案編輯、建置與測試。它可 在以下位置使用 **Google AI Ultra**, **Google AI Pro** (付費方案, 或搭配 符合資格進階裝置的試用), **[Gemini Team 方案](/docs/teams)**, **[Google Workspace pay-as-you-go](/docs/workspace)**，與 **[Gemini 企業版](/docs/business/models#supported-models-in-gemini-enterprise)** (包括 Google Cloud 專案隨用隨付和 Application Default Credentials).

在 **Antigravity 應用程式**, 選擇你的預設協調器與執行器模型 和思考等級, 位於 **設定** > **模型** *(標示為 **模型 & 用量** 於 `v2.42`)* > **Orchestrator 設定**，或將滑鼠停留 **Orchestrator** 在模型 選擇器中，覆寫單一對話的規劃器：

| 角色 | 職責 | 支援的模型 |
| --- | --- | --- |
| **協調器模型** （規劃者） | 探索程式碼庫、撰寫計畫並檢視進度 | [**Gemini Neon**](#gemini-neon) （預設值）， [**Gemini Carbon**](/blog/gemini-4-carbon-in-google-antigravity), [**Gemini Argon**](/blog/gemini-4-argon-in-google-antigravity) *(僅限透過 Google Cloud 主控台或 Gemini Platform API 的 Gemini Enterprise)*, **Claude Opus 5.5** |
| **執行器模型** | 搜尋、編輯檔案、執行建置與測試 | [**Gemini Helium**](#gemini-helium) （預設值）， [**Gemini Hydrogen**](/blog/gemini-4-hydrogen-in-google-antigravity) *(Gemini Helium 無法使用時的備援)*, [**Gemini Neon**](#gemini-neon), **Claude Sonnet 5.5** |

- **預設值與相同模型行為**: 模型與思考層級符合您的方案與管理員目錄（[推理模型表格](#reasoning-model)), 預設為第一個已啟用模型, 位於 `High` 強度（或最高已啟用強度）。配對 **Gemini Neon** 以不同投入程度（例如， `High` 規劃者、 `Low` Executor）會正常交接；將兩者設為相同努力程度，會直接執行該模型而不交接。
- **Antigravity CLI**：執行 `/model` 選擇 **規劃工具**，一個 **執行器**, 以及其程度等級於 **Orchestrator** 列。

| 介面或方案 | Orchestrator 支援 |
| --- | --- |
| **Business 與 Enterprise** | 本地 App 中的自訂規劃器與執行器選取（`v2.40.0+`) 與 CLI（`v1.5.28+`) 跨 [Gemini 企業版](/docs/business/models#selecting-models-and-thinking-levels), GCP 隨用隨付, [ADC](/docs/business/authentication#application-default-credentials-adc), [Gemini Team 方案](/docs/teams)，與 [Google Workspace pay-as-you-go](/docs/workspace) (未代管於 [遠端代理](/docs/remote-agents)）。請參閱 [Business Orchestrator 詳細資訊](/docs/business/models#selecting-models-and-thinking-levels) 以了解備援與 **Gemini Helium** 區域支援（`global`, `us` 於 `v2.41.1+` App / `v1.5.32+` CLI）。 |
| **Enterprise Gateway** | 搭配 [Antigravity Enterprise Gateway](https://docs.cloud.google.com/gemini/enterprise/docs/ai-developer-tools/deploy-enterprise-gateway) 與 App `v2.42.0+`、選取已啟用的非影像閘道模型，且其供應商已解析（內建 ID、 `google/`/`anthropic/`/`openai/` 前置詞，或使用下列項目自訂別名 `provider` 已設定）。 |
| **Antigravity Mobile** | 前沿模型、思考層級（`Low`, `Medium`, `High`, `Extra`, `Max`), 和預設集 **Orchestrator** 變體（**Orchestrator（Neon）**, **Orchestrator (Carbon)**) 在 Remote Agents 上工作; 已配對的 [遠端控制](/docs/remote-control/?tab=mobile) 工作階段也支援自訂規劃者與投入程度選擇。 |

不同於將整個請求傳送給單一模型的提示詞路由器，Orchestrator 會在單一輪次中協調兩個模型——讓你享有頂級規劃，同時比單獨執行規劃器更快完成並使用更少權杖：

- **規劃器先行規劃**: 以唯讀模式探索程式碼庫、撰寫包含重新規劃觸發條件的具體計畫，並直接回答問題或進行審查，不交接。
- **Executor 實作**: **Gemini Helium** （或 **Gemini Hydrogen**) 搜尋、編輯檔案、執行建置與測試, 並依計畫驗證結果.
- **遇到阻礙時自動重新規劃**: 如果驗證失敗兩次、介面行為異常，或設計決策尚未定案，控制權會返回規劃器以修復計畫。
- **進度檢視**: 在較長任務中或當您傳送回合中訊息時，執行器會回報規劃器以收尾、繼續或更新計畫。

若要改在單一模型上執行每一步，請直接從模型選擇器挑選該模型（[推理模型表格](#reasoning-model)).

### 選取 Orchestrator

標題為「選取 Orchestrator」的章節

[Antigravity 應用程式應用程式](#tab-panel-482)[Antigravity Mobile行動裝置](#tab-panel-483)[Antigravity CLICLI](#tab-panel-484)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1)  點按對話提示詞方塊下方的模型選取器。   按一下 **Orchestrator** 使用您進行中的 **協調器模型** 來自 **設定** > **模型** > **Orchestrator 設定** （顯示在…旁邊 **Orchestrator**), 或將滑鼠停留在 **Orchestrator** 僅為目前對話挑選規劃者模型與 思考層級。  在 Antigravity App 中選取 Orchestrator：開啟提示詞方塊下方的模型選擇器，將游標停留在 Orchestrator 上的 New 徽章以檢視其摘要，開啟 Orchestrator 子選單以選擇 Gemini Carbon High 作為對話的規劃器，然後輸入任務。如要變更預設 **協調器模型** 和 **執行器模型** 套用於所有 新的 Orchestrator 對話，請開啟 **設定** > **模型** *(標示為 **模型 & 用量** 於 `v2.42`)* 並更新 **Orchestrator 設定**:![Antigravity App 中 Settings > Models 下方的 Orchestrator Settings，顯示 Orchestrator Model 與 Executor Model 選取器。](/assets/image/docs/models/orchestrator-settings-v3.png)與其他模型一樣，Orchestrator 會在對話其餘期間 保持選取，直到你選擇其他模型為止。自訂 orchestrator 與 執行器模型選擇適用於本機對話，以及託管服務上的個人 Google 帳戶 [遠端代理](/docs/remote-agents); 商業與企業 託管的遠端工作階段不支援自訂選取。Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-2)開啟 **Android**, **iOS**，與 **iPadOS**，你可以直接從撰寫器模型工作表切換模型與思考等級 (在支援時為 Low、Medium、High、Extra 或 Max)，適用於兩者 **遠端** 和 **遠端控制** 執行： **遠端執行**：點選行動撰寫器中的模型選取器，並挑選任何方案符合資格的預設 **Orchestrator** 選項（例如 **Orchestrator（Neon）** 或 **Orchestrator (Carbon)**) 與獨立的前沿模型並列。 **已配對的 Remote Control 執行**：透過下列方式連線至已配對的桌面、Googlebook 或 CLI 電腦 [遠端控制](/docs/remote-control/?tab=mobile)，點選模型選取器，選擇 **Orchestrator**, 並 (在符合資格的方案上) 自訂該對話的規劃器模型和思考程度. Antigravity CLI[「Antigravity CLI」章節](#sr-tab-3)在 Antigravity CLI 中選取 Orchestrator：以 Tab 完成 /model、反白 Orchestrator、以左右方向鍵選擇 Gemini Carbon 作為 Planner、按 Tab 檢閱 Executor 列上的 Gemini Helium 與 Gemini Hydrogen、以 Enter 確認，並檢查 /effort 不適用於它。你可以透過下列任一方式選取 Orchestrator：  **互動式選取器**：執行 `/model`，醒目顯示 **Orchestrator**，使用 ← / → 變更角色或投入程度，請按下 Tab 在兩者之間移動 **規劃工具**, **執行器**, 以及其程度 控制項, 並按下 Enter. 您的選擇會跨工作階段保留 （需要 `v1.5.28+` 在企業與公司方案上）。   **啟動時**：傳入 `gemini-pro-orchestrator` (或另一個 Orchestrator 識別碼, 來自 `agy models`) 當你啟動 CLI 或執行它於 [無頭模式](/docs/cli/headless). 在支援版本的本機工作階段中， Orchestrator 會使用您已儲存的 `/model` 規劃者與執行者角色（或您的 方案預設值）： `agy --model gemini-pro-orchestrator
agy -p "Add input validation to the signup form and run the tests." --model gemini-pro-orchestrator`  執行 `agy models` 以列出您帳戶可用的每個模型識別碼。 由於 Orchestrator 規劃器與執行器的 effort 等級是在內部設定 `/model`，獨立 `--effort` 和 `/effort` 不適用於它；執行 `/effort` 在選取 Orchestrator 時，會回報 effort 無法 針對其調整，例如 `Effort isn't adjustable for Orchestrator (Neon).`

### 何時使用 Orchestrator

標題為「何時使用 Orchestrator」的章節

- **Orchestrator（建議的預設值）**: 大多數日常開發，例如 功能工作、錯誤修正、重構與多檔案偵錯，您 希望由頂尖規劃器模型（例如 Gemini Neon、Gemini Carbon、Enterprise 上的 Gemini Argon，或 Claude Opus 5.5）規劃並審查工作，同時由 執行器模型（Gemini Helium、Gemini Hydrogen、Gemini Neon，或 Claude Sonnet 5.5）執行實作步驟。
- **Gemini Neon 或 Gemini Carbon**：每個中間步驟都 需要在單一模型上發揮最大推理深度的工作，例如從頭設計複雜的 分散式系統、釐清細微的並行競爭條件，或執行多儲存庫遷移。
- **Gemini Helium 或 Gemini Hydrogen**：快速的日常編碼與維護工作，你 不需要獨立的規劃階段，例如套件 升級、程式碼去重、建立樣板程式碼、為定義明確的函式撰寫單元測試、更新文件，或產生快速指令碼。

Orchestrator 在對話中維持單一代理，並在每個回合內於規劃與執行之間交接。若要讓多個代理平行工作或互相檢查工作成果，請使用 [子代理](/docs/subagents), [群組](/docs/swarm), [提升](/docs/boost)，或 [Teamwork](/docs/teamwork).

## 使用你自己的 Gemini API 金鑰

標題為「自備 Gemini API 金鑰」的章節

如果你在桌面版以個人 Google 帳戶登入 **Antigravity 應用程式**，您可以從下列來源新增自己的 Gemini API 金鑰 [Google AI Studio](https://aistudio.google.com/apikey) 直接針對 Gemini Developer API 執行 Gemini 模型。當你希望本機對話模型用量直接計入你的 Gemini API 帳戶，而非取用你的 Antigravity 方案配額時，請使用此選項。

### 在 Antigravity App 中設定 Gemini API 金鑰

標題為「在 Antigravity App 中設定 Gemini API 金鑰」的章節

若要新增個人 Gemini API 金鑰，請執行以下步驟：

1. 在以下位置建立 Gemini API 金鑰 [Google AI Studio](https://aistudio.google.com/apikey).
2. 登入桌面版 **Antigravity 應用程式** 使用你的個人 Google 帳戶。
3. 開啟 **設定** > **模型** 並捲動至 **API 金鑰** 區段。
4. 將你的金鑰貼上到 **Gemini API 金鑰** 欄位，然後按下 Enter 或點擊欄位外側以自動儲存。按下 Esc 捨棄未儲存的草稿。
5. 按一下 **重新啟動** 在以下項目旁邊 **未啟用 — 重新啟動以套用** 通知（或手動重新啟動 Antigravity App）。重新啟動後，狀態會變更為 **使用中**.

![Antigravity App 中「設定 > 模型」下的 API 金鑰區段，顯示已啟用的遮罩 Gemini API 金鑰，位於模型配額卡上方。](/assets/image/docs/models/byok-api-keys-settings.png)

當你的金鑰作用中時，本機對話中的模型選擇器會顯示 **使用你的 Gemini API 金鑰** 使用 **管理 API 金鑰** 返回以下位置的快捷鍵 **設定** > **模型** > **API 金鑰**:

![個人 Gemini API 金鑰啟用時 Antigravity App 的模型選擇器選單，列出 Gemini 模型，並附「正在使用你的 Gemini API 金鑰」備註與「管理 API 金鑰」快捷方式。](/assets/image/docs/models/byok-model-selector.png)

- **取代已儲存的金鑰**：將新金鑰貼到 **Gemini API 金鑰**，按下 Enter （或點擊欄位外側），然後點擊 **重新啟動** 旁邊 **使用先前的金鑰 — 重新啟動以更新**.
- **切換回你的 Antigravity 方案配額**：沒有啟用／停用切換開關，也沒有個別對話開關。點擊 **Delete 鍵** （垃圾桶）圖示，位於 **Gemini API 金鑰** 欄位，然後點擊 **重新啟動** 旁邊 **金鑰仍啟用中 — 重新啟動以停止**。若之後要再次使用 API 金鑰，請重新貼上並儲存，然後重新啟動。

### 哪些功能使用你的 API 金鑰，哪些使用你的 Antigravity 方案

標題為「哪些功能使用你的 API 金鑰，哪些使用你的 Antigravity 方案」的章節

當個人 Gemini API 金鑰在以下環境作用中時 **Antigravity 應用程式**，你會保持登入 Google 帳號，並且 **你的 API 金鑰一律優先於你的 Antigravity 方案** 以了解支援的本機功能。Antigravity 不會優先消耗你的方案配額，若你的 API 金鑰達到速率限制、配額用盡或傳回驗證錯誤，也不會自動切換回你的方案——在你修正或更換金鑰，或刪除金鑰並重新啟動之前，請求都會失敗。

只有本機模型推論與 commit 訊息生成會透過你的 API 金鑰傳送；其他功能繼續使用你的 Antigravity 方案：

| 功能 | API 金鑰啟用時的計費與路由 |
| --- | --- |
| **本機對話（代理模型）** | 你的個人 Gemini API 金鑰（Gemini Developer API 定價） |
| **Commit 訊息生成** | 你的個人 Gemini API 金鑰（Gemini Developer API 定價） |
| **雲端（遠端）對話** | 你的 Antigravity 方案配額與完整方案模型清單 |
| **語音模式、聽寫與其他非模型功能** | 你的 Antigravity 方案配額 |

### 金鑰儲存

標題為「金鑰儲存」的章節

你的 Gemini API 金鑰儲存在你電腦本機。完整金鑰在「設定」中僅可寫入——儲存後，輸入欄只顯示遮罩佔位符，呈現最後兩個字元：

- **macOS 與 Windows**：儲存在作業系統的認證管理員或鑰匙圈中，位於 `antigravity.byok` 服務。
- **Linux**：儲存在 `0600` （擁有者可讀寫）檔案，位於 `~/.config/antigravity/byok-secrets.json` （在你的使用者設定目錄內）。

### 限制

標題為「限制」的章節

| 區域 | 限制 |
| --- | --- |
| **帳戶資格** | **僅限個人 Google 帳戶** (非 Google Workspace, [Gemini 企業版](/docs/business), [Google Cloud 專案 pay-as-you-go](/docs/gemini-api#gemini-platform-api-google-cloud)、或企業管理的帳戶）。您必須保持登入 Google 帳戶。 |
| **支援的介面** | **僅限桌面 Antigravity App**——不適用於 Web、Android、IDE 擴充功能或由 CLI 啟動的網頁工作階段。對於 CLI，請設定 `modelProvider` 和 `GEMINI_API_KEY` ([CLI API 金鑰指南](/docs/install?tab=cli#using-a-gemini-api-key)). |
| **模型與工作階段** | **僅限本機 Gemini 模型**: 金鑰啟用期間，第三方合作夥伴模型（Claude、OpenAI）無法在本機使用，且 [遠端（雲端）代理](/docs/remote-agents) 一律使用你的 Antigravity 方案配額。 |
| **切換與重新啟動** | **無切換或自動備援**: 儲存、取代或刪除金鑰需要重新啟動 Antigravity App。如果您的金鑰達到配額/速率限制或驗證錯誤，請求將失敗，直到您修正、取代或刪除它並重新啟動。 |
| **遠端控制與範圍** | 封鎖超過 [遠端控制](/docs/remote-control). 金鑰依 OS 使用者登入儲存（而非依 Google 帳戶），且僅在以符合資格的個人帳戶登入時啟用。 |
| **端點與驗證** | 僅連接到公開的 Gemini Developer API（`GOOGLE_GEMINI_BASE_URL` 是 [僅限 CLI](/docs/install?tab=cli#point-the-cli-to-a-custom-endpoint)). 金鑰會在第一則訊息時驗證, 而非儲存時 — 驗證金鑰於 [Google AI Studio](https://aistudio.google.com/apikey) 如果請求失敗。 |

## 其他模型

「其他模型」章節

Antigravity 在技術堆疊的各部分使用不可自訂的其他模型：

- **[Nano Banana 2](/blog/nano-banana-pro)**：當代理產生 UI 模型、產生圖片以填充網頁或應用程式、建立系統或架構圖，或執行其他生成式圖片任務時，由生成式圖片工具使用。

上一個
驗證

下一步
與 Google 攜手建置

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
