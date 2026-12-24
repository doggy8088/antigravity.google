Gemini Team 方案
應用程式
Antigravity 應用程式
業務
Gemini Team 方案 Antigravity App Business
Antigravity 應用程式
# Gemini Team 方案

標題為「Gemini Team 方案」的區段

**Gemini Team** 方案為組織提供最高 **200 個席位**，可預測的每位使用者 Antigravity 用量，以及集中式管理員控制，位於 **[Gemini Admin Console](https://gemini.admin.google.com)**—不需要 Google Cloud 專案或現有的 Google Workspace 訂閱。

## 方案與包含的用量

標題為「方案與包含的用量」的區段

適用於符合資格的直接線上團隊與企業（無論是否使用 Google Workspace），位於 [支援的區域](/docs/faq#business-and-workspace-regional-availability) 高達 **200 個席位** Standard 與 Premium 合併計算（請參閱 [方案與定價](/pricing?tab=business)):

Team Standard

每席位訂閱，附每位使用者配額（與 Gemini 代理共用），適合剛起步的團隊。

[購買 Team Standard →](https://workspace.google.com/solutions/routing?uj=agy&uj=entrypoint-xpaxs-agymarketinggtstandard)

Team Premium

每席位訂閱，附 **5 倍用量** 每位使用者，適用於高流量工程團隊。

[購買 Team Premium →](https://workspace.google.com/solutions/routing?uj=agy&uj=entrypoint-xpaxs-agymarketinggtpremium)

| 功能 | 運作方式 |
| --- | --- |
| **5 小時與每週配額** | 每個授權席位均包含獨立的 **5-hour** 和 **每週** Gemini 配額由 Antigravity 與 Gemini 代理共用。兩個視窗都會在你送出第一個提示詞時開始，並在到期時重設為已使用 0%（在 Antigravity 中剩餘 100%）。 |
| **查看即時用量** | 開啟 **設定** > **模型** （或 **檢視用量** 在模型選取器中）於 Antigravity App 中，或執行 [`/usage`](/docs/cli/commands/usage) 在 Antigravity CLI 中。請參閱 [模型可用性](/docs/faq#how-do-i-access-third-party-models-with-a-work-account). |
| **隨用隨付超額用量** | 在 Gemini Admin Console 中新增共用預付點數——或使用以下方式疊加 Gemini Team 方案 [Workspace 隨用隨付](/docs/workspace#set-up-pay-as-you-go). 開啟時，達到限制會自動溢出至預付點數；關閉時，請求會暫停，直到顯示的重設時間。 |

## 設定 Gemini Team 方案

標題為「設定 Gemini Team 方案」的區段

1. **訂閱 Team Standard 或 Team Premium** 選擇 **[購買 Team Standard](https://workspace.google.com/solutions/routing?uj=agy&uj=entrypoint-xpaxs-agymarketinggtstandard)** 或 **[購買 Team Premium](https://workspace.google.com/solutions/routing?uj=agy&uj=entrypoint-xpaxs-agymarketinggtpremium)** 並使用您的以下登入 `@yourcompany.com` 工作電子郵件。不需要現有的 Google Workspace 訂閱或 Google Cloud 專案。
2. **確認 Antigravity 存取已開啟** 開啟或關閉 Antigravity 由以下位置管理 [Google Admin 主控台](https://admin.google.com) 下方 **應用程式 > 其他 Google 服務 > Google Cloud Platform > AI 開發者工具設定**。確認允許存取 **AI 開發人員工具** (預設啟用，除非管理員已將其關閉）。
3. **指派席位並設定政策** 開啟 **[Gemini Admin Console](https://gemini.admin.google.com)** 指派席位（合計最多 200 個）並管理 [Antigravity 安全性、功能與模型政策](/docs/business/gemini-admin-console)—包括允許的模型、權限預設（**要求審查**, **自動**，或 **Turbo**), Remote Control、Hosted remote agents、瀏覽器存取與 MCP 伺服器。
4. **登入 Antigravity** 團隊成員安裝支援的用戶端，並使用以下方式登入 **使用 Google 繼續** 使用其 `@yourcompany.com` 帳戶（見 [登入步驟](/docs/workspace#sign-in-with-a-workspace-account)).

## 模型與支援介面

標題為「模型與支援的介面」的區段

| 類別 | 詳細資料 |
| --- | --- |
| **包含的 Gemini 模型** | 基本方案配額涵蓋 **Gemini Neon**, **Gemini Carbon**, **Gemini Helium**, **Gemini Hydrogen**，與 **[Orchestrator](/docs/models#orchestrator)** *(動態配對管理員啟用的規劃器與執行器模型)*. |
| **第三方模型** | **Claude Sonnet 5.5（thinking）** 和 **Claude Opus 5.5（thinking）** 可透過以下使用 **pay-as-you-go** 在 Gemini 管理主控台中啟用預付額度後即可使用（請參閱 [第三方模型常見問題](/docs/faq#how-can-i-access-third-party-models-with-a-work-account)). |
| **僅限企業版的模型** | **Gemini Argon** 和 **Gemini 3.8 Flash** 可在以下使用 [Gemini 企業版](/docs/business/models) 專用。 |
| **支援的用戶端** | **Antigravity 應用程式**, **Antigravity CLI（`agy`)**，與 **[IDE 擴充功能](/docs/ide/extensions)** (VS Code、Visual Studio、Eclipse、JetBrains IDE、Android Studio、Zed 與 Xcode）。 |
| **內建瀏覽器** | 包含 [內建瀏覽器與瀏覽器代理](/docs/browser) 在 Antigravity App 中，預設啟用，除非您的管理員在以下位置將其關閉 [Gemini Admin Console](/docs/business/gemini-admin-console). |
| **遠端功能** | **[遠端控制](/docs/remote-control)** 和 **[遠端代理](/docs/remote-agents)** (`antigravity.google.com/remote` 和 [Antigravity Mobile](/docs/mobile/overview/#eligibility) 在 Android、iOS 與 iPadOS 上）當您的管理員啟用時 *(預設關閉; 請參閱 [遠端功能需求](/docs/business/gemini-admin-console#remote-features))*. |
| **不支援** | 獨立 **Antigravity IDE** 僅適用於個人 Google 帳戶。 |

## 條款與合規範圍

標題為「條款與合規範圍」的區段

Team Standard 與 Team Premium 的用量受以下條款規範 [Antigravity 服務條款](/terms) 和 [Google 的隱私權聲明](/privacy)。預設情況下，貴公司的資料不會用於訓練 AI 模型。 **區域資料駐留 (DRZ)**, **Workforce Identity Federation (BYOID)**, **VPC Service Controls**，自助式 **Cloud Audit Logs** (以及 Cloud Logging 儲存桶上的 CMEK），並 [Google Cloud 合規方案](https://cloud.google.com/security/compliance) 例如 **HIPAA** 在 Gemini Team 方案上不受支援。

## 相關指南

標題為「相關指南」的區段

Google Workspace 帳號

設定 Workspace 隨用隨付預付點數、檢查版本資格，並管理 Gemini Admin Console 設定。
Gemini Enterprise 方案

部署 Gemini Enterprise，享有無限席位、共用配額與 Google Cloud 合規控制。
上一個
總覽

下一步
Google Workspace 帳號

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
