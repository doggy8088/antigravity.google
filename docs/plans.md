方案與 AI 點數
應用程式
Antigravity 應用程式
開始使用
方案與 AI 點數 Antigravity App 開始使用
Antigravity 應用程式
# 方案與 AI 點數

標題為「方案與 AI 點數」的區段

Google Antigravity 提供個人 Google 帳戶方案，速率限制與模型可用性取決於您的 [Google AI](https://one.google.com/about/google-ai-plans/) 訂閱。在以下位置查看當地定價 **[方案與定價](/pricing)** 並在以下位置比較各層級的模型 **[選擇模型](/docs/models)**.

## 個人方案與基準配額

標題為「個人方案與基準配額」的區段

| 計畫 | 配額刷新 | 包含的模型 | AI 額度超用 |
| --- | --- | --- | --- |
| **免費版與 Google AI Plus** | 每週速率上限 | Gemini Helium 與 Gemini Hydrogen | 不可用 |
| **Google AI Pro 試用** *（標準免費與促銷試用）* | 較低的試用權益 *（視可用容量而定）* | Gemini 模型子集 *（包括 Gemini Helium 和 Gemini Hydrogen）*；與符合資格的進階裝置綁定的試用方案可獲得付費 Pro 權益 | 僅付費方案 |
| **付費 Google AI Pro** *（以及符合資格的進階裝置試用）* | 每 5 小時 *（最多至更高的每週上限）* | 尖端 Gemini 模型——Gemini Neon、Gemini Carbon、Gemini Helium 與 Gemini Hydrogen（包括 [Orchestrator](/docs/models#orchestrator)）——在您的共用 Gemini 配額內，外加付費層級第三方模型（[模型](/docs/models)) | 支援 |
| **Google AI Ultra** | 每 5 小時 *（最高的 5 小時與每週上限）* | 完整存取尖端 Gemini 模型（包括 [Orchestrator](/docs/models#orchestrator)）以及第三方合作夥伴模型 | 支援 |

所有個人方案皆包含以下基本功能：

- **核心代理模型**：以 Gemini Helium 與 Gemini Hydrogen 作為核心代理模型
- **所有個人使用介面**：桌面版 **Antigravity 應用程式**, **Antigravity CLI（`agy`)**, **[IDE 擴充功能](/docs/ide/extensions)**, **Antigravity Web**，與 **[Antigravity Mobile](/docs/mobile/overview/)** (**遠端控制** 和 **遠端代理** 適用於每個個人方案；符合資格的個人帳戶也可以檢視 **計畫** 和 **用量** 或點按 **升級** 和 **管理訂閱** 在 Android 與 iOS App 中）
- **代理工作流程**：獨立 Antigravity IDE 中的平行背景代理、子代理、瀏覽器使用、排程工作與無限 Tab 補全

基準速率限制主要取決於可用容量，目的是防止濫用。限制與代理每個提示詞所執行的工作量相關——簡單的工作能為更多提示詞留出空間，而複雜的多步驟工作則消耗更多配額。使用限制可能會為了管理系統容量與維持服務穩定性而調整。

## AI 點數與超額用量

標題為「AI 點數與超額」的區段

個人 **付費 Google AI Pro** 和 **Google AI Ultra** 帳戶可以使用 [購買的 AI 點數](https://one.google.com/ai/credits) （或一次性促銷點數），用於在基準配額用盡後取得額外用量。AI 點數會在您的個人介面之間共用，並依標準 Gemini Enterprise 使用量定價消耗。

Antigravity 一律先使用您的基準模型配額。當超額用量開啟且某個模型的基準配額用盡時，Antigravity 會自動從您的 AI 點數中扣除，並在基準配額刷新後立即切換回來。當超額用量關閉時，請求會等到基準配額刷新為止。

[Antigravity 應用程式應用程式](#tab-panel-442)[Antigravity CLICLI](#tab-panel-443)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1)適用於 **Antigravity App（桌面版）**, **Antigravity Web**，以及 **VS Code、Visual Studio 與 Eclipse 擴充功能**: 開啟 **設定** > **用量**. 在 **Model Credits**，開啟 **啟用 AI 額度超額使用** 開啟或關閉。 開啟期間，檢視你的 **可用的 AI 點數** 餘額並使用 **查看活動** 或 **取得更多 AI 點數** 來自同一張卡片。 *Antigravity Mobile 共用同一個帳戶點數池；可從 Antigravity App、Web 或 CLI 開啟或關閉超額用量。*Antigravity CLI[「Antigravity CLI」章節](#sr-tab-2)這些設定、指令與狀態列指示器適用於 **Antigravity CLI（`agy`)** 僅限：  **互動式切換**：執行 `/config` （或 `/settings`）在 CLI 中，並設定 **使用 AI 點數** 至 **於** 或 **關閉**。獨立 CLI 工作階段會自動繼承 `Enable AI credit overages` 若你已在桌面 App 中開啟它。   **設定檔 (`settings.json`)**：新增 `useG1Credits` 至 `~/.gemini/antigravity-cli/settings.json` *（也會轉送至 ACP 編輯器工作階段）*: `{
  "useG1Credits": true
}`   **查看餘額並儲值**：執行 **[`/credits`](/docs/cli/commands/credits)** 開啟 **模型 AI 點數** 面板（**剩餘 AI 點數**, **取得更多 AI 點數**，與 **查看活動**），或執行 **[`/usage`](/docs/cli/commands/usage)** 以查看配額與 **Model Credits** 一起。   **狀態列指示器**: 當 `useG1Credits` 已開啟且你的餘額高於 `0`，CLI 狀態列右側會顯示 `AI Credits: <N>`，切換為醒目的警告（`AI: <N> (/credits to add more)`）當您的餘額低於 `1000`.   **內嵌配額提示詞**：若您在下列情況下達到配額上限且有可用的 AI 點數 `useG1Credits` 已關閉，請選取 **使用 AI 點數** 直接從上限提示開啟超額使用。

## 查看您的用量與配額

標題為「檢查您的用量與配額」的章節

從你使用的任一介面監控剩餘模型配額、重設倒數與 AI 點數餘額：

| 介面 | 如何查看用量 |
| --- | --- |
| **Antigravity App（桌面）** | 開啟 **設定** > **用量** 檢視依模型群組劃分的配額卡片、重設計時器與 AI 點數。如需在聊天中快速查看，請開啟 **模型選取器** > **檢視用量**、或開啟選擇加入 **[上下文與配額指標](/docs/settings#context-and-quota-indicator)** (**設定** > **外觀** > **進階設定** > **聊天版面配置**). |
| **Antigravity Web** | 開啟 **設定** > **用量** 或 **模型選取器** > **檢視用量** 檢視模型配額 *(輸入框內容與配額環不適用於雲端工作階段)*. |
| **VS Code、Visual Studio 與 Eclipse 擴充功能** | 開啟 **模型選取器** > **檢視用量** 在聊天面板中，開啟 **Antigravity 設定** > **用量**、或啟用選擇加入 **[上下文與配額指標](/docs/settings#context-and-quota-indicator)** 在 Antigravity 中 **設定** > **外觀** > **進階設定** > **聊天版面配置**. VS Code 快捷鍵請參閱 [查看配額與用量](/docs/ide/extensions/vscode#check-quota-and-usage). |
| **JetBrains IDE、Android Studio、Zed 與 Xcode（ACP）** | 執行 `/usage` 在編輯器的聊天面板中，查看工作階段權杖用量與剩餘模型配額，無需傳送提示詞（請參閱 [模型配額（`/usage`)](/docs/cli/commands/usage#using-usage-in-acp-editors)). |
| **Antigravity CLI** | 執行 [`/usage`](/docs/cli/commands/usage) （別名 `/quota`) 在互動式工作階段中, 執行 `agy usage` (`--json`) 從你的殼層, 檢查 AI 點數, 使用 [`/credits`](/docs/cli/commands/credits), 或啟用即時 **模型配額** 和 **配額重設時間** 下方的指示器 **用量指標** 於 `/config` ([狀態列](/docs/cli/statusline#built-in-usage-indicators)). |
| **Antigravity Mobile（Android 與 iOS）** | 開啟 **設定** > **用量** 以查看各模型群組的剩餘配額與重設計時器，並在以下位置查看您目前的方案 **計畫** 卡片在 **設定** *(供符合資格的個人帳戶使用)*. |

### 在多代理與自主執行期間管理配額

標題為「在多代理與自主執行期間管理配額」的區段

平行與長時間執行的指令消耗配額的速度比單一聊天回合快，因為每個工作者或延續都會觸發額外的模型呼叫。使用這些習慣讓用量可預測：

- **先查看可用額度與重置計時器**: 開啟 **設定** > **用量** （App）或執行 [`/usage`](/docs/cli/commands/usage) （CLI）再開始大型 [`/swarm`](/docs/swarm) 或 [`/goal`](/docs/commands/goal) 執行，讓您知道剩餘配額以及下次重新整理何時到來。
- **將工作者角色路由至較輕量的模型**：使用 [Orchestrator](/docs/models#orchestrator) 以將前沿規劃者與更快的執行者配對（**Gemini Helium** 或 **Gemini Hydrogen**），或指示 `/swarm` 協調者，將較輕的模型指派給簡單的搜尋或實作工作者，同時將較重的模型保留給規劃或驗證。
- **定義明確的範圍與停止條件**：因為 [`/goal`](/docs/commands/goal) 執行且無迭代上限，請執行 [`/plan`](/docs/plan) 在大變更時先執行，並指明確切的檔案、套件與驗證指令，讓代理順利完成而非陷入迴圈。
- **謹慎繼續已暫停的工作者**：若 `/swarm` 成員達到配額上限時，它會暫停，而非在配額更新時自動恢復——你可以請協調者將它移至另一個可用模型、開啟 [AI 額度超用](#ai-credits) （在符合資格的付費方案上），或在重設計時結束後傳訊息給協調者。

## 依用量付費、API 金鑰與商務選項

標題為「依用量付費、API 金鑰與商務選項」的區段

想不訂閱、依權杖計費，帶入自己的 Gemini API 金鑰，或在公司全面部署 Antigravity？請選擇符合你設定方式的指南：

依用量付費（Gemini API）

使用 Google AI Studio Gemini API 金鑰或 Google Cloud 專案，依權杖付費且席次費用為 $0。
商務與企業方案

比較 Gemini Team 方案、Google Workspace 依用量付費與 Gemini Enterprise。
自備 Gemini API 金鑰（App）

在「設定 > 模型 > API 金鑰」中設定個人 Google AI Studio 金鑰，並檢視本機路由限制。
方案與定價

比較 Individual、Business 與 API 金鑰分頁目前的本機定價。
個人 Gemini API 金鑰不支援 Google Workspace、Gemini Enterprise 或受管理企業帳戶，也不涵蓋第三方模型供應商或雲端對話；自訂 Gemini 相容端點（`GOOGLE_GEMINI_BASE_URL`）支援於 [Antigravity CLI](/docs/install?tab=cli#point-the-cli-to-a-custom-endpoint) 專用。

## 服務條款

標題為「服務條款」的區段

- **個人 Google 帳戶**：受以下項目規範 [Antigravity 服務條款](/terms) （源自 Google 服務條款）；Google AI Pro 和 Ultra 訂閱與試用亦受下列條款規範： [Google One 服務條款](https://one.google.com/terms-of-service).
- **Gemini Team 方案與 Workspace pay-as-you-go**：受以下項目規範 [Antigravity 服務條款](/terms) （最多 200 個席位，適用於 [Gemini Team 方案](/docs/teams) 適用於符合資格的直接線上團隊，無論是否有 Google Workspace；轉售帳戶與淨額條款帳單尚不提供）。在這些方案中，Google 預設不會使用你的公司資料訓練 AI 模型。
- **Gemini Enterprise 與 Google Cloud 專案**：受以下項目規範 [Google Cloud 服務條款](https://cloud.google.com/terms).

上一個
指令速查表

下一步
依用量付費（Gemini API）

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
