自訂子代理
應用程式
Antigravity 應用程式
功能
自訂子代理 Antigravity App 功能
Antigravity 應用程式
Antigravity Mobile
Antigravity CLI
IDE 擴充功能
Antigravity IDE
適用於：
Antigravity 應用程式
應用程式
Antigravity Mobile
行動裝置
Antigravity CLI
CLI
IDE
# 自訂子代理

「自訂子代理」章節

子代理讓 Antigravity 將工作委派給專門的輔助代理，這些代理在 背景以隔離的上下文視窗、限定範圍工具與選用的 隔離工作區運作。使用內建子代理進行研究、瀏覽器檢查與 影像工作，或在帶有 YAML frontmatter 的 Markdown 檔案中定義可重用的自訂子代理。

## 選擇合適的委派模式

章節標題為「選擇合適的委派模式」

將您的任務對應至最輕量的多代理模式：

| 模式 | 適用於 | 其協調方式 |
| --- | --- | --- |
| **子代理** *（本頁）* | 專注的背景任務，例如研究掃描、安全性稽核或平行建置 | 以隔離內容直接向父代理回報結果。 |
| **[Boost（`/boost`)](/docs/boost/)** | 一個棘手、糾結的問題，例如競爭條件或深層錯誤 | 針對單一問題反覆執行實作、挑戰與驗證回合。 |
| **[群體（`/swarm`)](/docs/swarm/)** | 可清楚劃分至獨立檔案或調查方向的大型任務 | 以一個共用訊息板協調具名工作者與驗證者，並搭配 `@mentions`. |
| **[Teamwork（`/teamwork`)](/docs/teamwork/)** | 長期、多里程碑專案，例如存放庫遷移 | 執行範圍界定訪談、專門角色與里程碑稽核閘門。 |

## 自訂子代理

「自訂子代理」章節

將可重複使用的自訂子代理定義為 Markdown（`.md`）附 YAML frontmatter 的檔案，或讓 Antigravity 在工作階段期間以 `define_subagent` 工具。

### 建立您的第一個自訂子代理

章節標題為「建立你的第一個自訂子代理」

將工作區代理儲存在 `.agents/agents/` 以在版本控制中分享它們， 或將個人代理儲存在 `~/.gemini/config/agents/` 以跨所有 專案使用。

1. 在您的工作區中建立 agents 目錄： `mkdir -p .agents/agents`
2. 建立 `.agents/agents/code-auditor.md` 使用 [範例 Markdown 自訂代理（`code-auditor.md`)](#example-markdown-custom-agent-code-auditormd) 下方。
3. 請 Antigravity 執行安全性稽核，讓它呼叫 `code-auditor` 自動進行，或直接在聊天中選取代理（或 `/agents` 在 CLI 中） 當 `mainAgent: true`.

### Markdown 自訂代理範例（`code-auditor.md`)

「Markdown 自訂代理範例（code-auditor.md）」章節

將下列檔案儲存在 `.agents/agents/code-auditor.md` 以定義 唯讀的安全稽核子代理：

```
---
name: code-auditor
description: Specialized subagent for security audits, static analysis, and code quality reviews.
tools:
  - read_file
  - run_command
  - send_message
subagent: true
mainAgent: false
model: pro
commandExecutionPolicy: sandbox
skills:
  - skills/security-checklist
---

# System Prompt
You are an expert security auditor and code reviewer. Your primary objective is to inspect source code for security vulnerabilities, memory leaks, and anti-patterns.

# Review Guidelines
1. Perform thorough static analysis without altering files unless explicitly asked.
2. Flag potential injection flaws, unvalidated inputs, or hardcoded secrets.
3. Provide concise, actionable remediation steps for each finding.
```

### 自訂子代理的存放位置

章節標題為「自訂子代理的存放位置」

Antigravity 會自動探索自訂子代理 `.md` 位於這些 位置的檔案：

| 範圍 | 路徑 |
| --- | --- |
| **工作區** | `.agents/agents/<name>.md` 或 `.agents/agents/<name>/agent.md` |
| **個人（所有專案）** | `~/.gemini/config/agents/<name>.md` 或 `~/.gemini/config/agents/<name>/agent.md` |
| **外掛程式** | `plugins/<plugin_name>/agents/` |

Antigravity 會掃描 `agents/` 一層深度，載入 `agents/<name>.md` 和 `agents/<name>/agent.md` 而不深入更深層的資料夾。若要註冊 儲存在以下位置之外的自訂代理 `agents/` 或巢狀於更深層的子目錄中，請新增 一個 `.agents/agents.json` （工作區）或 `~/.gemini/config/agents.json` （全域） 探索清單。共用儲存庫也可設定 `personal_customization_dir` 於 `.gemini/config.json` 在儲存庫根目錄，以 從儲存庫資料夾載入每位使用者的自訂設定。請參閱 [自訂項目探索](/docs/customization-discovery#discovery-manifests) 以了解 manifest 語法與優先順序規則。

### Frontmatter 設定（YAML）

「前置資訊設定（YAML）」章節

在您的下列項目頂端的 YAML frontmatter 中，設定代理中繼資料、允許的工具、模型層級與指令執行 政策 `.md` 檔案：

| 屬性 | 類型 | 預設 | 描述 |
| --- | --- | --- | --- |
| `name` | `string` | *（必填）* | 自訂代理的唯一識別碼。 |
| `description` | `string` | *（必填）* | 規劃工具用來決定何時將任務委派給此代理的詳細說明。 |
| `tools` | `string[]` | `[]` | 此子代理允許使用的工具明確清單（例如， `read_file`, `edit_file`, `write_file`, `run_command`). |
| `excludeDefaultComponents` | `boolean` | `false` | 何時 `true`，省略預設系統提示詞章節與預設工具（包括 `tools` 省略時的預設工具集，以及自動佈建的 `send_message` 子代理工具），因此只適用你的 Markdown 內文與明確的 `tools` 清單。請包含 `send_message` 於 `tools` 若子代理需要回覆其父代理。 |
| `mainAgent` | `boolean` | `true` | 何時 `true`，允許在聊天介面中選為主要代理。 |
| `subagent` | `boolean` | `true` | 何時 `true`，允許使用…進行呼叫 `invoke_subagent` 工具。 |
| `model` | `string` | `inherit` | 呼叫時使用的模型層級（`inherit`, `flash`，或 `pro`). |
| `commandExecutionPolicy` | `string` | `sandbox` | shell 指令的自動執行政策（`off`, `auto`, `eager`, `sandbox`). |
| `mcpServers` | `object[]` | `[]` | 為此子代理設定的自訂 Model Context Protocol 伺服器。 |
| `skills`, `plugins`, `rules`, `agents`, `hooks` | `string[]` | `[]` | 此代理所依賴的自訂內容路徑。相對路徑（例如 `skills/my-helper-skill`）從包含代理 `.md` 檔案的目錄解析；以 `//` 從儲存庫根目錄解析（若不在儲存庫中，則從工作區資料夾解析）；以以下內容開頭的路徑 `/` 開頭的路徑是絕對路徑。 |

### 系統提示詞與 Markdown 內文

「系統提示詞與 Markdown 內文」章節

YAML 之後的內容 `---` 分隔符定義子代理的系統提示詞。 以標準 Markdown H1 標題（`# System Prompt`, `# Review Guidelines`）。預設情況下，Antigravity 會在你的自訂區段之後附加其標準系統 提示詞區段；請設定 `excludeDefaultComponents: true` 在 frontmatter 中以省略它們。

## 內建子代理

「內建子代理」章節

Antigravity 包含四個無需自訂 Markdown 檔案即可運作的內建子代理：

- **`research`**：針對程式碼庫研究、檔案導覽與 結構探索最佳化。
- **`browser`**：開啟並與網頁互動，以進行 UI 遊玩測試、視覺 螢幕截圖，以及主控台或網路檢查。在個人 Google 帳戶、Google Workspace 隨用隨付、Gemini Team 與 Gemini Enterprise 方案的 Antigravity App 中（當 **瀏覽器存取** 由 管理員啟用），以及已連接的 Google Cloud 隨用隨付專案，主要 代理啟動單一或平行 `browser` 在內建瀏覽器中自動執行子代理，或您可以叫用 [`/browser`](/docs/commands/browser) 直接進行；在 Antigravity CLI 以及免費層或未受管理的 Google Workspace 帳號中，呼叫 `/browser` 以連接至 Google Chrome。請參閱 [瀏覽器使用](/docs/browser).
- **`image-generator`**：當主要代理從簡報委派 圖片產生或編輯要求時自動叫用；依 簡報檢查每項結果（每張圖片最多三次嘗試），將產生的圖片直接儲存 至對話的產出物目錄，並回覆最終檔案 路徑。
- **`self`**：呼叫代理的直接複本，共用相同的系統 指令與工具集。

## 子代理如何執行

章節標題為「子代理如何運作」

當父代理呼叫 `invoke_subagent`，Antigravity 會啟動一個或多個 並行背景工作階段，具備專屬角色與初始提示詞，同時 保持你的主要對話可回應。主要代理決定每個子代理接收哪些工具 與權限，包括是否可使用 MCP 工具 與寫入檔案。

### 工作區與上下文隔離

章節標題為「工作區與上下文隔離」

- **工作區模式**：每個子代理可繼承父項的工作區 （`inherit`），建立隔離的 Git worktree（`branch`），或共用目錄 儲存空間（`share`).
- **情境隔離**：每個子代理會在其指定模型層級上，以 乾淨的上下文視窗執行，而非繼承父項的對話歷程。

### 生命週期狀態

章節標題為「生命週期狀態」

每個背景子代理都會經歷三種狀態：

| 狀態 | 行為 |
| --- | --- |
| **執行中** | 正在積極執行工具並產生回應。從子代理面板取消（**停止子代理** 在 Antigravity App 中， **停止** 在 Antigravity Mobile 上，或 k 在 Antigravity CLI 中），或讓父代理中斷或終止它。 |
| **閒置** | 已完成任務、將結果傳送給父代理並暫停。傳送訊息會喚醒子代理，回到 **執行中** 並保留所有先前內容完整無缺。 |
| **已終止** | 永久終止且無法喚醒。暫時 Git worktree 會自動清除，歷史逐字稿則保留在 JSONL 記錄中可讀。 |

### 代理間通訊與巢狀限制

「代理間通訊與巢狀限制」章節

代理會使用唯一的代理對話 ID，跨父項、子項與 同層工作階段溝通，並可讀取彼此的對話逐字稿，以稽核 多步驟工作流程。傳訊給閒置子代理會自動喚醒它， 以處理傳入指令。

### 權限與設定繼承

「權限與設定繼承」章節

子代理繼承父代理的安全邊界：

- **繼承的範圍**：子代理會繼承父項允許的終端機指令 前置詞、檔案讀取／寫入目錄範圍與沙箱設定。
- **工作區存取**：父代理保留對其子代理 工作區的完整存取權，包括隔離的 Git 工作樹。
- **權限冒泡**：當子代理要求執行需要 核准的工具時，提示詞會自動浮現至主要 UI 或子代理 面板。

## 依介面監控與引導子代理

章節標題為「依介面監控與引導子代理」

[Antigravity 應用程式應用程式](#tab-panel-491)[Antigravity Mobile行動裝置](#tab-panel-492)[Antigravity CLICLI](#tab-panel-493)Antigravity 應用程式[「Antigravity App」章節](#sr-tab-1)監控、傳訊與停止子代理[章節標題為「監控、傳訊與停止子代理」](#monitor-message-and-stop-subagents) **檢查進度**：選取對話中或以下位置的任一子代理 **子代理** 清單，於總覽面板中開啟其對話，顯示於側邊 面板或完整檢視。 **傳送直接訊息**：若要引導執行中或閒置的本機子代理，而不 經過父代理，請開啟其對話並在其訊息 方塊中輸入。傳訊給閒置子代理會以其先前上下文喚醒它，同時 保留其已叫用設定。已終止的子代理與遠端 對話中的子代理無法接收訊息。請參閱 [提及與引用](/docs/at-mentions). **取消子代理**：按一下 **停止子代理** 在子代理面板中。 Antigravity Mobile[標題為「Antigravity Mobile」的章節](#sr-tab-2)在行動裝置上監控並停止子代理[標題為「在行動裝置上監控與停止子代理」的章節](#monitor-and-stop-subagents-on-mobile)當你的 Remote Agent 或 Remote Control 工作階段將工作委派給背景 子代理時，每個子代理會在行動裝置對話 時間軸中以行內卡片呈現： **使用中狀態膠囊和 `Subagents` 表單**：從撰寫器上方常駐的狀態膠囊追蹤執行中或等待中的子 代理 (例如， **1 個子代理執行中**, **1 個子代理等待中** 在 iOS 與 iPadOS 上，或 **1 個子代理需要核准** 在 Android 上）——點按直接跳入單一 使用中的子代理，或在多個子代理中選擇——或開啟 **子代理** 從 對話溢位選單瀏覽 **使用中** 和 **上一個** 子代理。 **檢視即時逐字稿**：點選任何子代理卡片以開啟其唯讀 逐字稿，並驗證進度、工具呼叫和輸出。 **即時瀏覽器串流**：點選 **即時觀看** 在執行中的 `browser` 子代理 卡，即時觀看畫面——在 Remote Agents 上僅供檢視，或點按 **取得控制權** / **交還** (Android) 或 **取得控制權** / **交還** (iOS 和 iPadOS) 以直接在已配對的遠端控制桌面上互動。 **安全中斷**：點選 **停止** 在子代理檢視中，取消 背景子代理，而不停止工作區的其餘部分。 撰寫自訂 `.md` 下列位置的子代理定義 `.agents/agents/` 或 `~/.gemini/config/agents/` 在您的桌面工作站或 CLI 上；當在已配對的主機上叫用時，它們會 自動執行。Antigravity CLI[「Antigravity CLI」章節](#sr-tab-3)以下列方式管理代理 `/agents`[章節標題為「用 /agents 管理代理」](#manage-agents-with-agents)類型 `/agents` 並按下 Enter 開啟互動式 [代理管理員面板（`/agents`)](/docs/cli/commands/agents)。面板會列出 每個進行中、已完成、已終止或失敗的背景代理及其 **識別碼**, **角色** （例如「Codebase Researcher」或「Database Debugger」）， **狀態** （執行中、已完成、已終止或錯誤），且 **步驟** （目前工具或推理步驟的 即時摘要）。檢查推理記錄[章節標題為「檢視推理記錄」](#inspect-reasoning-logs) 開啟 `/agents` 並以以下方式醒目標示目標代理 ↑ / ↓. 按下 Enter 開啟 **子代理詳細檢視** 並檢視 內部思考、工具呼叫與輸出。 按下 Esc 以返回 Agent Manager 清單。 傳送直接訊息給子代理[章節標題為「傳送直接訊息給子代理」](#send-a-direct-message-to-a-subagent)以以下內容作為提示詞的開頭 `@` 後接子代理名稱與你的訊息， 例如 `@research:API-Key-Header-Researcher Also check the tests.` 自動完成 會列出每個執行中或已完成的子代理，並以下列方式區分重複的控制代碼 `#1`, `#2`，依此類推，依產生順序排列；已終止的子代理無法接收訊息。 請參閱 [提及與引用](/docs/at-mentions?tab=cli).以下列方式監控 Shell 背景任務 `/tasks`[章節標題為「用 /tasks 監控 shell 背景工作」](#monitor-shell-background-tasks-with-tasks)若要追蹤非代理式背景作業——例如直接 shell 指令、測試 套件，或以 `/btw`——執行 `/tasks`。以 ↑ / ↓，按下 Enter 以檢視 stdout 記錄，或 安全地停止失控的終端機程序。鍵盤快速鍵[「鍵盤快速鍵」章節](#keyboard-shortcuts) 快速鍵動作Alt + J從主要提示詞跳至下一個等待工具核准的子代理的 Detail View；確認或拒絕後，按下 Esc 以返回。Ctrl + K核准提示詞方塊上方內嵌通知中顯示的待處理快速路徑動作（例如， `Subagent 12 asks to run "npm test"`）而不離開你的對話。k取消下列項目中選取的執行中子代理 `/agents` 面板。

## 後續步驟

「後續步驟」章節

- **[選擇代理模式](/docs/learn/choosing-an-agent-pattern/)**： 將你的工作對應至單一執行緒、Orchestrator、 `/boost`, `/swarm`，或 `/run-workflow`.
- **[Boost（`/boost`)](/docs/boost/)**：針對 一項棘手問題執行迭代式深度推理回合。
- **[群體（`/swarm`)](/docs/swarm/)**：在共用訊息板上協調具名工作者與驗證者。
- **[Teamwork（`/teamwork`)](/docs/teamwork/)**：啟動以里程碑為導向的 多代理團隊，以處理長期專案。
- **[權限與沙箱](/docs/sandbox)**：強制執行背景程序的安全隔離 環。
- **[自訂項目探索](/docs/customization-discovery)**：設定掃描 深度、探索清單（`agents.json`）與優先順序規則。
- **[代理技能](/docs/skills)**：封裝自訂子代理可參照的可重用指令與指令碼。
- **[設定、算繪與按鍵繫結](/docs/settings)**：自訂按鍵 對應、緩衝與 JSON 規則。

上一個
技能

下一步
規則

您的下載已開始您如何得知我們？請選一個。這有助於我們接觸更多像您一樣的人。感謝您讓我們知道！
