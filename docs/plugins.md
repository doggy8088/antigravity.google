外掛程式
應用程式
Antigravity 應用程式
功能
外掛程式 Antigravity App 功能
Antigravity 應用程式
Antigravity Mobile
Antigravity CLI
IDE 擴充功能
Antigravity IDE
適用於：
Antigravity 應用程式
Antigravity Mobile
Antigravity CLI
IDE 擴充功能
Antigravity IDE
# 外掛程式

「外掛」章節

外掛程式封裝可重複使用的 [技能](/docs/skills), [Model Context Protocol (MCP) 伺服器](/docs/mcp), [自訂代理與子代理](/docs/subagents), [規則](/docs/rules)，與 [生命週期掛鉤](/docs/hooks) 合併為單一 具版本的單位。您可以從以下位置安裝精選外掛程式： [Antigravity Marketplace](/docs/marketplace)，從 GitHub 儲存庫或本機目錄安裝外掛程式，或 [建置並發佈您自己的外掛程式](/docs/build-plugins).

| 目標 | 指南 |
| --- | --- |
| **瀏覽 Marketplace 目錄** | **[市集](/docs/marketplace)** — 探索、安裝並設定 Google 與合作夥伴的外掛，在 App 與 CLI 中皆可使用。 |
| **使用並管理已安裝的外掛程式** | **本頁** — 了解 [外掛隨附的內容](#what-a-plugin-bundles), [如何使用已安裝的外掛程式](#using-installed-plugins)，與 [如何依介面管理外掛程式](#managing-plugins-by-surface). |
| **建置、驗證並發佈外掛** | **[建置外掛](/docs/build-plugins)** — 依照 3 步驟快速入門， `plugin.json` manifest schema、元件撰寫指南， `agy plugin validate`，以及 Marketplace 提交。 |

## 外掛程式包含哪些內容

標題為「What a plugin bundles」的章節

單一外掛程式可以打包自訂元件的任何組合：

| 元件 | 它如何擴充 Antigravity |
| --- | --- |
| **[技能](/docs/skills)** | 任務專屬的工作流程、輔助指令碼與參考文件，依需求載入或透過以下方式明確呼叫 `/<skill-name>`. |
| **[MCP 伺服器](/docs/mcp)** | 遠端 HTTPS 或本機 `stdio` Model Context Protocol 工具伺服器（`<plugin-name>_<server-name>`），包括 OAuth 登入與使用者提示的 API 金鑰變數。 |
| **[自訂代理 & 子代理](/docs/subagents)** | 具備專屬系統提示詞、模型層級與工具許可清單的專門代理，可作為背景子代理執行，或作為您的主要工作階段代理。 |
| **[規則](/docs/rules)** | 持續性的程式設計慣例、架構限制，或檔案 glob 範圍的指示。 |
| **[生命週期掛鉤](/docs/hooks)** | 同步 shell 指令或提示詞評估，用於檢查、封鎖或擴充代理生命週期事件與工具呼叫。 |
| **[邊車](/docs/sidecars#sidecars-in-plugins)** | 背景程序與排程自動化 (僅限 Antigravity App；僅限全域外掛程式)，與 Antigravity 並行執行，並可使用以下方式開始代理對話 `agentapi`. |

## 使用已安裝的外掛程式

標題為「Using installed plugins」的章節

外掛程式安裝並啟用後，其隨附元件會 自動在您所有工作區工作階段中提供：

### 起始提示詞與技能

標題為「Starter prompts and skills」的章節

- **起始提示詞標籤**: 在 Antigravity App 中 (**外掛程式 > Marketplace** 或 **外掛程式 > 已安裝**），開啟外掛程式的詳細頁面 並點選任一 **建議的提示詞標籤** 位於頁面頂部，可立即開始 引導式工作： ![Antigravity 應用程式中的 Dart and Flutter 外掛程式詳細資料檢視，包含「Add」按鈕、入門提示詞、「Overview」、「Skills」、「MCP」、「Agents」與「Rules」分頁，以及此外掛程式的 README](/assets/image/docs/plugins/plugin-card.png)
- **自動載入技能**: 以自然語言描述您的任務。在 工作階段啟動時，Antigravity 只會載入 `name` 和 `description` 每個 已啟用外掛程式技能的內容，並讀取完整的 `SKILL.md` 在提示詞相符時 依需求提供指示。
- **斜線指令呼叫**：輸入 `/<skill-name>` 在對話中（例如， `/dart-add-unit-test` 或 `/hello`）以明確觸發外掛程式技能。

### MCP 工具與憑證設定

標題為「MCP tools and credential setup」的章節

| 情境 | 行為與設定 |
| --- | --- |
| **呼叫 MCP 工具** | 請代理查詢或操作已連接的服務（例如 Firebase、Dart 與 Flutter、Stripe、Datadog、Figma 或 Jira）。內建工具的命名空間為 `<plugin-name>_<server-name>`. |
| **API 金鑰與變數** | CLI 安裝一開始為停用狀態，直到設定必要的變數為止。在下列位置開啟外掛程式 **外掛程式 > 已安裝** （或按下 Space 於 `/plugin` **已安裝**) 以在設定對話框中輸入認證. |
| **OAuth 登入** | 無必要變數的 OAuth 2.0 外掛程式會以啟用狀態安裝，並在首次使用工具時提示透過瀏覽器登入。開啟任何 **需要登入** 外掛程式，位於 **外掛程式 > 已安裝** 登入或管理帳戶（Marketplace 外掛程式會管理自己的登入，且不會顯示於 `~/.gemini/config/mcp_config.json` 或獨立的 **MCP 伺服器**). |

### 自訂代理和子代理

標題為「Custom agents and subagents」的章節

- **自動背景委派** (`subagent: true`, 預設): 主要代理會自動將專門任務 — 例如安全性審查、無障礙稽核或框架遷移 — 委派給內建子代理.
- **選取為主要代理** (`mainAgent: true`, 預設): 選擇代理於 **Antigravity 應用程式** 對話代理選擇器（**外掛程式 > 已安裝 > 自訂代理**），執行 `/agents` 於 **Antigravity CLI**、或從 shell 啟動：

```
# List built-in, workspace, and plugin agents
agy agents

# Start an interactive or headless session with a plugin agent
agy --agent <agent-name>
```

### 規則與生命週期掛鉤

標題為「Rules and lifecycle hooks」的章節

- **規則**: 常駐外掛規則，以及 glob 或模型觸發的規則，會在外掛啟用時自動套用.
- **生命週期掛鉤**: 隨附 `PreToolUse`, `PostToolUse`, `SessionStart`，與 `Stop` 外掛程式啟用期間，掛鉤會在背景自動執行。

### Sidecar 與權限檢閱

標題為「Sidecar 與權限檢閱」的區段

Antigravity App 中的全域外掛程式可封裝背景 Sidecar (`sidecars/<sidecar-name>/sidecar.json`)，其會出現在外掛程式的 **自動化** 分頁，位於下列項目下 **外掛程式 > 已安裝** 並在外掛程式啟用期間 執行。如果封裝的 Sidecar 宣告 `agent_permissions` 或 `arguments`， 新加入的外掛程式會以以下狀態啟動 **已停用** 在你按一下之前，位於 Antigravity App 中 **更多動作** (**⋮**) > **啟用** 於 **外掛程式 > 已安裝** 並完成 該 **檢閱權限** 對話框。如需完整檢閱流程與 `sidecar.json` 設定，請參閱 **[外掛程式中的 Sidecar](/docs/sidecars#sidecars-in-plugins)**.

---

## 依介面管理外掛

「依介面管理外掛」章節

請依照下方說明，在您慣用的介面上安裝、設定、啟用、停用或 解除安裝外掛程式：

[Antigravity 應用程式應用程式](#tab-panel-492)[Antigravity Mobile行動裝置](#tab-panel-493)[Antigravity CLICLI](#tab-panel-494)[Antigravity IDEIDE](#tab-panel-495)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1)在應用程式中瀏覽與管理外掛程式[標題為「在應用程式中瀏覽與管理外掛程式」的章節](#browse-and-manage-plugins-in-the-app)[在 Antigravity 中開啟市集](antigravity://customizations/marketplaces)[瀏覽所有外掛程式](/docs/marketplace/#browse-marketplace-plugins)  開啟 **外掛程式** 下方分頁 **自動化** ，位於左側邊欄（標示為 **自訂項目** 在較早的 2.x 版本中）。   在…之間切換 **市集** (所有可用外掛程式) 以及 **已安裝** (你已安裝的外掛程式, 以及技能、規則、自訂代理和 MCP 伺服器, 位於 **軟體工程** 版面配置）： ![Antigravity App 中「外掛程式」頁面的「已安裝」分頁，包含五個已安裝的外掛程式，其中兩個標示為「需要登入」，位於「技能 & 規則」清單上方](/assets/image/docs/plugins/installed-plugins.png)   於 **市集**，按一下 **+** 在卡片上以安裝，或開啟卡片以檢查其起始提示詞， **總覽**, **技能**, **MCP**, **代理**，與 **規則** 分頁，再按一下 **新增**.   於 **已安裝**，按一下 **⋮** 任何外掛程式旁邊（或開啟其卡片）以啟用、停用或解除安裝它。  如需附螢幕截圖的完整逐步導覽，請參閱 [市集指南](/docs/marketplace).手動外掛安裝[「手動安裝外掛」章節](#manual-plugin-installation)您也可以將自訂或本機外掛程式的目錄放在 以下任一位置來安裝： **工作區層級**：將外掛程式資料夾置於 `.agents/plugins/` 於您工作區的根目錄。該外掛僅在該專案中工作時啟用。 **全域層級**：將外掛程式資料夾置於 `~/.gemini/config/plugins/`。 外掛程式會在您工作站上的所有工作區中啟用。 Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-2)在 Android 與 iOS 上瀏覽並授權外掛程式[標題為「在 Android 與 iOS 上瀏覽並授權外掛程式」的章節](#browse-and-authorize-plugins-on-android-and-ios)開啟 **設定 > 管理外掛程式** (Android) 或 **設定 > 外掛程式** (iOS 和 iPadOS) 在 **Antigravity Mobile** 瀏覽 Marketplace 並管理範圍限定為下列項目的外掛程式 **遠端** (**遠端外掛程式** / **遠端外掛程式**) 或任何已配對的 遠端控制電腦 (**`<Computer> plugins`** / **`<Computer> Plugins`**):![Antigravity Mobile 外掛程式畫面，在 iOS 和 Android 上以深色模式顯示「瀏覽」和「已安裝」分頁，以及 Google Workspace 和 Build with Google 整合](/assets/image/docs/mobile-plugins-dec6.jpg) 選取 **遠端** 或已配對的 Remote Control 電腦（連線時）。 在…之間切換 **瀏覽** (**Google Workspace**, **GitHub**, **與 Google 攜手建置** 包括 **Google Cloud：Antigravity 應用程式** 在 Google AI Pro/Ultra 個人帳戶，以及合作夥伴如 **Linear**, **Notion**，與 **Sentry**）與 **已安裝** (**已連接**, **已安裝**，或 **需要重新連接** 狀態，以及切換開關）。在 **遠端**, OAuth Marketplace 外掛程式需要個人 Google 帳戶 ([可用性](/docs/remote-agents#availability)). 點按外掛程式並點按 **連結** （或 **新增**) 在系統瀏覽器工作表進行授權 (Android 上的 Chrome Custom Tabs; `ASWebAuthenticationSession` 在 iOS 上），支援貼上代碼 OAuth、API 金鑰/HTTP Basic 憑證與多帳戶連線。Remote Control 執行中的內嵌卡片會直接安裝在已配對的主機上（Android 上需確認），並在連線後繼續該回合。 使用以下方式觸發已安裝的外掛程式技能 `/` 在行動版撰寫器中。 Antigravity CLI[「Antigravity CLI」章節](#sr-tab-3)互動式外掛管理員（`/plugin`)[「互動式外掛管理員（/plugin）」章節](#interactive-plugins-manager-plugin)在互動式 TUI 工作階段中，執行 `/plugin` （或其別名 `/plugins`）以開啟 **外掛程式管理員**，您可在…中瀏覽市集 **探索** 分頁、從本機目錄安裝外掛，或在…中啟用、停用與解除安裝外掛 **已安裝** 分頁。您也可以直接在提示詞中使用內嵌子指令（`install`, `uninstall`, `enable`, `disable`，與 `list`）。若要安裝 Marketplace，請指定 `antigravity-plugins-official` 適用於 Google 外掛程式 或 `antigravity-plugins-partners` 適用於合作夥伴外掛程式：`/plugin install <plugin-name>@antigravity-plugins-official
/plugin install <plugin-name>@antigravity-plugins-partners
/plugin install <local-path>
/plugin enable <plugin-name>
/plugin disable <plugin-name>
/plugin uninstall <plugin-name>
/plugin list`關於的完整互動式導覽，請參閱 **探索** 和 **已安裝** 分頁、鍵盤快速鍵與行內市集命令，請參閱 [市集指南](/docs/marketplace?tab=cli).CLI 殼層子指令（`agy plugin`)[「CLI Shell 子指令（agy plugin）」章節](#cli-shell-subcommands-agy-plugin)在互動式 TUI 工作階段之外，Antigravity CLI 提供 `agy plugin` 子指令管線，讓您從您的 殼層安裝、檢查、驗證及管理外掛： **安裝外掛**：從官方 Google Marketplace 安裝 （`antigravity-plugins-official`）、合作夥伴 Marketplace （`antigravity-plugins-partners`）、GitHub 存放區 URL，或本機 目錄 （Marketplace 安裝需要有效的 `agy` 登入工作階段）： `# Install a Google plugin (bare name defaults to antigravity-plugins-official)
agy plugin install <plugin-name>
agy plugin install <plugin-name>@antigravity-plugins-official

# Install a partner plugin
agy plugin install <plugin-name>@antigravity-plugins-partners

# Install from a GitHub repository link
agy plugin install https://github.com/<owner>/<repo>

# Install from a local plugin directory
agy plugin install </path/to/local/plugin>`  **從 Gemini CLI 或 Claude Code 匯入擴充功能**: 將現有的 擴充功能從下列位置遷移： `~/.gemini/extensions/` 或 `~/.claude/plugins/` （或傳入 特定目錄路徑）。如需包含 MCP 伺服器、技能、 子代理與指示檔案的完整導覽，請參閱 [從 Claude Code 遷移](/docs/migration/claude-code) 和 [從 Gemini CLI 遷移](/docs/cli/gcli-migration): `agy plugin import
agy plugin import gemini
agy plugin import claude`  **列出已安裝的外掛**：檢視所有已安裝外掛程式、其啟用或 停用狀態、版本、來源與元件計數。傳遞 `--json` 以 JSON 陣列輸出清單，並附完整元件名稱（`skills`, `agents`, `rules`, `mcpServers`，與 `hooks`）與安裝路徑： `# Human-readable summary of installed plugins
agy plugin list

# Machine-readable JSON output with component names and paths
agy plugin list --json` 執行中 `agy plugin list` 輸出已安裝外掛與元件 數量的摘要： `Installed plugins:
- firebase (enabled, 1.0.3)
    Source:     antigravity-plugins-official
    Components: 13 skills, 1 agent
- flutter (enabled, 1.0.6)
    Source:     antigravity-plugins-official
    Components: 25 skills, 1 agent, 2 rules, 1 MCP server
- gcalendar (enabled, 0.0.7)
    Source:     antigravity-plugins-official
    Components: 1 skill` 執行中 `agy plugin list --json` 以 JSON 格式輸出完整詳情： `[
  {
    "name": "firebase",
    "enabled": true,
    "version": "1.0.3",
    "source": "antigravity-plugins-official",
    "path": "/home/user/.gemini/config/plugins/firebase",
    "skills": [
      "firebase-ai-logic",
      "firebase-app-hosting",
      "firebase-auth-basics",
      "firebase-basics"
    ],
    "agents": [
      "firebase"
    ]
  },
  {
    "name": "gcalendar",
    "enabled": true,
    "version": "0.0.7",
    "source": "antigravity-plugins-official",
    "path": "/home/user/.gemini/config/plugins/gcalendar",
    "skills": [
      "gcalendar"
    ]
  }
]`  **啟用或停用外掛**：切換外掛程式而不移除其檔案： `agy plugin disable <plugin_name>
agy plugin enable <plugin_name>`  **解除安裝外掛**：移除外掛程式檔案並清理組態 登錄： `agy plugin uninstall <plugin_name>`  **驗證外掛程式目錄**: 驗證 `plugin.json`、元件 frontmatter、MCP 伺服器與掛鉤設定，以及標誌路徑（`--strict` 將警告視為錯誤； `--json` 輸出供 CI 使用的機器可讀結果）： `agy plugin validate ./my-plugin
agy plugin validate --strict ./my-plugin
agy plugin validate --json ./my-plugin` 如果您的存放庫包含供其他工具使用、而 Antigravity 會忽略或遮蔽的檔案（例如 `.mcp.json`, `mcp.json`、根 `plugin.json`，或 根 `AGENTS.md`），請參閱 [多工具儲存庫中的警告](/docs/build-plugins#warnings-in-multi-tool-repositories). CLI 檔案系統位置[「CLI 檔案系統位置」章節](#cli-filesystem-location)安裝後，CLI 會將外掛資產暫存於您的全域設定目錄：`~/.gemini/config/plugins/<plugin_name>/`Antigravity IDE[「Antigravity IDE」章節](#sr-tab-4)獨立式 IDE 外掛程式安裝[「獨立 IDE 外掛安裝」章節](#standalone-ide-plugin-installation)在獨立的 Antigravity IDE 中，外掛可在本機或全域載入： **工作區層級**：將外掛程式資料夾儲存至 `.agents/plugins/` 於您的專案 根目錄。 **全域層級**：將外掛程式資料夾儲存至 `~/.gemini/config/plugins/` 在所有 IDE 視窗中啟用它們。 **編輯器設定**：存取 **自訂項目** 代理側邊面板的下拉式選單，以審查啟用中的外掛元件並檢查已載入的技能。

---

## 建置並發佈自己的外掛

標題為「Build and publish your own plugin」的章節

外掛程式是由下列項目定義的獨立目錄： `plugin.json` manifest（或 `.antigravity-plugin/plugin.json`），以及選用的技能、MCP 伺服器 設定、自訂代理、規則與生命週期掛鉤：

```
{
  "$schema": "https://antigravity.google/schemas/v1/plugin.json",
  "name": "my-first-plugin",
  "displayName": "My First Plugin",
  "version": "1.0.0",
  "description": "Starter plugin that bundles custom skills and MCP tools.",
  "logo": "assets/logo.svg",
  "suggestedPrompts": [
    "Run a readiness check on the current project"
  ]
}
```

準備好為您的團隊建立自訂外掛程式，或將合作夥伴整合 發佈至 Antigravity Marketplace 了嗎？請繼續前往 **[建置外掛](/docs/build-plugins)** 適用於：

- **[快速入門：建立您的第一個外掛程式](/docs/build-plugins#quickstart-create-your-first-plugin)**
- **[`plugin.json` manifest 參考文件與完整 JSON schema](/docs/build-plugins#manifest-file-pluginjson)**
- **[Agent Plugins 1.0.0 與 1.1.0 規格（`agent-plugins.org`)](/docs/build-plugins#agent-plugins-specification-100-and-110)** ——可攜式清單、 `mcp.json`, `com.google.antigravity` 覆疊層，以及 1.1.0 可攜式 `hooks.json` （包括 `UserPromptSubmit`)
- **[撰寫技能、MCP 伺服器、自訂代理、規則與掛鉤](/docs/build-plugins#authoring-plugin-components)**
- **[外掛程式 `auth.json` 重新導向允許清單（`additionalAllowedUnauthenticatedHTTPHosts`)](/docs/build-plugins#plugin-authjson-redirect-allowlist)**
- **[使用 MCP Apps 為 MCP 工具新增互動式 HTML 檢視](/docs/mcp-apps)**
- **[在本機驗證 (`agy plugin validate`）並提交至 Marketplace](/docs/build-plugins#validating-and-publishing-plugins)**

上一個
市集

下一步
設定路徑與優先順序

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
