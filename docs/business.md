商務總覽
應用程式
Antigravity 應用程式
業務
商務總覽 Antigravity App 商務
Antigravity 應用程式
# 適用於商務與企業的 Antigravity

標題為「適用於企業的 Antigravity」的區段

在下列平台上為您的團隊或組織部署 Google Antigravity **Antigravity 應用程式**, **Antigravity CLI（`agy`)**, **[IDE 擴充功能](/docs/ide/extensions)**，與 **[Python SDK](/docs/sdk/overview)** 具備集中式管理員控制與隱私保護。

## 哪個選項適合我的團隊？

標題為「哪個選項適合我的團隊？」的區段

- **中小型團隊（最多 200 個席次、可預測的月帳單、無需 Google Cloud 設定）**：選擇 **[Gemini Team 方案](/docs/teams)** (**Team Standard** 或 **Team Premium**；請參閱 [方案與定價](/pricing?tab=business)).
- **希望席位費為 $0 且完全不需設定 Google Cloud 的既有 Google Workspace 組織**：選擇 **[Google Workspace pay-as-you-go](/docs/workspace#set-up-pay-as-you-go)** 並在 Gemini Admin Console 中共用預付額度。
- **大型組織、轉售／開立發票計費、共用配額，或 HIPAA、DRZ、VPC-SC 與 BYOID**：選擇 **[Gemini Enterprise 方案](/docs/enterprise)** （席位授權或 $0 席位隨用隨付；請參閱 [方案與定價](/pricing?tab=business)).
- **開發人員、CI/CD 管線，或無組織席位的直接依權杖計費**：選擇 **[依用量付費（Gemini API）](/docs/gemini-api)** （透過 Google Cloud 或 Google AI Studio 支付 $0 席位費用；請參閱 [API 定價](/pricing?tab=api)).

Gemini Team 方案

Gemini Admin Console 中的每席次配額（Team Standard 或 Team Premium，最多 200 個席次），無需 Google Cloud 設定。
Google Workspace 帳號

Workspace 依用量付費預付點數（$0 席位費、無席位上限、無需 Google Cloud 專案）與 Workspace 相容性。
Gemini Enterprise 方案

不限席位、共用 7 天配額或依用量付費，以及完整的 Google Cloud 安全性與合規治理。
依用量付費（Gemini API）

透過 Gemini Platform API（Google Cloud）或 Gemini API 金鑰（Google AI Studio）依權杖計費，席次費用為 $0。
## 比較商務存取選項

標題為「比較企業存取選項」的區段

| 詳細資料 | [Gemini Team 方案](/docs/teams) | [Google Workspace pay-as-you-go](/docs/workspace#set-up-pay-as-you-go) | [Gemini Enterprise 方案](/docs/enterprise) | [依用量付費（Gemini API）](/docs/gemini-api) |
| --- | --- | --- | --- | --- |
| **席次與資格** | 最多 **200 個席位** *（符合資格的直接線上團隊，無論是否使用 Workspace；不含轉售與淨額條款計費）* | **無席次費，無席次上限** *（付費的直接線上刷卡 Workspace Business/Enterprise 組織）* | **無限席位** *（包括轉售與開立發票的帳戶）* | **無席次費** *（開發人員、CI/CD、CLI 和 SDK）* |
| **帳單與用量** | 每席次訂閱（**Team Standard**，或 **Team Premium** 含 5x 用量）；每位使用者 5 小時與每週配額（[查看定價](/pricing?tab=business)) | **$0 席位費用**；僅依用量，透過共用的 **預付點數** *(選用的自動儲值）* | 每席次授權 *（共用的 7 天配額 + 選用的超額用量）* 或 **$0 席位隨用隨付** ([查看定價](/pricing?tab=business)) | **$0 席位費用**；依權杖計費的 Cloud Billing 或 Google AI Studio ([查看定價](/pricing?tab=api)) |
| **管理主控台** | [Gemini Admin Console](/docs/business/gemini-admin-console) *（免 Google Cloud 設定）* | [Gemini Admin Console](/docs/business/gemini-admin-console) *（免 Google Cloud 設定）* | [Gemini Admin Console](/docs/business/gemini-admin-console) *(無需設定 GCP)* 或 **Google Cloud 控制台** *(BYOID、DRZ、VPC-SC、Audit Logs、HIPAA)* | Google Cloud 主控台（`Gemini Platform API`）或 Google AI Studio（`Gemini API`) |
| **模型** | Gemini Neon、Carbon、Helium、Hydrogen 與 [Orchestrator](/docs/models#orchestrator)；Claude Sonnet 5.5 與 Opus 5.5 透過預付點數 ([常見問題](/docs/faq#how-can-i-access-third-party-models-with-a-work-account)) | Gemini Neon、Carbon、Helium、Hydrogen 與 [Orchestrator](/docs/models#orchestrator)；Claude Sonnet 5.5 與 Opus 5.5 透過 **允許的模型** | Gemini Neon、Carbon、Helium、Hydrogen、 [Orchestrator](/docs/models#orchestrator)，加上 **Gemini Argon** 和 **Gemini 3.8 Flash** *（Cloud 主控台；Team 或 Workspace 不適用）*；Claude 5.5 透過 [選擇加入](/docs/business/models) | **Google Cloud：** Gemini *（包括 Gemini Argon）*、Orchestrator 與 Model Garden Claude
**AI Studio 金鑰：** 僅限 Gemini 模型 |
| **條款與資料使用** | [Antigravity 條款](/terms) *(公司資料預設不用於訓練）* | [Antigravity 條款](/terms) *(公司資料預設不用於訓練）* | [Google Cloud 條款](https://cloud.google.com/terms) *（不用於訓練）* | **Google Cloud：** [Google Cloud 條款](https://cloud.google.com/terms) *（不用於訓練）*
**AI Studio：** [Gemini API 附加條款](https://ai.google.dev/gemini-api/terms) |

## 支援的介面與共用工作流程

標題為「支援的介面與共用工作流程」的區段

商務與企業帳戶使用主要文件所載的相同核心工作流程，並在其上疊加組織政策：

- **支援的用戶端**: 在以下位置運作 **[Antigravity 應用程式](/docs/overview)**, **[Antigravity CLI（`agy`)](/docs/cli/using)** (互動式與 [無介面 `agy -p`](/docs/cli/headless)), **[IDE 擴充功能](/docs/ide/extensions)** （VS Code、Visual Studio、Eclipse、JetBrains IDE、Android Studio、Zed 和 Xcode），以及 **[Python SDK](/docs/sdk/overview)**.
- **Web 與行動裝置（[遠端控制](/docs/remote-control) 和 [遠端代理](/docs/remote-agents#availability))**：適用於符合資格的 **Gemini Team 方案** 和 **Google Workspace pay-as-you-go** 當管理員啟用時 *(預設關閉; 請參閱 [遠端功能需求](/docs/business/gemini-admin-console#remote-features))*. **Antigravity Web** 和 **Antigravity Mobile** 在以下不受支援 **Gemini 企業版** 帳戶。
- **工作帳戶不支援**：獨立 **Antigravity IDE** 僅適用於個人 Google 帳戶。
- **相同的核心代理功能**：使用 [專案](/docs/projects), Git worktree、 [提及](/docs/at-mentions), [產出物](/docs/artifacts), [技能](/docs/skills), [規則](/docs/rules), [子代理](/docs/subagents), [外掛程式](/docs/plugins), 以及多代理指令（[`/plan`](/docs/plan), [`/boost`](/docs/boost), [`/teamwork`](/docs/teamwork), [`/swarm`](/docs/swarm)）——由管理員規範 [MCP 允許清單](/docs/mcp), [`/browser`](/docs/browser), [沙箱化](/docs/permissions)，與 [模型政策](/docs/business/models).

## 管理、安全性與參考資料

標題為「管理、安全性與參考」的區段

管理 **Gemini Team 方案**, **Workspace 隨用隨付**, 以及某些 **Gemini 企業版** 未在 Google Cloud 主控台中管理的方案，位於 **[Gemini Admin Console](/docs/business/gemini-admin-console)**. 如需 **Google Cloud 管理** 部署，請使用下方的參考指南：

Gemini Admin Console

設定權限預設集、瀏覽器與 MCP 控制項、Remote Control、Hosted 遠端代理、允許的模型與預付額度。
驗證

讓開發人員透過 Google Cloud SSO、Workforce Identity Federation (BYOID)、無頭 ADC 或 API 金鑰登入。
Google Cloud 控制台

設定沙箱、檔案、瀏覽器、MCP 與多代理控制項、提示詞稽核記錄，以及 VPC Service Controls。
模型與混合執行

審查包含的 Gemini 模型、啟用 Anthropic Claude 合作夥伴模型，並設定推理強度。
網路與端點

設定 global、us 與 eu 區域端點、防火牆/mTLS 允許清單，以及 Private Service Connect。
疑難排解

修復缺少的授權、服務代理錯誤、區域 PSC 憑證不相符，並收集支援記錄。
下一步
Gemini Team 方案

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
