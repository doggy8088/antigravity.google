Gemini Admin Console
應用程式
Antigravity 應用程式
業務
Gemini Admin Console Antigravity App 商務版
Antigravity 應用程式
# Gemini Admin Console

標題為「Gemini 管理主控台」的區段

The **[Gemini Admin Console（`gemini.admin.google.com`)](https://gemini.admin.google.com)** 是共用的管理介面，用於跨 Gemini Team 方案、Google Workspace 隨用隨付，以及某些未在 Google Cloud 主控台中管理的 Gemini Enterprise 方案管理 Antigravity。請注意，它也可用於管理 Gemini for business 的日常管理工作。對於 Workspace 帳戶層級工作（新增使用者、群組、Workspace 管理員角色，以及啟用 Google Cloud Platform 或其他 Google 服務），請繼續使用 [Google Admin 主控台（`admin.google.com`)](https://admin.google.com) (請參閱 [Gemini Team 管理員指南](https://docs.cloud.google.com/gemini-enterprise/client/team/admin) 和 [關於 Gemini Admin Console](https://knowledge.workspace.google.com/admin/generative-ai/gemini-for-business/about-the-gemini-admin-console)).

開啟 **開發人員工具 > Antigravity** （或 **Antigravity** 直接位於左側導覽中，適用於僅使用 Antigravity 的組織），位於 [`gemini.admin.google.com/antigravity`](https://gemini.admin.google.com/antigravity).

## 服務存取

標題為「服務存取」的區段

| 方案或設定 | 在何處管理它 |
| --- | --- |
| **Gemini Team 方案與 Workspace pay-as-you-go** | 在以下位置管理服務存取權 [Google Admin 主控台](https://admin.google.com) 下方 **應用程式 > 其他 Google 服務 > Google Cloud Platform > AI 開發者工具設定**。允許存取 **AI 開發人員工具** (預設啟用, 除非關閉). 使用者接受 [Antigravity 服務條款](/terms) 首次登入時在應用程式內。 |
| **Gemini Enterprise（Gemini Admin Console）** | 對於在 Gemini Admin Console 中管理的 Gemini Enterprise 方案一律啟用。 |
| **政策** | 三種方案的安全性、功能與模型政策皆位於下方的 Gemini Admin Console。所有政策皆適用於整個組織，範圍為 **5 分鐘**、或在開發人員重新啟動 Antigravity 時立即生效。 |
| **關閉 Antigravity** | 工作區超級管理員不應停用 **Gemini 企業版** 服務，位於 [Google Admin 主控台](https://admin.google.com) 僅用於關閉 Antigravity。 |

## 安全性與本機用戶端政策

標題為「安全性與本機用戶端政策」的區段

### 權限預設集

「權限預設集」章節

設定最寬鬆的 **權限預設** 開發人員可選取：

| 預設集 | 沙箱 | 行為 |
| --- | --- | --- |
| **要求審查** | 開啟 | 未沙箱化的指令與工作區外檔案存取需要核准。 |
| **自動** *（預設）* | 開啟 | 未使用沙箱指令的背景安全檢查；存取工作區以外檔案需要核准。 |
| **Turbo** | 關閉 | 終端機指令、工作區外檔案存取，以及允許的 MCP 與瀏覽器動作會自動執行。 |

Antigravity App 中的開發人員可選擇所選預設集或更嚴格的預設集（萬用字元 allow 規則會在下列層級以下被移除 **Turbo**). 當主機沒有沙箱時, **要求審查** 和 **自動** 在每個指令前詢問。在 Antigravity CLI 中， `auto` 模式尚不適用於組織管理的帳戶，因此 **要求審查** 和 **自動** 強制執行沙箱化執行，並在沙箱與工作區外顯示提示詞。

### 瀏覽器與 MCP

標題為「瀏覽器與 MCP」的區段

- **瀏覽器存取**：開啟 **瀏覽器** 開啟或關閉 *(預設啟用)*，設定 **瀏覽器 JavaScript** (**已停用**, **要求審查**，或 **允許** [預設]——適用於以 Chrome 為基礎的 `/browser` 工作階段），並使用下列項目限制代理導覽 **允許的 URL**. 同時控制 [內建瀏覽器與瀏覽器代理](/docs/browser) 在 Antigravity App 與 Chrome DevTools 中 `/browser` 存取權。
- **MCP 伺服器**：開啟 **MCP 伺服器** 開啟或關閉，並可選擇 **允許的伺服器設定** JSON 允許清單。

### 外掛程式

章節標題為「外掛程式」

開啟 **Gemini 企業版** 在 Gemini Admin Console 中管理的方案， **外掛程式** 卡片控制項 [代理外掛程式](/docs/plugins) 與市集存取權 *（兩者預設皆啟用）*:

- **允許外掛程式**：允許或封鎖開發人員新增封裝代理、技能與連接器的外掛程式。
- **市集**：允許或封鎖開發人員瀏覽並安裝來自以下來源的外掛程式 [市集](/docs/marketplace).

### 語音聽寫

標題為「語音聽寫」的章節

內建語音聽寫可在 Antigravity App 與下列平台使用 [Antigravity CLI](/docs/cli/commands/voice) (`v1.6.0+`）用於 **Gemini 企業版** 方案，並在 Gemini 管理控制台中管理。語音聽寫一律開啟，沒有獨立的管理員切換開關，也不受模型允許清單控制。

語音聽寫已在以下位置正式推出 [Cloud Data Processing Addendum (CDPA)](https://cloud.google.com/terms/data-processing-addendum): 僅傳送音訊（不包含聊天與編輯器上下文），錄音限制為 **5 分鐘**, 且音訊不會在轉錄後保留. 語音聽寫在檢查 TLS 流量的企業 Proxy 後方可能無法運作, 若該 Proxy 僅使用 HTTP/1.1.

## 遠端功能

標題為「遠端功能」的區段

適用於符合資格的 **[Gemini Team 方案](/docs/teams)** 和 **[Google Workspace pay-as-you-go](/docs/workspace#pay-as-you-go-eligibility)** (已開啟隨用隨付) 當管理員啟用時。本機用戶端需要 Antigravity App `2.40.0` 或更新版本，或 Antigravity CLI `1.5.28` 或更新版本（網路版無最低版本要求； [Antigravity Mobile](/docs/mobile/overview/#eligibility) 支援 Android、iOS 與 iPadOS 上符合資格的工作帳戶）。這些功能、Antigravity Web 與 Antigravity Mobile 不支援下列項目 **Gemini 企業版** 帳戶。

| 控制 | 預設 | 行為 |
| --- | --- | --- |
| **[遠端控制](/docs/remote-control)** | 關閉 | 允許或封鎖從 web 遠端控制本機 Antigravity 工作階段（`antigravity.google.com`）與 [Antigravity Mobile](/docs/mobile/overview). 關閉時，反向通道與遠端交接選項會停用。 |
| **[託管遠端代理](/docs/remote-agents)** | 關閉 | 允許或封鎖跨 App、CLI、web 的雲端託管遠端代理對話（`antigravity.google.com/remote`), 和 Antigravity Mobile. 需要 **Google Cloud Platform** 和 **額外的 Google 服務** (無個別控制) 已在 Google 管理主控台中啟用. |
| **遠端代理權限預設** | — | 獨立限制雲端託管遠端代理可使用的最寬鬆預設（**要求審查**, **自動**，或 **Turbo**). |

## 模型可用性

標題為「模型可用性」的區段

在 **允許的模型**, 選擇開發人員可存取的模型：

| 設定 | 包含的模型 |
| --- | --- |
| **所有 Gemini 模型** *（預設）* | 第一方 Gemini 模型（**Gemini Carbon**, **Gemini Neon**, **Gemini Helium**，與 **Gemini Hydrogen**). *(**Gemini Argon** 僅可在 Google Cloud 主控台與 Gemini Platform API 中使用。）* |
| **所有模型，包括第三方模型** | 第一方 Gemini 模型以及 **Claude Sonnet 5.5（thinking）** 和 **Claude Opus 5.5（thinking）** *（預設關閉；需要隨用隨付）*:
• **Gemini Team 方案與 Google Workspace 隨用隨付**：使用以下項目的預付點數 [Antigravity 服務條款](/terms) （無需另外點選接受 Anthropic 條款）。
• **Gemini Enterprise（Gemini Admin Console）**：開啟 **允許所有模型** 或其下的個別模型 **第三方模型（Anthropic）**，啟用隨用隨付，並接受 Anthropic 的 Google Cloud 第三方模型條款。 |
| **僅選取的模型** | 允許特定模型與思考等級；不允許的模型會從模型選擇器中移除。 |

**[Orchestrator](/docs/models#orchestrator)** 會自動出現在 App 與 CLI 的以下位置 **所有 Gemini 模型** 和 **所有模型，包括第三方模型** (並在 **僅選取的模型** 在 Gemini Enterprise 上，只要至少允許一個符合資格的規劃模型與一個符合資格的執行模型）。自訂規劃與執行選取可在本機工作階段中使用，適用於 **Antigravity 應用程式 `v2.40.0+`** 和 **CLI `v1.5.28+`**.

## 用量、支出與預付點數

標題為「用量、支出與預付點數」的區段

在以下位置追蹤貴組織的點數餘額與支出 **用量 & 花費** 和 **帳單** 於 [Gemini Admin Console](https://gemini.admin.google.com):

![Gemini Admin Console 中 Acme Corp 的 Usage & spend 頁面，顯示 Pay-as-you-go 用量已開啟、預付點數餘額 $100.00、自動加值已啟用，以及 Buy credits 動作](/assets/image/docs/enterprise/workspace-gac-paygo.png)

| 主題 | 詳細資料 |
| --- | --- |
| **每位使用者的配額活動** *(Gemini Team 方案)* | 檢視接近或達到 5 小時或每週配額限制的使用者即時人數，以及顯示已用百分比、隨用隨付溢出狀態與本機重設時間的每位使用者表格（即使隨用隨付關閉時也看得到；僅以百分比顯示，不顯示金額或權杖數量）。 |
| **餘額與購買項目** | 檢視剩餘的預付額度與組織層級支出總額（無法提供每位使用者與每項產品的金額／權杖明細），並點選 **購買額度** 儲值。 |
| **額度條款** | 預付點數到期 **1 年** 購買後，概不退款（以下允許的情形除外） [補充付費點數條款](https://cloud.google.com/terms/supplemental-paid-credit)), 並與 Google Workspace 分開計費（請參閱 [管理預付額度](https://docs.cloud.google.com/gemini/enterprise/docs/manage-prepaid-credits)). 非同步扣除可能導致短暫的負餘額, 必須先清償才能繼續使用. |
| **每月支出上限** | 為自動重新載入設定每月上限，以限制補充金額。Workspace 預付點數不提供每專案與每使用者支出上限。 |
| **組織使用量上限** | 新導入組織的上限一開始較保守，並會隨著帳單記錄累積自動提高。 |

## 相關指南

標題為「相關指南」的區段

Gemini Team 方案

設定 Gemini Team Standard 或 Team Premium（最多 200 個席位），每位使用者用量與 Gemini 代理共用。
Google Workspace 帳號

啟用 Workspace pay-as-you-go 預付額度、檢查版本資格，並讓開發人員完成導入。
Gemini Enterprise 方案

比較 Gemini Enterprise 的 Gemini Admin Console 與 Google Cloud 主控台部署。
Google Cloud 控制台

設定 Google Cloud 主控台 AI 開發者工具政策、VPC Service Controls 與 Cloud Audit Logs。
上一個
Gemini Enterprise 方案

下一步
驗證

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
