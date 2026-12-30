依用量付費（Gemini API）
應用程式
Antigravity 應用程式
開始使用
依用量付費（Gemini API）Antigravity App 開始使用
Antigravity 應用程式
# 依用量付費（Gemini API）

標題為「依用量付費（Gemini API）」的區段

僅為您消耗的權杖付費——透過 **$0 席位費用** 且無需訂閱——符合 **[方案與定價頁面上的 API 金鑰分頁](/pricing?tab=api)**。選擇適合您工作流程的路徑：

Gemini API（Google AI Studio）

自備透過 Google AI Studio 依權杖計費的個人 Gemini API 金鑰——無需 Google Cloud 專案。

- **適用於**：個人開發人員、快速原型設計、本機 CLI 工作階段與 Python SDK 指令碼。
- **介面**：Antigravity App *（本機聊天、個人帳戶）*、CLI，以及 [Python SDK](/docs/sdk/overview).

[設定 Gemini API 金鑰 →](#gemini-api-google-ai-studio)

Gemini Platform API（Google Cloud）

連接 Google Cloud 專案或依 Cloud Billing 計費的 Cloud API 金鑰，其帳單歸屬為 [Google Cloud 服務條款](https://cloud.google.com/terms).

- **適用於**：團隊、CI/CD、區域端點 (`global`, `us`, `eu`), 遙測關閉，以及 Model Garden 合作夥伴模型（Claude）。
- **介面**：Antigravity App、CLI、 [IDE 擴充功能](/docs/ide/extensions), [Python SDK](/docs/sdk/overview)，以及無頭 ADC。

[連接 Google Cloud 專案 →](#gemini-platform-api-google-cloud)

## 比較這兩條路徑

標題為「比較兩條路徑」的區段

| 詳細資料 | Gemini API（Google AI Studio） | Gemini Platform API（Google Cloud） |
| --- | --- | --- |
| **適用於** | 個人、快速原型製作、本機 CLI 與 SDK 指令碼 | 團隊、正式環境 CI/CD、區域端點與合作夥伴模型 |
| **支援的介面** | Antigravity 應用程式 *（個人帳戶上的本機聊天）*、CLI、Python SDK | Antigravity App、CLI、 [IDE 擴充功能](/docs/ide/extensions)、Python SDK、無頭 ADC |
| **可用模型** | 僅限 Gemini 模型 *（不含 Claude 合作夥伴模型或 Orchestrator）* | Gemini 模型 *（包括 Gemini Argon）*, [Orchestrator](/docs/models#orchestrator)，以及 Model Garden 合作夥伴模型 *（Claude）* |
| **設定與計費** | API 金鑰位於 [Google AI Studio](https://aistudio.google.com/apikey) *（無 Google Cloud 專案）* | Google Cloud 專案 + Cloud Billing（`aiplatform.googleapis.com`），或 Google Cloud API 金鑰 |
| **條款與資料使用** | [Gemini API 附加服務條款](https://ai.google.dev/gemini-api/terms) *（免費與付費 AI Studio 計費層級的資料處理方式不同）* | [Google Cloud 服務條款](https://cloud.google.com/terms) *（關閉遙測；提示詞與程式碼不會用於訓練模型）* |

---

## 路徑 1：Gemini API（Google AI Studio）

標題為「路徑 1：Gemini API（Google AI Studio）」的區段

使用來自以下來源的個人 Gemini API 金鑰 [Google AI Studio](https://aistudio.google.com/apikey) 將權杖用量直接計入您的 Gemini API 帳戶，無需設定 Google Cloud 專案。使用方式受以下規範約束 [Gemini API 附加服務條款](https://ai.google.dev/gemini-api/terms) 並支援 **僅限 Gemini 模型** （不含第三方合作夥伴模型或 Orchestrator）。

[Antigravity 應用程式應用程式](#tab-panel-320)[Antigravity CLICLI](#tab-panel-321)[Antigravity SDKSDK](#tab-panel-322)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1)適用於 **個人 Google 帳戶** 在桌面版 **Antigravity 應用程式** *（不支援 Google Workspace、Gemini Enterprise、Web、Mobile、IDE 擴充功能，或透過 Remote Control 使用）*. **建立 API 金鑰**：在下列位置生成 Gemini API 金鑰 [Google AI Studio](https://aistudio.google.com/apikey). **登入桌面 App**：使用您的個人 Google 帳戶登入。 **在設定中加入您的金鑰**: 開啟 **設定** > **模型** > **API 金鑰**，將您的金鑰貼入 **Gemini API 金鑰**，然後按下 Enter （或按一下欄位外側），將其儲存至您的 OS 認證存放區。 **重新啟動 Antigravity App**：按一下 **重新啟動** 旁邊 **未啟用 — 重新啟動以套用**。重新啟動後，狀態會變更為 **使用中**. 你的 API 金鑰會向以下計費 **本機對話與提交訊息產生** （僅限 Gemini 模型），且在發生速率限制或驗證錯誤時，不會自動切回您的 Antigravity 方案配額。Cloud（遠端）對話與語音功能仍會使用您的 Antigravity 方案。若要切回方案配額，請刪除已儲存的金鑰並重新啟動。金鑰儲存方式與完整限制請參閱 **[使用你自己的 Gemini API 金鑰](/docs/models#bring-your-own-gemini-api-key)**.Antigravity CLI[「Antigravity CLI」章節](#sr-tab-2)執行 **Antigravity CLI（`agy`)** 直接對 Gemini API，不需登入 Google 帳戶——非常適合無頭執行與 CI 管線。  **建立 API 金鑰**：在以下位置產生金鑰 [Google AI Studio](https://aistudio.google.com/apikey).   **選擇加入 Gemini 後端**：新增 `"modelProvider": "gemini"` 至 `~/.gemini/antigravity-cli/settings.json` *(匯出 `GEMINI_API_KEY` 單獨使用而無 `modelProvider` 讓預設帳戶登入保持啟用）*: `{
  "modelProvider": "gemini"
}`   **匯出您的金鑰並啟動 `agy`**：CLI 會讀取 `GEMINI_API_KEY` （不 `GOOGLE_API_KEY`): `export GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
agy` *（選用）* 若要透過自訂的 Gemini 相容端點或 Proxy 傳送請求，也請匯出 `GOOGLE_GEMINI_BASE_URL="https://your-endpoint.example.com"`.  若要回復為帳戶登入或疑難排解 CLI API 金鑰，請參閱 [使用 Gemini API 金鑰](/docs/install?tab=cli#using-a-gemini-api-key).Antigravity SDK[標題為「Antigravity SDK」的區段](#sr-tab-3)匯出 `GEMINI_API_KEY` 並初始化 `LocalAgentConfig()` （或傳入 `api_key` 直接）在 **[Antigravity Python SDK](/docs/sdk/overview)**:`export GEMINI_API_KEY="YOUR_GEMINI_API_KEY"``from google.antigravity import Agent, LocalAgentConfig

config = LocalAgentConfig()  # Reads GEMINI_API_KEY, or pass api_key="YOUR_GEMINI_API_KEY"

async with Agent(config) as agent:
    response = await agent.chat("Summarize the architecture of this repo.")
    print(await response.text())`如需模型目標與自訂端點，請參閱 [模型與設定](/docs/sdk/models).

---

## 路徑 2：Gemini Platform API（Google Cloud）

標題為「路徑 2：Gemini Platform API（Google Cloud）」的區段

連接 Google Cloud 專案，將請求透過下列方式路由 **Gemini Platform API** (`aiplatform.googleapis.com`）位於 [Google Cloud 服務條款](https://cloud.google.com/terms)。遙測已關閉，您的提示詞與程式碼不會用於訓練模型， **Orchestrator** 受支援，且合作夥伴模型（Anthropic Claude）會在 Model Garden 中啟用後自動出現。

### 一次性 Google Cloud 專案設定

標題為「一次性 Google Cloud 專案設定」的區段

專案擁有者或管理員在以下位置一次性完成這些步驟 [Google Cloud 控制台](https://console.cloud.google.com):

1. **選取或建立專案**：選擇現有專案或 [建立新的](https://console.cloud.google.com/projectselector2).
2. **驗證 Cloud Billing**：將專案連結至使用中的 [Cloud Billing 帳戶](https://console.cloud.google.com/billing) 並選擇性地設定 [預算支出警示](https://docs.cloud.google.com/billing/docs/how-to/budgets-spend-caps).
3. **啟用 API**：啟用 [Gemini Platform API（`aiplatform.googleapis.com`)](https://console.cloud.google.com/apis/library/aiplatform.googleapis.com) *（列示為 **Agent Platform API** 在 Google Cloud 主控台中）* 在專案上。
4. **授予 IAM 存取權**：授予每位開發人員 **Agent Platform User** (`roles/aiplatform.user`）專案上的角色（或包含下列權限的自訂角色 `aiplatform.endpoints.predict`).
5. **啟用合作夥伴模型（選用）**：如要使用 Anthropic Claude 模型， [在 Model Garden 中啟用](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/use-partner-models) 適用於您的專案。

### 連接您的用戶端

標題為「連接你的用戶端」的區段

[Antigravity 應用程式應用程式](#tab-panel-323)[Antigravity CLICLI](#tab-panel-324)[Antigravity SDKSDK](#tab-panel-325)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-4)運作於 **Antigravity 應用程式** 和 **[IDE 擴充功能](/docs/ide/extensions)** （VS Code、Visual Studio、Eclipse、JetBrains IDE、Android Studio、Zed 和 Xcode）：  **使用 Google 登入** 按一下 **使用 Google 繼續** 並在瀏覽器中驗證身分。  已經登入了嗎？開啟 **設定 > 帳號** 並按一下 **管理** 旁邊 **你的方案**.    **選擇 Google Cloud 專案帳單** 開啟 **選取方案**，按一下 **使用 Google Cloud 專案 ID** 並選取 **Gemini Platform API**.   **輸入您的專案 ID 與多區域**  **提供 Google Cloud 專案**：選擇或輸入您的 **專案 ID** (不是專案顯示名稱）。 **選擇區域**：挑選 **全域**, **美國**，或 **歐洲** （單一可用區區域，例如 `us-central1` 在此未使用）。 按一下 **下一步**.  ![Antigravity App 的 Use a Google Cloud project ID 畫面，已選取 Gemini platform API，顯示 Provide Google Cloud Project 設為 acme-cloud-prod，以及 Global、United States 與 Europe 的 Choose Region 選項](/assets/image/docs/enterprise/select-billing-model-paygo.png)  若之後要切換專案或區域，請開啟 **設定 > 帳戶 > 管理**.Antigravity CLI[「Antigravity CLI」章節](#sr-tab-5)**互動式登入：** **開始新的登入**：執行 `agy` （執行 `/logout` 若你已登入，請先執行）。 **選擇隨用隨付**：選取 **使用 Google 繼續**，完成瀏覽器登入，然後選取 **其他計費選項** → **隨用隨付**. **輸入您的專案與區域**：輸入您的 **Google Cloud 專案 ID** 並選擇 `global`, `us`，或 `eu`. 若之後要切換專案或區域，請執行 `/logout` 並再次登入。**Headless 伺服器與 CI（Application Default Credentials）：**對於沒有瀏覽器 OAuth 的自動化環境，請透過下列方式驗證身分 [Application Default Credentials](/docs/business/authentication#application-default-credentials-adc):`gcloud auth application-default login --project YOUR_PROJECT_ID
export AGY_ADC_AUTH=true
export GOOGLE_CLOUD_LOCATION="global" # or "us" / "eu"
agy`Antigravity SDK[標題為「Antigravity SDK」的區段](#sr-tab-6)在 **[Antigravity Python SDK](/docs/sdk/overview)**，選擇 **標準模式** （Google Cloud 專案 + ADC，建議團隊使用）或 **Google Cloud API 金鑰** 適用於 **Gemini Platform API** （標準的專案綁定金鑰或個人 **Express Mode** 金鑰，無 `gcloud` 登入）：**標準模式（Google Cloud 專案 + ADC）：**透過以下方式驗證身分 [Application Default Credentials](/docs/business/authentication#application-default-credentials-adc)，然後傳遞 `vertex=True` 搭配您的專案與位置：`gcloud auth application-default login --project YOUR_PROJECT_ID``from google.antigravity import Agent, LocalAgentConfig

config = LocalAgentConfig(
    vertex=True,
    project="your-google-cloud-project",
    location="global",  # or "us" / "eu" (or a regional endpoint)
)`**Google Cloud API 金鑰（綁定專案或 Gemini Platform API Express Mode）：**  **建立 Google Cloud API 金鑰**：遵循 [取得 Google Cloud API 金鑰](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/start/api-keys?usertype=expressmode):  **Google Workspace 或現有的 Google Cloud 帳戶**：選取 **我是現有 Google Cloud 使用者，擁有計費帳戶** 以建立與您的專案綁定的標準 Google Cloud API 金鑰。 **個人 `@gmail.com` 帳戶（Express Mode）**：建立無專案的 **Express Mode** 用於快速上手的 API 金鑰，無需設定 Google Cloud 專案。    **通過 `vertex=True` 與 `api_key`**: `from google.antigravity import Agent, LocalAgentConfig

config = LocalAgentConfig(
    vertex=True,
    api_key="YOUR_GOOGLE_CLOUD_API_KEY",
)

async with Agent(config) as agent:
    response = await agent.chat("Summarize the architecture of this repo.")
    print(await response.text())`

---

## 疑難排解

「疑難排解」章節

- **權限 `aiplatform.endpoints.predict` 拒絕**：請專案管理員授予您的帳戶 **Agent Platform User** (`roles/aiplatform.user`) 專案上的 IAM 角色，並確認 Cloud Billing 與 `aiplatform.googleapis.com` 皆已啟用。
- **所選模型在所選地區不受支援**：某些預覽版模型與圖片生成僅可在以下位置使用 `global`。登出後使用以下方式重新登入 `global`，或選擇另一個模型（請參閱 [區域端點](/docs/business/networking#regional-endpoints)).
- **Anthropic Claude 模型未出現**：在 Google Cloud 專案上，Antigravity 僅顯示在下列位置啟用的合作夥伴模型 [Model Garden](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/use-partner-models)。Google AI Studio API 金鑰僅支援 Gemini 模型。
- **`GEMINI_API_KEY` 未生效**：在 CLI 中，驗證 `"modelProvider": "gemini"` 在以下中設定 `~/.gemini/antigravity-cli/settings.json`。在桌面版 App 中，按一下 **重新啟動** 於 **設定** > **模型** > **API 金鑰** 儲存或變更金鑰之後。

## 相關頁面

標題為「相關頁面」的章節

方案與 AI 點數

比較個人 Free、Google AI Pro 與 Ultra 方案、基準配額與 AI 點數超額用量。
商務總覽

比較 Gemini Team 方案、Workspace 依用量付費、Gemini Enterprise 與 Gemini API 選項。
Google Workspace 帳號

在 Gemini Admin Console 中啟用具共用預付額度的 Workspace pay-as-you-go——無需 Google Cloud 專案。
Gemini Enterprise 方案

新增團隊共用配額、集中式管理員控制與 Google Cloud 合規治理。
上一個
方案與 AI 點數

下一步
常見問題

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
