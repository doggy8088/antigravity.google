模型與混合執行
應用程式
Antigravity 應用程式
業務
模型與混合執行 Antigravity App 企業版
Antigravity 應用程式
# 模型與混合執行

標題為「模型與混合執行」的區段

設定組織中開發者可使用哪些第一方 Gemini 與第三方合作夥伴模型，並了解 Antigravity 如何跨模型協調推理與背景任務。

## 企業與商務方案支援的模型

標題為「企業方案支援的模型」的區段

- **所有商務方案** (**[Gemini Team 方案](/docs/teams)**, **[Workspace 隨用隨付](/docs/workspace)**，與 **[Gemini 企業版](/docs/enterprise)**):  **第一方 Gemini**: **Gemini Neon**, **Gemini Carbon**, **Gemini Helium**, **Gemini Hydrogen**，與 **[Orchestrator](/docs/models#orchestrator)** *(動態配對已啟用的規劃器與執行器模型)*. **第三方模型**: **Claude Sonnet 5.5（thinking）** 和 **Claude Opus 5.5（thinking）** *（透過隨用隨付，於 [Gemini Admin Console](/docs/business/gemini-admin-console)——在 Team/Workspace 上使用預付額度，或在 Gemini Enterprise 上適用 Google Cloud Anthropic 條款——或在 Enterprise 上選擇加入 Google Cloud 主控台；請參閱 [常見問題](/docs/faq#how-can-i-access-third-party-models-with-a-work-account))*.
- **僅限 Gemini Enterprise** *(專屬於 **[Gemini Enterprise 方案](/docs/enterprise)**; 不適用於 Gemini Team 方案或 Workspace 隨用隨付）*: **Gemini Argon** 和 **Gemini 3.8 Flash**.

### Gemini Enterprise 模型清單

標題為「Gemini Enterprise 模型清單」的區段

下表列出所有 **Gemini 企業版** 模型及其 CLI / API 識別碼：

| 模型 | CLI / API 識別碼 | 企業版 |
| --- | --- | --- |
| ![](/assets/image/icons/models/gemini.png)[Gemini Neon](/blog/gemini-4-neon-in-google-antigravity) | `gemini-4-neon` | ✅ |
| ![](/assets/image/icons/models/gemini.png)[Gemini Carbon](/blog/gemini-4-carbon-in-google-antigravity) | `gemini-4-carbon` | ✅ |
| ![](/assets/image/icons/models/gemini.png)[Gemini Helium](/blog/gemini-helium-in-google-antigravity) | `gemini-helium` | ✅ |
| ![](/assets/image/icons/models/gemini.png)[Gemini Hydrogen](/blog/gemini-4-hydrogen-in-google-antigravity) | `gemini-4-hydrogen` | ✅ |
| [Orchestrator](/docs/models#orchestrator) | `gemini-pro-orchestrator` | ✅† |
| ![](/assets/image/icons/models/gemini.png)[Gemini Argon](/blog/gemini-4-argon-in-google-antigravity) | `gemini-4-argon` | ✅ |
| ![](/assets/image/icons/models/gemini.png)[Gemini 3.8 Flash](/blog/gemini-3-8-flash-in-google-antigravity) | `gemini-3.8-flash` | ✅ |
| ![](/assets/image/icons/models/gemini.png)[Gemini 3.7 Flash](/blog/gemini-3-7-flash-in-google-antigravity) | `gemini-3.7-flash` | ✅ |
| ![](/assets/image/icons/models/gemini.png)[Gemini 3.6 Flash](/blog/gemini-3-6-flash-in-google-antigravity) | `gemini-3.6-flash` | ✅ |
| ![](/assets/image/icons/models/gemini.png)[Gemini 3.1 Pro](/blog/gemini-3-1-pro-in-google-antigravity) | `gemini-3.1-pro-preview` | ✅ |
| ![](/assets/image/icons/models/claude.svg)[Claude Sonnet 5.5（thinking）](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/sonnet-5-5) | `claude-sonnet-5-5-<level>`* | ✅** |
| ![](/assets/image/icons/models/claude.svg)[Claude Opus 5.5（thinking）](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/opus-5-5) | `claude-opus-5-5-<level>`* | ✅** |

* 提供四種思考層級（<層級>）：low、medium（預設值）、high 與 max（例如 claude-opus-5-5-high 或 claude-sonnet-5-5-max）。

** 預設關閉；需要 [管理員選擇加入](https://docs.cloud.google.com/gemini/enterprise/docs/ai-developer-tools-settings#enable-third-party-models) 與隨用隨付帳單。可在以下管理的 Gemini Enterprise 上使用 **Google Cloud 控制台** （包含 **超過配額的依用量付費用量** 先在 Standard 與 Plus 上啟用）或在 **Gemini Admin Console** （啟用隨用隨付並接受 Anthropic 的 Google Cloud 第三方條款後），在透過 Model Garden 使用 Pay As You Go 的 Google Cloud 專案上，以及在 **Gemini Team 方案** 和 **Google Workspace pay-as-you-go** 透過 Gemini 管理控制台中的預付點數。第一方 Gemini 模型預設啟用；Gemini Team 方案、Workspace 隨用隨付與 Gemini 管理控制台部署包含 Gemini Neon、Gemini Carbon、Gemini Helium 與 Gemini Hydrogen（以及 Orchestrator），而 Gemini Argon 與 Gemini 3.8 Flash 僅可在 Google Cloud 控制台與 Gemini Platform API 中使用。

† 在 Gemini Enterprise、Google Cloud 專案隨用隨付、ADC、Gemini Team 方案與 Google Workspace 隨用隨付中，Orchestrator 會從管理員啟用的目錄動態解析規劃器與執行器模型（預設為 Gemini Neon (High) 與 Gemini Helium (High)，或在 Gemini Helium 不可用時使用 Gemini Hydrogen (High)'不可用），並在 App v2.40.0+ 與 CLI v1.5.28+ 的本機 App 與 CLI 工作階段中支援自訂選擇。Gemini Enterprise、Google Cloud 專案隨用隨付與 ADC 上的較舊版本會回復為 Gemini Carbon（High）與 Gemini Hydrogen（High）。

## 選取模型與思考層級

「選擇模型與思考層級」章節

你的管理員啟用後，模型會自動出現在你的用戶端中：

[Antigravity 應用程式與 IDE](#tab-panel-282)[Antigravity CLI](#tab-panel-283)[Orchestrator](#tab-panel-284)Antigravity 應用程式與 IDE[標題為「Antigravity App 與 IDE」的區段](#sr-tab-1)開啟 **模型選擇器** 於聊天撰寫器選擇您偏好的模型（第三方模型顯示於 下） **其他模型**).**Anthropic Claude Opus 5.5** 和 **Anthropic Claude Sonnet 5.5** 提供四種思考層級——`Low`, `Medium` （預設值）， `High`，與 `Max`—在選取器中顯示為個別項目（例如， **Claude Opus 5.5（High）**). 較高層級允許對複雜任務進行更深入的推理，並消耗更多權杖。Antigravity CLI[「Antigravity CLI」章節](#sr-tab-2)使用以下方式開始工作階段 `--model` 或在工作階段中途使用以下方式切換： `/model`:`agy --model claude-opus-5-5-medium
agy --model claude-sonnet-5-5-medium`或使用以下指定基礎模型 ID `--effort` （或 `/effort` 工作階段中途）設定推理層級（`low`, `medium`, `high`，或 `max` 用於 Claude 5.5； `xhigh` 支援於 Gemini Neon、Gemini Helium 與 Gemini Hydrogen）：`agy --model claude-opus-5-5 --effort high
agy --model claude-sonnet-5-5 --effort high`Orchestrator[標題為「Orchestrator」的章節](#sr-tab-3)**[Orchestrator](/docs/models#orchestrator)** (`gemini-pro-orchestrator`) 會自動出現在 **Antigravity 應用程式** 和 **Antigravity CLI** (`agy --model gemini-pro-orchestrator`) 每當你的帳戶已啟用符合資格的規劃器與執行器模型時. 它支援跨 **Gemini 企業版**, **Google Cloud 專案 pay-as-you-go**, **[Application Default Credentials (ADC)](/docs/business/authentication#application-default-credentials-adc)**, **Gemini Team 方案**，與 **Google Workspace pay-as-you-go**.每個角色都會從管理員啟用的目錄中動態解析，預設為第一個啟用的模型，位於 `High` 思考投入程度（或若下列項目則為最高已啟用投入程度 `High` 無法使用）： **規劃器（協調器模型）**: **Gemini Neon** *（預設）*, **Gemini Carbon**, **Gemini Argon** *(僅限透過 Google Cloud 主控台或 Gemini Platform API 的 Gemini Enterprise)*，或 **Claude Opus 5.5** **執行器模型**: **Gemini Helium** *（預設）*, **Gemini Hydrogen** *(Gemini Helium 無法使用時的備援)*, **Gemini Neon**，或 **Claude Sonnet 5.5** 在支援版本上的本機 App 與 CLI 工作階段中，可在以下位置自訂規劃器與執行器模型及推理層級 **設定** > **模型** *(標示為 **模型 & 用量** 於 `v2.42`)* > **Orchestrator 設定** (或輸入框 **Orchestrator** 子選單），位於 App 中，或位於下列項目下 **Orchestrator** 列，位於 `/model` 在 CLI 中。獨立的 `--effort` 和 `/effort` 不適用於 Orchestrator，因為投入程度依角色設定。 範圍需求與備援**自訂選取版本**需要 **Antigravity 應用程式 `v2.40.0+`** 或 **CLI `v1.5.28+`** 涵蓋上方列出的所有商務與企業版方案。Gemini Enterprise、Google Cloud 專案隨用隨付與 ADC 上的較早版本會改用配對 **Gemini Carbon (`High`)** 與 **Gemini Hydrogen (`High`)**.**Enterprise 與 Google Cloud 隨用隨付方案上的 Gemini Helium**需要 **Antigravity 應用程式 `v2.41.1+`** 或 **CLI `v1.5.32+`** 加上管理員啟用；可於下列項目中使用 `global` 和 `us` 位置。固定於其他區域的組織會退回至 **Gemini Hydrogen** 作為預設執行器。**託管的 Remote Agents**託管環境不提供自訂 Orchestrator 選取 [遠端代理](/docs/remote-agents) (`antigravity.google.com/remote`) 供商務與企業版帳戶使用.

## 架構透明度：混合執行

「架構透明化：混合執行」章節

當您選取 **Anthropic Claude Opus 5.5** 或 **Anthropic Claude Sonnet 5.5**，您選擇的第三方模型會執行所有主要推理、規劃、工具協調與程式碼生成回合。

輕量第一方 Gemini 模型持續在背景運行，用於高頻用戶端協調——例如上下文管理與摘要。這些背景模型消耗第一方權杖，可能產生費用。

## 相關頁面

標題為「相關頁面」的章節

選擇模型（所有方案）

比較個人與企業方案之間的模型可用性與能力。
Gemini Enterprise 設定

在 Google Cloud 主控台的 AI 開發人員工具下，啟用第三方合作夥伴模型。
上一個
企業安全性與治理

下一步
網路與端點

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
